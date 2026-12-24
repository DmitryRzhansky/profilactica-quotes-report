const sections = [
  ['quiz','Добавлены интерактивные блоки','Интерактивные блоки','list-check'],
  ['benefits','Обновлены преимущества','Преимущества','star'],
  ['stages','Обновлены этапы оказания услуг','Этапы','layer-group'],
  ['prices','Обновлены прайсы и способы оплаты','Прайсы и оплата','credit-card'],
  ['links','Добавлен блок перелинковки','Перелинковка','link'],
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
function render(){
  const words=normalize(search.value).split(' ').filter(Boolean);
  const rows=all.filter(row=>words.every(word=>row.search.includes(word)));
  $('output').textContent=rows.length+' из '+all.length;
  $('#empty').hidden=!!rows.length;
  main.replaceChildren();
  nav.replaceChildren();
  for(const [key,title,label,symbol] of sections){
    const pageRows=rows.filter(row=>row.n!=='186'||key==='quotes');
    if(!pageRows.length)continue;
    const a=markup('a','',nav);
    a.href='#'+key;
    a.innerHTML=icon(symbol)+label;
    const section=markup('section','',main);
    section.id=key;
    const h=markup('h2','',section);
    h.textContent=title;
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
          const file='screens/'+key+'/'+row.n.padStart(3,'0')+'.webp';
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
