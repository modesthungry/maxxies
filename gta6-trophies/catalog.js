'use strict';
// Stable IDs: never rename. Sources are deep links to published guides, not copied media.
const PP='https://www.powerpyx.com/gta-6-';
const GT='https://www.gtabase.com/gta-6/map/?feature=';
const catalog=[
 ['ufo','НЛО','UFO','Пасхалки','Kelly County · Starlet Motel','После 02:00 отправься один на дорогу к северо-западу от мотеля. Ищи автомобиль с мигающими огнями; если его нет, вернись позднее. Встреча случайна.',PP+'ufo-aliens-easter-egg-location/',true],
 ['bigfoot','Снежный человек','Skunk Ape / Bigfoot','Пасхалки','Hamlet','Исследуй дорогу южнее Hamlet. Отдельная встреча связана с серией заданий Кирка. Подробности и развилки — в гайде.',PP+'bigfoot-sasquatch-easter-egg-location/',true],
 ['mushroom','Грибная загадка','Mushroom encounter','Секреты','Millport · Lummox County','На стройплощадке на северной стороне Millport найди открытый оранжевый контейнер. Взаимодействуй с предметом «???»; пройди испытание. Доступно обоим героям.',PP+'mushroom-easter-egg/',true],
 ['gold-tempesta','Золотая Tempesta','Pegassi Gold Rush Tempesta','Редкий транспорт','Washington Beach / Ocean Beach','Ищи особую золотую машину на парковке у ресторана Ocean Beach. Точную отметку смотри на карте Standout.',GT+'standout-vehicle',false],
 ['thrax','Thrax Эндрю Ноуда','Andrew Node’s Thrax','Редкий транспорт','Starfish Island','Особая версия Thrax находится у роскошной резиденции; открой отметку на карте.',GT+'standout-vehicle',false],
 ['blazing-mallard','Самолёт с пламенем','Blazing Mallard','Редкий транспорт','Bobcat Key','Проверь ангар аэропорта Bobcat Key. Это особая раскраска самолёта Mallard.',GT+'standout-vehicle',false],
 ['ahol-blista','Dinka Ahol Blista','Ahol Blista','Редкий транспорт','Salton','Награда за завершение коллекции уличного искусства Ahol.',GT+'standout-vehicle',false],
 ['vanessa','Розовый Growler Ванессы','Vanessa’s Growler','Редкий транспорт','Rockridge','Отдельный гараж с особым Growler. Проверь маркер и условия у владельца карты.',GT+'standout-vehicle',true],
 ['brian','Пистолет Брайана','Brian’s 1922','Редкое оружие','Hamlet','Уникальный игровой предмет находится в гараже рядом с исходной машиной Джейсона. Открой соответствующий маркер.',GT+'unique-weapon',false],
 ['island-ff','Оружие островного охотника','Island Poacher FF-50','Редкое оружие','Hyde Island','Награда за завершение секретной встречи на острове. Подробности скрыты до открытия карты.',PP+'hyde-island-kidnapping-easter-egg/',true],
 ['unique-weapons','Карта уникального оружия','Unique weapons','Карты','Вся Леонида','Найди желаемый вариант по названию и открой его карту; способы получения различаются.',GT+'unique-weapon',false],
 ['standout','Карта особого транспорта','Standout vehicles','Карты','Вся Леонида','Используй категорию Standout Vehicles; не путай с обычными моделями. Отметки внешней карты независимы от этого трекера.',GT+'standout-vehicle',false],
 ['map','Карта Леониды','Interactive map','Карты','Вся Леонида','Ищи точки по категориям, приближай нужный объект. Сторонняя база, обновляется авторами.', 'https://www.gtabase.com/gta-6/map/',false],
 ['wildlife','Справочник животных','Animal Log','Карты','Вся Леонида','Сверяй названия и среду обитания. Редкий вариант не обязательно уникальное животное Брета.', 'https://www.gtabase.com/gta-6/animals/',false],
 ['curiosities','Необычные места','Curiosities / WAiNK','Коллекции','Вся Леонида','Сверь порядок объектов с меню прогресса. Открой фотографии и карты у автора.',PP+'all-curiosities-scan-locations/',false],
 ['landmarks','Достопримечательности','Landmark scans','Коллекции','Вся Леонида','Используй WAiNK у отмеченных достопримечательностей. Проверяй запись в прогрессе.',PP+'all-landmark-scan-locations/',false],
 ['tattoos','Татуировки из журналов','Magazine Tattoos','Коллекции','Вся Леонида','Найди журналы по скриншотам в гайде, затем проверь раздел Magazine Styles в тату-салоне.',PP+'all-magazine-tattoos-locations/',false],
 ['all-collections','Сводный каталог коллекций','Progress Database','Коллекции','Вся Леонида','Карточки, подводные объекты, стили и прочие наборы: выбирай соответствующий раздел каталога.',PP+'collectible-guide-progress-database/',false],
 ['alligator','Уникальный аллигатор','Snapmatic Alligator','Редкие животные','Wetman Bay / Cottonmouth Lake','Проверь подсказку Брета, берег и мангровые заросли между двумя районами. Условия сдачи — в гайде.',PP+'all-unique-snapmatic-animal-locations-legendary-animals/',false],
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
const catalogRows=catalog.map(r=>['find-'+r[0],r[1],r[2],r[3],0,0,r[5]]);
for(const cat of [...new Set(catalog.map(r=>r[3]))]){let o=el('option',cat);o.value=cat;$('category').append(o)}
function renderCatalog(){
 const root=$('list'),open=new Set([...root.querySelectorAll('details[open]')].map(d=>d.dataset.id)),q=$('search').value.trim().toLowerCase(),cat=$('category').value,show=$('spoilers').checked;
 root.replaceChildren();
 for(const category of [...new Set(catalog.map(r=>r[3]))]){
  const items=catalog.filter(r=>r[3]===category&&(!cat||cat===category)&&(!r[7]||show)&&r.slice(1,6).join(' ').toLowerCase().includes(q)&&(filter==='all'||(filter==='done')===!!val(['find-'+r[0],0,0,0,0,0]).done));
  if(!items.length)continue;
  root.append(el('h2',category+' · '+items.length));
  for(const r of items){
   const id='find-'+r[0],v=val([id,0,0,0,0,0]),article=el('article','',v.done?'done':''),d=el('details'),s=el('summary'),title=el('div'),b=el('div','','body');
   title.append(el('div',r[1],'name'),el('small',r[2]+' · '+r[4]));s.append(title,el('span',v.done?'✓':'Найти','badge'));d.dataset.id=id;d.open=open.has(id);d.append(s);
   const label=el('label','','check'),cb=el('input');cb.type='checkbox';cb.checked=v.done;label.append(cb,el('span','Найдено / изучено'));cb.onchange=()=>{state[id]={done:cb.checked,pct:cb.checked?100:0};save();render()};b.append(label,el('p',r[5]),el('p','Источник: '+new URL(r[6]).hostname+' · проверено 10.12.2026','muted'),link(r[6].includes('youtube.com')?'Проверенное видео IGN':'Гайд / карта / фото источника',r[6]));d.append(b);article.append(d);root.append(article);
  }
 }
 if(!root.children.length)root.append(el('p','Ничего не найдено. Проверь фильтр и режим спойлеров.'));
 stats();
}
function switchMode(next){mode=next;$('trophies').classList.toggle('active',mode==='trophies');$('discoveries').classList.toggle('active',mode==='discoveries');$('catalog-controls').hidden=mode!=='discoveries';$('search').placeholder=mode==='discoveries'?'Поиск находки или места':'Поиск трофея или локации';$('search').value='';render()}
$('trophies').onclick=()=>switchMode('trophies');$('discoveries').onclick=()=>switchMode('discoveries');$('category').onchange=render;$('spoilers').onchange=render;
