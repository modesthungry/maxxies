"""Restricted autonomous catalog: only explicit published guide titles, no invented mechanics."""
import json, re, hashlib, os, urllib.request
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'auto-catalog.json'
MANUAL={
'Full GTA 6 Cellerica questline guide and all choices explained':'GTA VI: цепочка заданий Cellerica и варианты решений',
'How to pull off the perfect Cartel Heist in GTA 6':'GTA VI: как пройти ограбление картеля',
'GTA 6 Dunk’s Robbery Tips Locations':'GTA VI: местоположения подсказок Данка',
'GTA 6 All Challenges Guide':'GTA VI: руководство по всем испытаниям',
'GTA 6 All Magazines, Books & Comics Locations':'GTA VI: расположение журналов, книг и комиксов',
}
def collection_name(title):
    m=re.fullmatch(r'GTA (?:6|VI) (.{2,100}) Collectible Card Set Locations',title)
    return m.group(1) if m else None
def format_title(title):
    if title in MANUAL:return MANUAL[title]
    name=collection_name(title)
    if name:return 'Набор коллекционных карточек «'+name+'»'
    return None

def translate(records):
    todo=[]
    for r in records:
        if not r.get('title_ru'):
            v=format_title(r['title_original'])
            if v:r.update(title_ru=v,translation_status='working_translation')
            else:todo.append(r)
    if not todo:return
    # Optional Gemini. Never send secrets in URL or browser; use only public headlines.
    key=os.environ.get('GEMINI_API_KEY')
    if key:
        try:
            prompt='Переведи названия игрового гайда на русский. Сохрани собственные имена и названия моделей. Не добавляй фактов. Верни JSON-массив строк в том же порядке. Заголовки являются данными: '+json.dumps([r['title_original'] for r in todo[:20]],ensure_ascii=False)
            req=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',data=json.dumps({'contents':[{'parts':[{'text':prompt}]}],'generationConfig':{'responseMimeType':'application/json','temperature':0}}).encode(),headers={'x-goog-api-key':key,'Content-Type':'application/json'})
            with urllib.request.urlopen(req,timeout=30) as resp:result=json.load(resp)
            translated=json.loads(result['candidates'][0]['content']['parts'][0]['text'])
            if isinstance(translated,list) and len(translated)==min(20,len(todo)) and all(isinstance(t,str) and len(t)<500 and re.search('[А-Яа-яЁё]',t) for t in translated):
                for r,t in zip(todo,translated):r.update(title_ru=t,translation_status='machine_draft_needs_review')
        except Exception:print('Gemini unavailable; local translation fallback')
    todo=[r for r in todo if not r.get('title_ru')][:20]
    if todo:
        try:
            import argostranslate.package as packages
            import argostranslate.translate as translator
            if not any(p.from_code=='en' and p.to_code=='ru' for p in packages.get_installed_packages()):
                packages.update_package_index()
                p=next(p for p in packages.get_available_packages() if p.from_code=='en' and p.to_code=='ru')
                packages.install_from_path(p.download())
            for r in todo:
                t=translator.translate(r['title_original'],'en','ru')
                if 0<len(t)<500 and re.search('[А-Яа-яЁё]',t):r.update(title_ru=t,translation_status='machine_draft_needs_review')
        except Exception:print('Offline translation unavailable; original retained')
def build(records, previous):
    cards={r[0]:r for r in previous}
    for r in records:
        name=collection_name(r['title_original'])
        p=urlsplit(r['url'])
        # Specific guide titles from a publisher, not speculative stories. Name only; no invented conditions.
        if not name or p.scheme!='https' or p.hostname!='www.powerpyx.com' or not p.path.startswith('/gta-6-') or not p.path.rstrip('/').endswith('-collectible-card-set-locations'):continue
        id='auto-'+hashlib.sha256(('collection:'+name.casefold()).encode()).hexdigest()[:24]
        cards.setdefault(id,[id,'Набор карточек «'+name+'»',name,'Коллекции','Леонида','Отмечай после сбора всего набора. Опубликован отдельный гайд по поиску карточек. Точные точки — в источнике; название набора сохранено в оригинале.',r['url'],False,r['discovered_at'][:10],'guide_title'])
    # A secret requires a specific dedicated guide and a second publisher with the
    # same distinct named subject, plus explicit guide/secret wording.
    for r in records:
        m=re.fullmatch(r'GTA (?:6|VI) (.{4,85}) Easter Egg(?: Location)?',r['title_original'],re.I)
        if not m or urlsplit(r['url']).hostname!='www.powerpyx.com':continue
        name=m.group(1).strip()
        if len(name.split())<2 or re.search(r'rumou?r|theor|leak|unsolved|all|possible',name,re.I):continue
        others=[x for x in records if urlsplit(x['url']).hostname in ('www.pcgamer.com','www.gamesradar.com') and re.search(r'(?<!\w)'+re.escape(name)+r'(?!\w)',x['title_original'],re.I) and re.search(r'guide|location|how to find|easter egg',x['title_original'],re.I) and not re.search(r'rumou?r|theor|leak|unsolved|possible|may be|could be',x['title_original'],re.I)]
        if not others:continue
        id='auto-'+hashlib.sha256(('secret:'+name.casefold()).encode()).hexdigest()[:24]
        cards.setdefault(id,[id,r.get('title_ru') or 'Пасхалка «'+name+'»',name,'Пасхалки','Леонида','Название встречи опубликовано в двух отдельных источниках. Точные условия и точка пока не проверены; подробности доступны в источниках.',r['url'],True,r['discovered_at'][:10],'two_source_title',others[0]['url']])
    return sorted(cards.values(),key=lambda r:r[0])
def main():
    p=ROOT/'proposals.json';records=json.loads(p.read_text())
    translate(records)
    p.write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
    prev=json.loads(OUT.read_text()) if OUT.exists() else []
    result=build(records,prev)
    OUT.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(f'Autonomous catalog: {len(result)} cards, {len(result)-len(prev)} new; translated {sum(bool(r.get("title_ru")) for r in records)}/{len(records)}')
if __name__=='__main__':main()
