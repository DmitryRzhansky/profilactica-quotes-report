const notes = {
  geo:'В Москве ссылки ведут на округа, в округах — на станции метро, в Московской области — на города и посёлки. На геостраницах список выведен отдельно. Убраны вкладки выездной службы, её кейсы, прайс с калькулятором, оплата, отзывы, преимущества и повторный блок лицензий. На московских страницах услуг первой открывается вкладка оборудования.',
  profiles:'В 11 карточках показаны услуги и география. Для пяти выездных врачей добавлено 86 локаций. Четыре повторных названия объединены с существующими. В остальных шести профилях отдельно обозначена география клиники.',
  checkup:'В форме и ответах на частые вопросы отображаются имя, фото и специальность одного врача из команды страницы. На геостраницах учитывается совпадение территории и направления. На примере ЦАО в обоих блоках указан Сергей Борисович Кривцов.',
  results:'Пересмотрены финальные ответы 185 квизов. Убраны повторы в заголовках и пояснениях. Иллюстрация и текст расположены под заголовком по центру. В восьми результатах добавлена кнопка связи с клиникой.',
  trail:'Из карточки специалиста можно перейти в раздел «Врачи» и на главную страницу клиники. Обновлена микроразметка BreadcrumbList. На восьми областных страницах последняя крошка больше не ссылается сама на себя.',
  legal:'Для каждой из 185 услуг подготовлен отдельный текст с предупреждениями и номерами 103 и 112. В каждой подборке 10 источников с указанием организации, сайта и языка. Ссылки добавлены в микроразметку страницы.',
  equipment:'На 11 страницах во вкладке «Оборудование» вместо общего видеоблока появились три карточки для конкретной услуги и памятка. Видео открываются по нажатию, для отдельных фрагментов есть ссылки с отметками времени.',
  trust:'Карточки рейтинга и лицензии остались под первым экраном. Повторный блок «Лицензии и разрешительная документация» внизу 185 страниц убран.',
  stages:'Заголовки разделов и карточек приведены к тонкому начертанию темы. Номера этапов остались в цветных кружках и больше не входят в текст заголовков.',
  prices:'Подписи к дополнительным предложениям и способам оплаты выведены обычным текстом. Под прайсом размещены образец договора, способы оплаты и QR-код.',
  doctors:'Для каждой услуги показаны один или два специалиста. Подпись «Профессиональные навыки» больше не входит в структуру заголовков.'
};
const sections = [
  ['profiles','Обновлены карточки врачей и зоны выезда','Карточки врачей','address-card'],
  ['checkup','В форме и FAQ показан специалист со страницы','Формы и FAQ','user-doctor'],
  ['results','Исправлены финальные ответы квизов','Результаты квизов','list-check'],
  ['trail','Восстановлены хлебные крошки','Навигация','route'],
  ['geo','Обновлены геостраницы и ссылки по зонам выезда','География выезда','map-location-dot'],
  ['legal','Для каждой услуги добавлены дисклеймер и источники','Дисклеймеры и источники','book-medical'],
  ['equipment','Обновлена вкладка «Оборудование» выездной службы','Оборудование','stethoscope'],
  ['credits','Обновлён блок авторства','Автор и рецензент','address-card'],
  ['doctors','Специалисты вынесены в отдельный блок','Специалисты','user-doctor'],
  ['trust','Под первым экраном возвращены рейтинг и лицензия','Рейтинг и лицензия','certificate'],
  ['callback','Для страниц услуг созданы уникальные формы заявки','Уникальные формы','rectangle-list'],
  ['compare','Добавлено сравнение услуг','Сравнение услуг','scale-balanced'],
  ['after','Добавлены рекомендации после оказания услуги','Рекомендации','clipboard-list'],
  ['links','Добавлен блок перелинковки после прайса','Перелинковка','link'],
  ['quiz','Добавлены интерактивные блоки','Интерактивные блоки','list-check'],
  ['benefits','Обновлены преимущества','Преимущества','star'],
  ['stages','Обновлены этапы оказания услуг','Этапы','layer-group'],
  ['prices','Обновлены прайсы и способы оплаты','Прайсы и оплата','credit-card'],
  ['indications','Добавлены показания и противопоказания','Показания и противопоказания','clipboard-check'],
  ['quotes','Обновлены цитаты врачей','Цитаты врачей','quote-left']
];
const $ = s => document.querySelector(s);
const icon = name => '<i aria-hidden="true" class="fa-solid fa-'+name+'"></i>';
const normalize = s => s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();
const all = Object.entries(services).map(([n,[name,url,group]])=>({n,name,url,group,search:normalize(name+' '+url)}));
const nav=$('nav'), main=$('#sections'), dialog=$('dialog'), search=$('input');
const markup = (tag,cls,parent) => {
  const el=document.createElement(tag);
  el.className=cls;
  parent.append(el);
  return el;
};
const linkTitle = (a,row) => {
  a.href=row.url;
  a.textContent=row.name;
  a.insertAdjacentHTML('beforeend',icon('arrow-up-right-from-square'));
};
function show(row,file){
  linkTitle($('#photo-title'),row);
  $('#full').href=file;
  $('.picture img').src=file;
  $('.picture img').alt=row.name;
  dialog.showModal();
  $('.picture').scrollTop=0;
}
const district='/uslugi/vyzov-narkologa-na-dom-v-czao/';
const nik='/doctor/nikiforov-igor-anatolevich/';
const examples={
  profiles:[['nik','Никифоров Игорь Анатольевич',nik,546,'География клиники'],['aba','Абашина Татьяна Витальевна','/doctor/abashina-tatyana-vitalievna/',520,'Личная зона выезда']],
  checkup:[['form','Форма вызова нарколога в ЦАО',district,647,'Форма и ответ'],['faq','Проверка ответа в FAQ',district,197,'Форма и ответ']],
  results:[['quiz','Вызов нарколога на дом','/uslugi/narkolog-na-dom-v-moskve/',609,'Повторный осмотр']],
  trail:[['crumbs','Переход к списку врачей',nik,192,'Карточка врача']]
};
const routes = [
  ['/sitemap_index.xml','/sitemap.xml'],
  ['/wp-sitemap.xml','/sitemap.xml'],
  ['/geo-sitemap.xml','/sitemap.xml'],
  ['/wp-sitemap-posts-uslugi-1.xml','/sitemap.xml'],
  ['/post-sitemap2.xml','/sitemap.xml'],
  [
    "/uslugi/narkologicheskaya-pomoshh-na-domu/",
    "/uslugi/narkologicheskaya-pomosh/"
  ],
  [
    "/uslugi/ekstrennoe-vytrezvlenie/",
    "/uslugi/narkologicheskaya-pomosh-v-moskve/chastnyj-vytrezvitel/"
  ],
  [
    "/uslugi/kodirovanie-v-moskve/preparaty/",
    "/kodirovanie/"
  ],
  [
    "/uslugi/prinuditelnoe-kodirovanie-ot-alkogolizma/",
    "/kodirovanie/"
  ],
  [
    "/uslugi/srochnoe-kodirovanie-v-moskve/",
    "/kodirovanie/"
  ],
  [
    "/uslugi/srochnoe-kodirovanie-ot-alkogolizma/",
    "/kodirovanie/"
  ],
  [
    "/lechenie-zavisimosti-ot-soli-alfa-pwp/",
    "/uslugi/lechenie-narkomanii-v-moskve/alfa-pvp/"
  ],
  [
    "/uslugi/lechenie-zavisimosti-ot-soli-alfa-pwp/",
    "/uslugi/lechenie-narkomanii-v-moskve/alfa-pvp/"
  ],
  [
    "/uslugi/lechenie-narkomanii-v-moskve/soli/",
    "/uslugi/lechenie-narkomanii-v-moskve/alfa-pvp/"
  ],
  [
    "/uslugi/lechenie-narkomanii/lechenie-zavisimosti-ot-soli-alfa-pwp/",
    "/uslugi/lechenie-narkomanii-v-moskve/alfa-pvp/"
  ]
];
function renderGeoUpdate(){
  const link=markup('a','',nav);
  link.href='#geo-update';
  link.innerHTML=icon('map-location-dot')+'1 593 геостраницы';
  const section=markup('section','',main);
  section.id='geo-update';
  markup('h2','',section).textContent='Обновлены 1 593 страницы услуг по районам, станциям метро и городам';
  const tabs=markup('div','tabs',section);
  const items=[
    ['Этапы помощи','Для 1 593 страниц подготовлены 7 547 этапов с иллюстрациями. Если расчётное время в пути превышает 20 минут, под этапами появляется отдельная плашка с маршрутом.','kodirovanie-v-moskve/altufevo'],
    ['Перелинковка','После прайса и способов оплаты размещены ссылки на связанные услуги. Для каждой страницы подобраны заголовок, пояснения и иллюстрация. Панель со ссылками выделена тонкой чёрной рамкой.','vyzov-narkologa-na-dom-v-vao'],
    ['Врачи и проверка','В блоке проверки указаны врачи из карточек на странице. Первый специалист указан как автор, второй как рецензент. Если специалист один, показан только автор.','kapelnitsa-v-moskovskoy-oblasti'],
    ['Формы заявки','Вопросы в формах зависят от услуги и места выезда. В контактах указан врач, который оказывает услугу на этой территории.','vyzov-narkologa-na-dom-v-moskovskoy-oblasty'],
    ['Время в пути','Перед вопросами и ответами добавлены местные ориентиры с расчётным временем в пути. В таблице приведены улицы, станции метро или населённые пункты.','kapelniczy-na-dom-v-altufevo'],
    ['Фотографии','Для девяти общих страниц Московской области подготовлены отдельные фотографии для первого экрана. На московских страницах услуг восстановлены исходные фотографии.','reabilitaciya-v-moskovskoy-oblasti'],
    ['Структура страниц','Удалены прежние блоки со статистикой обращений, историями клиентов и повторяющимися пояснениями о выезде. Убраны подписи к заменённым фотографиям.','vyzov-narkologa-na-dom-v-vao'],
    ['Первый экран','Восстановлены компактные пункты в первом экране. Под ним размещены рейтинг на Яндекс Картах и лицензия. Для услуг без выезда показаны режим работы, рейтинг и способы оплаты.','lechenie-alkogolizma-na-domu-v-moskovskoy-oblasti'],
    ['Цены и FAQ','Для каждого адреса подобраны прайс и ответы на вопросы. Прайсы оформлены в стиле основных услуг. У вопросов тонкий заголовок и отдельный контейнер без карточек врачей. Убраны повторяющиеся предупреждения с номерами 103 и 112. Стоимость дежурства нарколога указана по согласованию.','kapelnitsa-v-moskovskoy-oblasti'],
    ['Комментарии врачей','Комментарии распределены по страницам и специалистам. Отредактированы бытовые примеры, сокращены отступы у коротких цитат. Из блока проверки убрана отметка «ПроДокторов», дата обновления зафиксирована на 26.12.2026.','psihiatr-na-dom-v-moskovskoy-oblasti'],
    ['Города и структура','Убраны повторяющиеся разделы про дорогу, ожидание и приём, а также заключительный дисклеймер и источники. Выровнены отступы у вопросов и формы. Раздел «Куда мы выезжаем» получил заголовок H2. Выбор буквы открывает ссылки на города и посёлки без длинной прокрутки.','vyzov-narkologa-na-dom-v-moskovskoy-oblasty']
  ];
  items.forEach(([label,copy,slug],i)=>{
    const tab=markup('button','',tabs);
    tab.innerHTML=label+icon('chevron-down');
    const box=markup('div','',section);
    box.hidden=true;
    box.id='geo-detail-'+i;
    tab.setAttribute('aria-controls',box.id);
    tab.setAttribute('aria-expanded','false');
    tab.onclick=()=>{
      box.hidden=!box.hidden;
      tab.setAttribute('aria-expanded',String(!box.hidden));
    };
    markup('p','',box).textContent=copy;
    const url=markup('a','page',box);
    url.href='https://test-server-domain.ru/uslugi/'+slug+'/';
    url.target='_blank';
    url.rel='noopener';
    url.innerHTML='Открыть на тестовом сайте '+icon('arrow-up-right-from-square');
  });
}
function renderRoutes(){
  const item=markup('a','',nav);
  item.href='#sitemap';
  item.innerHTML=icon('sitemap')+'Карта сайта';
  const map=markup('section','',main);
  map.id='sitemap';
  markup('h2','',map).textContent='Создана единая XML-карта сайта';
  markup('p','',map).textContent='В карте сайта 1 897 уникальных адресов, включая 1 593 геостраницы. Для каждого адреса указан lastmod. Даты берутся из WordPress и файлов геоданных. В robots.txt указан один адрес карты.';
  const url=markup('a','page',map);
  url.href='https://test-server-domain.ru/sitemap.xml';
  url.textContent='Карта тестового сайта';
  url.target='_blank';url.rel='noopener';
  url.insertAdjacentHTML('beforeend',icon('arrow-up-right-from-square'));
  const a=markup('a','',nav);
  a.href='#redirects';
  a.innerHTML=icon('route')+'Редиректы';
  const section=markup('section','',main);
  section.id='redirects';
  markup('h2','',section).textContent='Обновлены правила перенаправления';
  markup('p','',section).textContent='Старые XML-карты перенаправляются на /sitemap.xml с кодом 301. Архивы по датам, авторам, рубрикам и тегам ведут на /blog/. Статьи и пагинация блога сохранены.';
  const tab=markup('button','',markup('div','tabs',section));
  tab.innerHTML='Адреса страниц <small>'+routes.length+'</small>'+icon('chevron-down');
  const box=markup('div','routes',section);
  box.id='route-list';
  box.hidden=true;
  tab.setAttribute('aria-controls',box.id);
  tab.setAttribute('aria-expanded','false');
  tab.onclick=()=>{
    box.hidden=!box.hidden;
    tab.setAttribute('aria-expanded',String(!box.hidden));
  };
  const table=markup('table','',box);
  const head=table.createTHead().insertRow();
  for(const label of ['Исходный адрес','Куда ведёт'])markup('th','',head).textContent=label;
  const body=table.createTBody();
  for(const paths of routes){
    const row=body.insertRow();
    for(const path of paths){
      const link=markup('a','',row.insertCell());
      link.href='https://test-server-domain.ru'+path;
      link.target='_blank';
      link.rel='noopener';
      link.textContent=path;
    }
  }
}
function render(){
  const words=normalize(search.value).split(' ').filter(Boolean);
  const rows=all.filter(row=>words.every(word=>row.search.includes(word)));
  $('output').textContent=rows.length+' из '+all.length;
  $('#empty').hidden=!!rows.length;
  main.replaceChildren();
  nav.replaceChildren();
  if(!words.length)renderGeoUpdate();
  for(const [key,title,label,symbol] of sections){
    const pageRows=examples[key] ? examples[key].map(([n,name,path,height,group])=>({
      n,name,url:'https://test-server-domain.ru'+path,height,group,file:'screens/review/'+n+'.webp'
    })).filter(row=>words.every(word=>normalize(row.name+' '+row.url+' '+title).includes(word))) : rows.filter(row=>heights[key][row.n]>0).map(row=>
      key==='geo' && Number(row.n)<=185 ? {...row,group:'Москва'} : row
    );
    if(!pageRows.length)continue;
    const a=markup('a','',nav);
    a.href='#'+key;
    a.innerHTML=icon(symbol)+label;
    const section=markup('section','',main);
    section.id=key;
    const h=markup('h2','',section);
    h.textContent=title;
    if(notes[key])markup('p','',section).textContent=notes[key];
    if(key==='profiles'){
      markup('p','',section).textContent='По 758 страницам совпадают услуга и территория, ещё 826 распределены по территории. Девять общих страниц МО относятся ко всей команде. Территориальное распределение требует подтверждения клиникой.';
    }
    if(key==='credits'){
      markup('p','',section).textContent='Первый специалист в блоке врачей указан как автор, второй — как рецензент. Если специалист один, указан только автор. Дата обновления зафиксирована на 25.12.2026. Ссылки с имён и отметка «ПроДокторов» убраны.';
    }
    const tabs=markup('div','tabs',section);
    tabs.setAttribute('role','group');
    tabs.setAttribute('aria-label',label);
    const gallery=markup('div','gallery',section);
    gallery.id='gallery-'+key;
    gallery.hidden=true;
    for(const group of new Set(pageRows.map(row=>row.group))){
      const groupRows=pageRows.filter(row=>row.group===group);
      const tab=markup('button','',tabs);
      tab.textContent=group;
      tab.insertAdjacentHTML('beforeend','<small>'+groupRows.length+'</small>'+icon('chevron-down'));
      tab.setAttribute('aria-expanded','false');
      tab.setAttribute('aria-controls',gallery.id);
      tab.onclick=()=>{
        const wasOpen=tab.getAttribute('aria-expanded')==='true';
        for(const item of tabs.children)item.setAttribute('aria-expanded','false');
        gallery.replaceChildren();
        gallery.hidden=wasOpen;
        if(wasOpen)return;
        tab.setAttribute('aria-expanded','true');
        gallery.setAttribute('aria-label',group);
        for(const row of groupRows){
          const article=markup('article','',gallery);
          const file=row.file||'screens/'+key+'/'+row.n.padStart(3,'0')+'.webp?v=6';
          const button=markup('button','shot',article);
          button.setAttribute('aria-label','Увеличить снимок — '+row.name);
          const img=markup('img','',button);
          img.loading='lazy';
          img.width=({form:461,faq:682,quiz:1384,aba:1384,nik:1384})[row.n]||1440;
          img.height=row.height||(key==='geo'&&({'187':1092,'188':1910})[row.n])||heights[key][row.n];
          img.src=file;
          img.alt=label+' — '+row.name;
          button.insertAdjacentHTML('beforeend',icon('magnifying-glass-plus'));
          button.onclick=()=>show(row,file);
          const a=markup('a','page',article);
          a.target='_blank';a.rel='noopener';
          linkTitle(a,row);
        }
        if(gallery.getBoundingClientRect().top>innerHeight*.72)gallery.scrollIntoView({block:'start'});
      };
    }
  }
  if(!words.length)renderRoutes();
  $('#empty').hidden=!!main.children.length;
  highlight();
}
function highlight(){
  const blocks=[...main.children];
  const active=blocks.filter(s=>s.getBoundingClientRect().top<=innerHeight*.3).pop()||blocks[0];
  for(const a of nav.children)a.classList.toggle('active',a.hash==='#'+active?.id);
}
search.oninput=render;
$('dialog button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>$('.picture img').removeAttribute('src');
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String(nav.classList.toggle('open')));
nav.onclick=()=>{nav.classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
window.addEventListener('scroll',highlight,{passive:true});
render();
document.getElementById(location.hash.slice(1))?.scrollIntoView();
