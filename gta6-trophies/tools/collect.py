"""RSS metadata only; never changes the published catalog."""
import json, re, hashlib, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from pathlib import Path
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]
FEED = 'https://www.powerpyx.com/feed/'
OUT = ROOT / 'proposals.json'
def collect(xml, previous, now):
    records = {r['id']:r for r in previous}
    for node in ET.fromstring(xml).findall('./channel/item'):
        title = node.findtext('title', '').strip()
        url = node.findtext('link', '').strip()
        p = urllib.parse.urlsplit(url)
        if p.scheme != 'https' or p.hostname != 'www.powerpyx.com' or p.username or p.password or not re.search(r'\b(?:GTA\s*(?:6|VI)|Grand Theft Auto VI)\b', title, re.I):
            continue
        url = urllib.parse.urlunsplit((p.scheme,p.netloc,p.path.rstrip('/')+'/', '', ''))
        key = hashlib.sha256(url.encode()).hexdigest()[:24]
        if key not in records:
            records[key] = dict(id=key, title_original=title, title_ru=None, translation_status='needs_review', source='PowerPyx RSS', url=url, published=node.findtext('pubDate'), discovered_at=now, status='pending_review')
    return sorted(records.values(), key=lambda r:r['discovered_at'], reverse=True)

def main():
    prev=json.loads(OUT.read_text()) if OUT.exists() else []
    req=urllib.request.Request(FEED,headers={'User-Agent':'LeonidaTracker/1.0 (RSS reader)'})
    with urllib.request.urlopen(req,timeout=25) as resp:
        if urllib.parse.urlsplit(resp.geturl()).hostname != 'www.powerpyx.com':
            raise ValueError('Unexpected redirect')
        xml=resp.read(2_000_001)
    if len(xml)>2_000_000 or b'<!DOCTYPE' in xml.upper() or b'<!ENTITY' in xml.upper():
        raise ValueError('Unexpected RSS payload')
    result=collect(xml,prev,datetime.now(timezone.utc).isoformat(timespec='seconds'))
    OUT.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(f'{len(result)} proposals, {len(result)-len(prev)} new')
if __name__=='__main__':
    main()
