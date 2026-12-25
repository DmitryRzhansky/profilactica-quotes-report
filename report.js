const notes = {
  geo:'В выездной службе первой открывается вкладка «Оборудование», за ней идёт «География выезда». Подписи внутри географии оформлены без H3. Московские страницы ведут на страницы округов. В округах перечислены станции метро, для которых есть страницы этой услуги. На страницах Московской области города сгруппированы по алфавиту. Примеры для округа и области показаны на услуге вызова нарколога.',
  legal:'Для каждой из 185 услуг подготовлен отдельный текст с предупреждениями и номерами 103 и 112. В каждой подборке 10 источников с указанием организации, сайта и языка. Ссылки добавлены в микроразметку страницы.',
  equipment:'На 11 страницах во вкладке «Оборудование» вместо общего видеоблока появились три карточки для конкретной услуги и памятка. Видео открываются по нажатию, для отдельных фрагментов есть ссылки с отметками времени.',
  trust:'Карточки рейтинга и лицензии остались под первым экраном. Повторный блок «Лицензии и разрешительная документация» внизу 185 страниц убран.',
  stages:'Заголовки разделов и карточек приведены к тонкому начертанию темы. Номера этапов остались в цветных кружках и больше не входят в текст заголовков.',
  prices:'Подписи к дополнительным предложениям и способам оплаты выведены обычным текстом. Под прайсом размещены образец договора, способы оплаты и QR-код.',
  doctors:'Для каждой услуги показаны один или два специалиста. Подпись «Профессиональные навыки» больше не входит в структуру заголовков.'
};
const sections = [
  ['geo','Возвращена география выезда','География выезда','map-location-dot'],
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
const routes = [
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
function renderRoutes(){
  const a=markup('a','',nav);
  a.href='#redirects';
  a.innerHTML=icon('route')+'Редиректы';
  const section=markup('section','',main);
  section.id='redirects';
  markup('h2','',section).textContent='Обновлены правила перенаправления';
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
      link.href='https://profilactica.clinic'+path;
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
  for(const [key,title,label,symbol] of sections){
    const pageRows=rows.filter(row=>heights[key][row.n]>0).map(row=>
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
          const file='screens/'+key+'/'+row.n.padStart(3,'0')+'.webp?v=5';
          const button=markup('button','shot',article);
          button.setAttribute('aria-label','Увеличить снимок — '+row.name);
          const img=markup('img','',button);
          img.loading='lazy';
          img.width=1440;
          img.height=heights[key][row.n];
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
