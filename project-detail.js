'use strict';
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
  const fig=add(container,'figure','','detail-figure');
  const image=add(fig,'img');image.src=project.image;image.alt=project.imageAlt;
  add(fig,'figcaption',project.caption);
  project.sections.forEach(section=>{
    const block=add(container,'section','','detail-section');
    add(block,'h2',section.heading);add(block,'p',section.text);
  });
  // Repository links only appear when explicitly provided in projects-data.js.
  if(project.repository){
    const link=add(container,'a','Open GitHub repository','button primary');
    link.href=project.repository;link.target='_blank';link.rel='noopener noreferrer';
  }
}
