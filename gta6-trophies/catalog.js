'use strict';
// Stable IDs: never rename. Sources are deep links to published guides, not copied media.
const PP='https://www.powerpyx.com/gta-6-';
const GT='https://www.gtabase.com/gta-6/map/?feature=';
const catalog=[
 ['ufo','НЛО','UFO','Пасхалки','Kelly County · Starlet Motel','После 02:00 отправься один на дорогу к северо-западу от мотеля. Ищи автомобиль с мигающими огнями; если его нет, вернись позднее. Встреча случайна.',PP+'ufo-aliens-easter-egg-location/',true],
 ['bigfoot','Снежный человек','Skunk Ape / Bigfoot','Пасхалки','Hamlet','Исследуй дорогу южнее Hamlet. Отдельная встреча связана с серией заданий Кирка. Подробности и развилки — в гайде.',PP+'bigfoot-sasquatch-easter-egg-location/',true],
 ['mushroom','Грибная загадка','Mushroom encounter','Секреты','Millport · Lummox County','На стройплощадке на северной стороне Millport найди открытый оранжевый контейнер. Взаимодействуй с предметом «???»; пройди испытание. Доступно обоим героям.',PP+'mushroom-easter-egg/',true],
 ['gold-tempesta','Золотая Tempesta','Pegassi Gold Rush Tempesta','Редкий транспорт','Washington Beach / Ocean Beach','Ищи особую золотую машину на парковке у ресторана Ocean Beach. Сверь название в WAiNK. Особая версия имеет золотую окраску.',GT+'standout-vehicle',false],
 ['thrax','Thrax Эндрю Ноуда','Andrew Node’s Thrax','Редкий транспорт','Starfish Island','Особая версия Thrax находится у роскошной резиденции на Starfish Island.',GT+'standout-vehicle#standout-vehicle-049',false],
 ['blazing-mallard','Самолёт с пламенем','Blazing Mallard','Редкий транспорт','Bobcat Key','Проверь ангар аэропорта Bobcat Key. Это особая раскраска самолёта Mallard.',GT+'standout-vehicle#standout-vehicle-111',false],
 ['ahol-blista','Dinka Ahol Blista','Ahol Blista','Редкий транспорт','Salton','Награда за завершение коллекции уличного искусства Ahol.',GT+'standout-vehicle#standout-vehicle-307',false],
 ['vanessa','Розовый Growler Ванессы','Vanessa’s Growler','Редкий транспорт','Rockridge','Особый розовый Growler и гараж связаны с прежней владелицей квартиры Bayside. Отыщи гараж Rockridge.',GT+'standout-vehicle',true],
 ['brian','Пистолет Брайана','Brian’s 1922','Редкое оружие','Hamlet','После завершения основного сюжета открой гараж около исходной машины Джейсона.',GT+'unique-weapon#unique-weapon-087',true],
 ['island-ff','Оружие островного охотника','Island Poacher FF-50','Редкое оружие','Hyde Island','После победы в игровом испытании Hyde Island забери уникальный FF-50 до ухода с острова.',PP+'hyde-island-kidnapping-easter-egg/',true],
 ['unique-weapons','Карта уникального оружия','Unique weapons','Карты','Вся Леонида','Найди желаемый вариант по названию и открой его карту; способы получения различаются.',GT+'unique-weapon',false],
 ['standout','Карта особого транспорта','Standout vehicles','Карты','Вся Леонида','Используй категорию Standout Vehicles; не путай с обычными моделями. Отметки внешней карты независимы от этого трекера.',GT+'standout-vehicle',false],
 ['map','Карта Леониды','Interactive map','Карты','Вся Леонида','Ищи точки по категориям, приближай нужный объект. Сторонняя база, обновляется авторами.', 'https://www.gtabase.com/gta-6/map/',false],
 ['wildlife','Справочник животных','Animal Log','Карты','Вся Леонида','Сверяй названия и среду обитания. Редкий вариант не обязательно уникальное животное Брета.', 'https://www.gtabase.com/gta-6/animals/',false],
 ['curiosities','Необычные места','Curiosities / WAiNK','Коллекции','Вся Леонида','Сверь порядок объектов с меню прогресса. Открой фотографии и карты у автора.',PP+'all-curiosities-scan-locations/',false],
 ['landmarks','Достопримечательности','Landmark scans','Коллекции','Вся Леонида','Используй WAiNK у отмеченных достопримечательностей. Проверяй запись в прогрессе.',PP+'all-landmark-scan-locations/',false],
 ['tattoos','Татуировки из журналов','Magazine Tattoos','Коллекции','Вся Леонида','Найди журналы по скриншотам в гайде, затем проверь раздел Magazine Styles в тату-салоне.',PP+'all-magazine-tattoos-locations/',false],
 ['all-collections','Сводный каталог коллекций','Progress Database','Коллекции','Вся Леонида','Карточки, подводные объекты, стили и прочие наборы: выбирай соответствующий раздел каталога.',PP+'collectible-guide-progress-database/',false],
 ['alligator','Уникальный аллигатор','Snapmatic Alligator','Редкие животные','Wetman Bay / Cottonmouth Lake','После подсказки Брета проверь берег и мангры между двумя районами. Сфотографируй находку для Брета.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
 ['golf-gator','Аллигатор на поле для гольфа','Snapmatic Golf Course Alligator','Редкие животные','Leaf Links','Ищи у водоёма рядом с четвёртой лункой в ранние утренние часы.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
 ['coyote','Уникальный койот','Snapmatic Coyote','Редкие животные','Belville · фермы севернее города','Проверь канаву у восточной стороны поля. Связан с заданием Брета.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
 ['white-fox','Белая лиса','Snapmatic White Fox','Редкие животные','Howe Dairy · Emerald Springs','Проверь небольшие пруды возле фермы и трассы. Связана с набором Брета.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
 ['wild-boar','Уникальный кабан','Snapmatic Wild Boar','Редкие животные','Wild Hog Point','Ищи следы в зарослях к югу от старой радарной станции.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
 ['swamp-gator','Болотный аллигатор','Snapmatic Swamp Alligator','Редкие животные','Buckskin Swamp','Проверь мелководье возле затонувшей хижины в центре болота.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
 ['buck','Уникальный олень','Snapmatic Buck','Редкие животные','Grayson','На побережье к северо-востоку от Grayson проверь лесную поляну за обрывами.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
 ['piano','Пианино на острове','Desert Island Piano','Секреты','Shoeless Keys · Mariana County','Отсканируй необычный объект WAiNK; точка и снимок в разделе Curiosities.',PP+'all-curiosities-scan-locations/',false],
 ['spaceship-house','Дом-космолёт','Spaceship House','Секреты','Ambrosia · Kelly County','Найди необычное здание и добавь его в WAiNK.',PP+'all-curiosities-scan-locations/',false],
 ['pet-cemetery','Кладбище животных','Pet Cemetery','Секреты','Grayson · Lummox County','Найди объект Curiosities; дополнительная загадка связана с ним, смотри раздел гайда.',PP+'all-curiosities-scan-locations/',true],
 ['hyde','Испытание на Hyde Island','Hyde Island encounter','Необычные события','Lummox County · Hyde Island','Доступно обоим героям в любой главе. Доберись до острова на лодке и исследуй берег; альтернативный случайный триггер есть в Vice City. После испытания забери вещи и награду из лодки. Если не удалось, вернись на остров.',PP+'hyde-island-kidnapping-easter-egg/',true],
 ['buildings','Доступные интерьеры','Enterable buildings','Необычные события','Вся Леонида','Ищи отмеченные на карте доступные здания. IGN демонстрирует принцип в коротком видео.','https://www.youtube.com/watch?v=9RZBz0w7gvw',false],
 ['official','Официальные материалы','Launch media','Карты','Леонида','Официальные скриншоты, видео и материалы Rockstar, без пользовательских теорий.','https://www.rockstargames.com/VI',false],
];
catalog.push(...expandedCatalog);
const catalogRows=catalog.map(r=>['find-'+r[0],r[1],r[2],r[3],0,0,r[5]]);
const categories=['Пасхалки','Секреты','Необычные события','Редкий транспорт','Редкое оружие','Редкие животные','Коллекции','Карты'];
const icons={'Пасхалки':'🥚','Секреты':'🔎','Необычные события':'⚡','Редкий транспорт':'🚗','Редкое оружие':'🎯','Редкие животные':'🐾','Коллекции':'📚','Карты':'🗺'};
let activeCategory='', revealed=new Set(), groupLimit={}, proposalRows=[], proposals=[], lastLoad=null;
const mediaIds={'ufo':'KtFwhvi-G3M','bigfoot':'Ft2JuG4ruGY','buildings':'9RZBz0w7gvw','ref-easter-egg-096':'DH2fZoATLrw','ref-easter-egg-030':'fykOLDQ1Xfg','ref-easter-egg-036':'gcEeJaT-ibU','ref-easter-egg-095':'vnb0L39Kphg'};
function done(id){return !!val([id,0,0,0,0,0]).done}
function quickCheck(id,title){const label=el('label','','quick-check'),cb=el('input');cb.type='checkbox';cb.checked=done(id);cb.setAttribute('aria-label','Отметить: '+title);label.append(cb);cb.onchange=()=>{state[id]={done:cb.checked,pct:cb.checked?100:0};save();render()};return label}
function card(id,title,subtitle,open){const article=el('article','',done(id)?'done discovery-row':'discovery-row'),d=el('details'),s=el('summary'),t=el('div'),b=el('div','','body');d.dataset.id=id;d.open=open.has(id);t.append(el('div',title,'name'),el('small',subtitle));s.append(t);d.append(s,b);article.append(quickCheck(id,title),d);return {article,d,b}}
function setCategoryButtons(){const root=$('category-buttons');root.replaceChildren();for(const cat of ['',...categories]){const a=catalog.filter(r=>!cat||r[3]===cat),n=a.filter(r=>done('find-'+r[0])).length,b=el('button','','');b.classList.toggle('active',activeCategory===cat);b.append(el('span',(icons[cat]||'📋')+' '+(cat||'Все находки')),el('small',n+'/'+a.length));b.setAttribute('aria-pressed',String(activeCategory===cat));b.onclick=()=>{activeCategory=cat;groupLimit={};render()};root.append(b)}}
function matches(r,q){return (r.slice(1,6).join(' ')+' '+russianPlaces(r[4])).toLocaleLowerCase('ru-RU').includes(q)}
function showVideo(body,id){const box=el('div','','video-preview'),img=el('img');img.alt='Кадр из видеогайда';img.loading='lazy';img.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';const play=el('button','▶ Смотреть прямо здесь');play.onclick=()=>{const f=el('iframe','','video');f.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0';f.title='Видеогайд GTA VI';f.allowFullscreen=true;box.replaceWith(f)};box.append(img,play,link('YouTube','https://www.youtube.com/watch?v='+id));body.append(box)}
function renderCatalog(){
 const root=$('list'),open=new Set([...root.querySelectorAll('details[open]')].map(d=>d.dataset.id)),q=$('search').value.trim().toLocaleLowerCase('ru-RU'),show=$('spoilers').checked;
 root.replaceChildren();setCategoryButtons();
 for(const category of categories){
  const items=catalog.filter(r=>r[3]===category&&(!activeCategory||activeCategory===category)&&matches(r,q)&&(filter==='all'||(filter==='done')===done('find-'+r[0])));
  if(!items.length)continue;
  const limit=q||activeCategory?items.length:(groupLimit[category]||8);
  root.append(el('h2',(icons[category]||'')+' '+category+' · '+items.length));
  for(const r of items.slice(0,limit)){
   const id='find-'+r[0],{article,d,b}=card(id,r[1],russianPlaces(r[4]),open);
   const visible=!r[7]||show||revealed.has(id);
   if(!visible){const btn=el('button','Показать подсказку');btn.onclick=()=>{revealed.add(id);render()};b.append(el('p','Условия могут раскрыть содержание события.','spoiler-note'),btn)}
   else {
    b.append(el('p',russianPlaces(r[5])),el('small','Оригинальное название: '+r[2]));if(r[9])b.append(el('p','Автоматически добавлено по опубликованным материалам. Русское название рабочее.','muted'));if(r[10])b.append(link('Второй источник',r[10]));
    if(r[3]==='Редкие животные'&&r[6].includes('all-unique-snapmatic'))b.append(el('p','Уникальная охота: дождись сообщения Брета с подсказкой, затем проверь результат в игровом журнале.','muted'));
    if(r[3]==='Редкий транспорт')b.append(el('p','Для Standout: проверь запись в Прогресс → Транспорт. Зарегистрируй машину в игре, если хочешь сохранить её.','muted'));
    if(mediaIds[r[0]])showVideo(b,mediaIds[r[0]]);
    const host=new URL(r[6]).hostname;
    b.append(el('p',(host.includes('gtabase')?'Метка опубликованной карты игроков':'Опубликованный материал')+' · '+host+' · сверено '+(r[8]||'10.12.2026'),'muted source-note'),link(r[6].includes('#')?'📍 Точка и фото источника':'Оригинальный источник / фото',r[6]));
   }
   root.append(article)
  }
  if(items.length>limit){const more=el('button','Показать ещё '+(items.length-limit)+' · '+category,'more-button');more.onclick=()=>{groupLimit[category]=items.length;render()};root.append(more)}
 }
 if(!root.children.length)root.append(el('p','Ничего не найдено. Проверь поиск и фильтр.'));
 stats();
}
const proposalHosts=new Set(['www.powerpyx.com','www.gamesradar.com','www.pcgamer.com','www.videogameschronicle.com']);
function validProposal(r){try{const u=new URL(r.url);return /^[a-f0-9]{24}$/.test(r.id)&&u.protocol==='https:'&&proposalHosts.has(u.hostname)&&!u.username&&!u.password&&typeof r.title_original==='string'&&r.title_original.length<=500&&r.status==='pending_review'}catch{return false}}
function renderUpdates(){$('updates').textContent='⚡ Новое';const root=$('list'),open=new Set([...root.querySelectorAll('details[open]')].map(d=>d.dataset.id)),q=$('search').value.trim().toLowerCase();root.replaceChildren();for(const r of proposals){const id='news-'+r.id;let title=r.title_ru||'Новый материал GTA VI (перевод ожидается)';if(!(title+' '+r.title_original).toLowerCase().includes(q)||(filter!=='all'&&(filter==='done')!==done(id)))continue;const {article,b}=card(id,title,(r.published?new Date(r.published).toLocaleDateString('ru-RU'):'Дата неизвестна')+' · '+r.source.replace(' RSS',''),open);b.append(el('span','Требует проверки','news-label'),el('p',r.title_original),el('p','Автоматически найденный заголовок, не инструкция и не подтверждённая находка.','muted'),link('Открыть публикацию',r.url));root.append(article)}if(!root.children.length)root.append(el('p',lastLoad?'Нет подходящих сообщений.':'Лента пока загружается…'));stats()}
async function loadProposals(){ $('update-status').textContent='Проверяю ленту…';let data=null,online=false;for(const url of ['https://raw.githubusercontent.com/modesthungry/maxxies/gta6-updates/gta6-trophies/proposals.json','proposals.json']){try{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);let resp;try{resp=await fetch(url,{cache:'no-store',signal:controller.signal})}finally{clearTimeout(timer)};if(!resp.ok)continue;const raw=await resp.json();if(!Array.isArray(raw))continue;data=raw;online=url.startsWith('https:');break}catch{}}if(!data){$('update-status').textContent='Нет связи. Попробуй снова.';return}proposals=data.filter(validProposal);proposalRows=proposals.map(r=>['news-'+r.id,r.title_original,'','',0,0,'']);lastLoad=new Date();$('update-status').textContent=(online?'Лента обновлена: ':'Локальная копия: ')+proposals.length+' сообщений · '+lastLoad.toLocaleString('ru-RU');$('update-status').textContent+=' · непрочитанных: '+proposals.filter(r=>!done('news-'+r.id)).length;if(mode==='updates')renderUpdates()}
function switchMode(next){mode=next;document.body.dataset.mode=mode;document.querySelector('header h1').textContent=mode==='trophies'?'Leonida · Трофеи':mode==='discoveries'?'Leonida · Открытия':'Leonida · Новое';const statusButtons=document.querySelectorAll('[data-filter]');statusButtons[0].textContent=mode==='trophies'?'Осталось':mode==='discoveries'?'Не найдено':'Новые';statusButtons[2].textContent=mode==='trophies'?'Получено':mode==='discoveries'?'Найдено':'Прочитано';$('expand').textContent=mode==='trophies'?'Развернуть':'↓';$('collapse').textContent=mode==='trophies'?'Свернуть':'↑';$('expand').setAttribute('aria-label','Развернуть все');$('collapse').setAttribute('aria-label','Свернуть все');$('expand').title='Развернуть все';$('collapse').title='Свернуть все';for(const name of ['trophies','discoveries','updates'])$(name).classList.toggle('active',mode===name);$('catalog-controls').hidden=mode!=='discoveries';$('update-controls').hidden=mode!=='updates';$('search').placeholder=mode==='discoveries'?'Поиск находки, названия или района':mode==='updates'?'Поиск новых материалов':'Поиск трофея или локации';$('search').value='';filter='all';document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));render();window.scrollTo(0,0);if(mode==='updates')loadProposals()}
$('trophies').onclick=()=>switchMode('trophies');$('discoveries').onclick=()=>switchMode('discoveries');$('updates').onclick=()=>switchMode('updates');$('spoilers').onchange=render;$('refresh-updates').onclick=loadProposals;
async function loadCloudCatalog(){
 const hosts=new Set(['www.powerpyx.com','www.pcgamer.com','www.gamesradar.com']);
 function valid(r){try{return Array.isArray(r)&&r.length>=10&&/^auto-[a-f0-9]{24}$/.test(r[0])&&r.slice(1,7).every(x=>typeof x==='string'&&x.length<=1000)&&categories.includes(r[3])&&typeof r[7]==='boolean'&&['guide_title','two_source_title'].includes(r[9])&&new URL(r[6]).protocol==='https:'&&hosts.has(new URL(r[6]).hostname)&&(!r[10]||(new URL(r[10]).protocol==='https:'&&hosts.has(new URL(r[10]).hostname)))}catch{return false}}
 for(const url of ['https://raw.githubusercontent.com/modesthungry/maxxies/gta6-updates/gta6-trophies/auto-catalog.json','auto-catalog.json']){
  try{const resp=await fetch(url,{cache:'no-store'});if(!resp.ok)continue;const data=await resp.json();if(!Array.isArray(data))continue;for(const r of data.filter(valid)){if(catalog.some(x=>x[0]===r[0]||x[6]===r[6]))continue;catalog.push(r);catalogRows.push(['find-'+r[0],r[1],r[2],r[3],0,0,r[5]])}if(mode==='discoveries')renderCatalog();break}catch{}
 }
}
if(typeof fetch==='function'){loadProposals();loadCloudCatalog();}

