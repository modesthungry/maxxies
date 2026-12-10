"""Collect publisher RSS metadata only. A distinct branch stores unverified updates."""
import os, json, re, hashlib, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from pathlib import Path
from datetime import datetime, timezone
from urllib.robotparser import RobotFileParser
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'proposals.json'
FEEDS = [
 ('PowerPyx RSS','https://www.powerpyx.com/feed/','www.powerpyx.com'),
 ('GamesRadar RSS','https://www.gamesradar.com/feeds/all/','www.gamesradar.com'),
 ('PC Gamer RSS','https://www.pcgamer.com/rss/','www.pcgamer.com'),
]
UA='LeonidaTracker/2.0 (public RSS reader)'
def collect(xml, previous, now, source='PowerPyx RSS', hostname='www.powerpyx.com'):
    records = {r['id']:r for r in previous}
    if len(xml)>3_000_000 or b'<!DOCTYPE' in xml.upper() or b'<!ENTITY' in xml.upper():
        raise ValueError('Unexpected RSS payload')
    for node in ET.fromstring(xml).findall('./channel/item'):
        title = node.findtext('title', '').strip()
        url = node.findtext('link', '').strip()
        p = urllib.parse.urlsplit(url)
        if not title or len(title)>500 or p.scheme != 'https' or p.hostname != hostname or p.username or p.password or not re.search(r'\b(?:GTA\s*(?:6|VI)|Grand Theft Auto VI)\b', title, re.I):
            continue
        # General news is not a secret: non-guide sources must be relevant to discoveries.
        if source!='PowerPyx RSS' and not re.search(r'easter egg|secret|hidden|collectible|rare|unique|legendary|animal|vehicles?|cars?|weapon|map|mystery|guide|encounter|wildlife',title,re.I):
            continue
        url = urllib.parse.urlunsplit((p.scheme,p.netloc,p.path.rstrip('/')+'/', '', ''))
        key = hashlib.sha256(url.encode()).hexdigest()[:24]
        if key not in records:
            records[key] = dict(id=key, title_original=title, title_ru=None, translation_status='needs_review', source=source, url=url, published=node.findtext('pubDate'), discovered_at=now, status='pending_review')
    return sorted(records.values(), key=lambda r:r['discovered_at'], reverse=True)

def translate_drafts(records):
    key = os.environ.get('DEEPL_API_KEY')
    if not key:
        return
    pending = [r for r in records if not r.get('title_ru')][:25]
    if not pending:
        return
    host = 'api-free.deepl.com' if key.endswith(':fx') else 'api.deepl.com'
    body = json.dumps({'text':[r['title_original'] for r in pending], 'source_lang':'EN', 'target_lang':'RU'}).encode()
    req = urllib.request.Request('https://'+host+'/v2/translate', data=body, headers={'Authorization':'DeepL-Auth-Key '+key,'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            translations = json.load(resp)['translations']
        if len(translations) != len(pending):
            raise ValueError('Unexpected translation count')
        for r, t in zip(pending, translations):
            r['title_ru'] = t['text']
            r['translation_status'] = 'machine_draft_needs_review'
    except (OSError, ValueError, KeyError):
        print('Translation unavailable; original proposals retained')

def fetch_feed(url, hostname):
    rp=RobotFileParser('https://'+hostname+'/robots.txt')
    rp.read()
    if not rp.can_fetch(UA,url):
        raise ValueError('RSS disallowed by robots policy')
    req=urllib.request.Request(url,headers={'User-Agent':UA})
    with urllib.request.urlopen(req,timeout=25) as resp:
        if urllib.parse.urlsplit(resp.geturl()).hostname != hostname:
            raise ValueError('Unexpected redirect')
        return resp.read(3_000_001)

def main():
    prev=json.loads(OUT.read_text()) if OUT.exists() else []
    result=prev
    ok=0
    now=datetime.now(timezone.utc).isoformat(timespec='seconds')
    for source,url,host in FEEDS:
        try:
            result=collect(fetch_feed(url,host),result,now,source,host)
            ok+=1
        except (OSError,ValueError,ET.ParseError) as e:
            print(f'{source}: unavailable ({type(e).__name__})')
    if not ok:
        raise RuntimeError('No authorized RSS feed available; keeping last good snapshot')
    translate_drafts(result)
    OUT.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(f'{len(result)} proposals, {len(result)-len(prev)} new; {ok}/{len(FEEDS)} feeds available')
if __name__=='__main__':
    main()
