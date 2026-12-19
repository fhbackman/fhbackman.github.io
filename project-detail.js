'use strict';
(() => {
  const script=document.createElement('script');
  script.src='project-content.js';
  script.onload=renderPage;
  script.onerror=renderPage;
  document.head.append(script);
  function renderPage() {

const container=document.querySelector('#project-detail');
const id=new URLSearchParams(location.search).get('id');
const project=PROJECTS.find(item=>item.id===id);
const add=(parent,tag,text='',className='')=>{
  const el=document.createElement(tag);el.textContent=text;el.className=className;parent.append(el);return el;
};
if(!project){
  add(container,'h1','Project not found');
  add(container,'p','Return to the project library to select a project.','subtitle');
}else{
  document.title=project.title+' · Filip Hyckenberg Backman';
  add(container,'h1',project.title);
  const date=new Intl.DateTimeFormat('en',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(project.date+'-01T00:00:00Z'));
  add(container,'p',project.area+' · '+project.type+' · '+date,'subtitle');
  const tags=add(container,'div','','tags detail-tags');
  project.tags.forEach(tag=>add(tags,'span',tag,'tag'));
  add(container,'p',project.overview,'detail-intro');
  // Optional field in projects-data.js: gallery: [{src:'assets/demo.png', alt:'...', caption:'...'}],
  const slides = [
    {src:project.image, alt:project.imageAlt, caption:project.caption},
    ...(project.gallery || [])
  ].filter(slide => slide && slide.src);
  if (slides.length) showGallery(slides);
  project.sections.forEach(section=>{
    const block=add(container,'section','','detail-section');
    add(block,'h2',section.heading);add(block,'p',section.text);
  });
  // Repository links only appear when explicitly provided in projects-data.js.
  if(project.repository && /^https?:\/\//i.test(project.repository)){
    const link=add(container,'a','Open GitHub repository','button primary');
    link.href=project.repository;link.target='_blank';link.rel='noopener noreferrer';
  }
}

function showGallery(slides) {
  const multiple = slides.length > 1;
  let index = 0;
  add(document.head, 'style', `
    .pg-strip {display:flex;position:relative;overflow-x:auto;gap:8px;padding:0 12px 12px;scrollbar-width:thin}
    .pg-pick {padding:2px;flex:0 0 84px;border-radius:6px;border:2px solid transparent;background:var(--bg);cursor:pointer}
    .pg-pick img {height:48px;object-fit:contain}
    .pg-pick[aria-pressed=true] {border-color:var(--accent)}
    .pg-view {display:block; position:relative; border:none; padding:0; width:100%; background:var(--bg); cursor:zoom-in; touch-action:pan-y pinch-zoom}
    .pg-view:focus-visible {outline-offset:-3px}
    .pg-view img {max-height:70vh; object-fit:contain}
    .pg-zoom,.pg-key {display:grid;place-items:center; background:#101824ed; color:var(--text); border:1px solid #46546a; border-radius:7px; width:42px; height:42px; font:22px/1 system-ui}
    .pg-zoom {position:absolute;top:10px;right:10px;pointer-events:none}
    .pg-key {cursor:pointer;padding:0}
    .pg-key:hover,.pg-view:hover .pg-zoom {color:var(--accent);border-color:var(--accent)}
    .pg-bar {display:flex;align-items:center;gap:12px;padding:10px 14px;flex-wrap:wrap;border-top:1px solid var(--border)}
    .pg-caption {flex:1 1 220px;color:var(--muted);font:14px/1.5 system-ui;overflow-wrap:anywhere}
    .pg-nav {display:flex;align-items:center;gap:12px;margin-left:auto}
    .pg-count {font:13px var(--mono);color:var(--text)}
    .pg-modal {background:var(--surface);color:var(--text);width:96vw;max-width:1600px;max-height:96dvh;padding:0;border:1px solid var(--border);border-radius:10px}
    .pg-modal::backdrop {background:#05080de8}
    .pg-modal img {display:block;width:100%;height:calc(95dvh - 175px);min-height:120px;object-fit:contain;background:var(--bg);touch-action:pan-y pinch-zoom}
    .pg-close {margin:6px 8px 6px auto}
    html:has(.pg-modal[open]) {overflow:hidden}
  `);
  const fig = add(container,'figure','','detail-figure');
  fig.setAttribute('aria-label','Project images');
  const dialog = add(document.body,'dialog','','pg-modal');
  dialog.setAttribute('aria-label','Enlarged project image');
  function button(parent, text, label, action, css='pg-key') {
    const b = add(parent,'button',text,css);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.title = label;
    b.addEventListener('click',action);
    return b;
  }
  const open = button(fig,'','Enlarge image',()=>dialog.showModal(),'pg-view');
  const thumb = add(open,'img');
  add(open,'span','⤢','pg-zoom').setAttribute('aria-hidden','true');
  button(dialog,'×','Close',()=>dialog.close(),'pg-key pg-close');
  const large = add(dialog,'img');
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
  });
  const panels = [fig, dialog].map(parent=>{
    const bar = add(parent,parent===fig?'figcaption':'div','','pg-bar');
    const caption = add(bar,'span','','pg-caption');
    caption.setAttribute('aria-live','polite');
    let count;
    if(multiple){
      const nav = add(bar,'div','','pg-nav');
      button(nav,'←','Previous image',()=>move(-1));
      count = add(nav,'span','','pg-count');
      button(nav,'→','Next image',()=>move(1));
      parent.addEventListener('keydown',e=>{
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault();
          move(e.key==='ArrowLeft'?-1:1);
        }
      });
    }
    return {caption,count};
  });
  const strip=multiple ? add(fig,'div','','pg-strip') : null;
  const thumbnails = multiple ? slides.map((slide,i)=>{
    const pick=button(strip,'','Show image '+(i+1),()=>move(i-index),'pg-pick');
    const small=add(pick,'img');
    small.alt=''; small.loading='lazy'; small.src=slide.src;
    return pick;
  }) : [];
  function move(delta){
    index = (index + delta + slides.length) % slides.length;
    const slide = slides[index];
    thumbnails.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    if(strip){
      const chosen=thumbnails[index];
      strip.scrollLeft=chosen.offsetLeft-(strip.clientWidth-chosen.offsetWidth)/2;
    }
    for(const img of [thumb,large]){
      img.alt = slide.alt || slide.caption || project.title;
      img.src = slide.src;
    }
    open.setAttribute('aria-label','Enlarge image — '+thumb.alt);
    for(const panel of panels){
      panel.caption.textContent = slide.caption || slide.alt || '';
      if(panel.count) panel.count.textContent = (index+1)+' / '+slides.length;
    }
  }
  thumb.onerror = ()=>{
    for(const panel of panels) panel.caption.textContent='Image unavailable — '+slides[index].src;
  };
  if(multiple) for(const target of [open,large]){
    let start;
    target.addEventListener('touchstart',e=>{
      start=e.touches.length===1 ? e.touches[0] : null;
    },{passive:true});
    target.addEventListener('touchend',e=>{
      if(!start) return;
      const dx=e.changedTouches[0].clientX-start.clientX;
      const dy=e.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5){
        if(e.cancelable) e.preventDefault();
        move(dx<0?1:-1);
      }
    },{passive:false});
  }
  move(0);
}

  }
})();
