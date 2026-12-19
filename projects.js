'use strict';
(() => {
  const script=document.createElement('script');
  script.src='project-content.js';
  script.onload=renderPage;
  script.onerror=renderPage;
  document.head.append(script);
  function renderPage() {


const area = document.querySelector('#area');
const sort = document.querySelector('#sort');
const grid = document.querySelector('#project-grid');
const count = document.querySelector('#results-count');
const viewButtons = [...document.querySelectorAll('[data-view]')];
const validViews = ['list', 'grid3', 'grid5'];
const dateFormat = new Intl.DateTimeFormat('en', {month:'short',year:'numeric',timeZone:'UTC'});
let view = 'grid3';

function readPreference(key, fallback) {
  try { return localStorage.getItem('fhb-'+key) || fallback; } catch { return fallback; }
}
function savePreference(key,value) {
  try { localStorage.setItem('fhb-'+key,value); } catch { /* Optional preference only. */ }
}
function make(tag, className='', text='') {
  const el=document.createElement(tag);
  if(className) el.className=className;
  if(text) el.textContent=text;
  return el;
}
function makeCard(project) {
  const card=make('a','project-card');
  card.href='project.html?id='+encodeURIComponent(project.id);
  const preview=make('div','project-image');
  const img=make('img'); img.src=project.image; img.alt=project.imageAlt; img.loading='lazy';
  img.width=840; img.height=410;
  img.style.objectFit='contain';
  preview.style.background='#111a27';
  preview.append(img);
  const content=make('div','project-body');
  const meta=make('div','project-meta');
  const areaText=make('span','area-text',project.area);
  const date=make('time','muted small',dateFormat.format(new Date(project.date+'-01T00:00:00Z')));
  date.dateTime=project.date;
  meta.append(areaText,date);
  const title=make('h2','project-title',project.title);
  const description=make('p','project-summary',project.summary);
  const tags=make('div','tags');
  project.tags.forEach(tag=>tags.append(make('span','tag',tag)));
  content.append(meta,title,description,tags);
  card.append(preview,content);
  return card;
}
function render() {
  const filtered=PROJECTS.filter(project=>area.value==='all'||project.area===area.value);
  filtered.sort((a,b)=>sort.value==='oldest'?a.date.localeCompare(b.date):b.date.localeCompare(a.date));
  grid.replaceChildren(...filtered.map(makeCard));
  count.textContent=filtered.length+' '+(filtered.length===1?'project':'projects');
  if(!filtered.length) grid.append(make('p','empty-state','No projects match this filter.'));
}
function setView(next) {
  if(!validViews.includes(next)) return;
  view=next;
  grid.className='project-grid '+view;
  viewButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
  savePreference('view',view);
}

[...new Set(PROJECTS.map(project=>project.area))].sort().forEach(name=>{
  const option=make('option','',name);option.value=name;area.append(option);
});
const savedArea=readPreference('area','all');
if([...area.options].some(option=>option.value===savedArea))area.value=savedArea;
const savedSort=readPreference('sort','newest');
if(['newest','oldest'].includes(savedSort))sort.value=savedSort;
const savedView=readPreference('view','grid3');
setView(validViews.includes(savedView)?savedView:'grid3');
area.addEventListener('change',()=>{savePreference('area',area.value);render()});
sort.addEventListener('change',()=>{savePreference('sort',sort.value);render()});
viewButtons.forEach(button=>button.addEventListener('click',()=>setView(button.dataset.view)));
render();

  }
})();
