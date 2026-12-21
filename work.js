const $=s=>document.querySelector(s), modal=$('dialog')
const projects=[
['doom','Nexora / Doom','Web cinematográfica','Cinematic website','Diseñé una experiencia móvil que cuenta la historia de un personaje a través de su máscara. La navegación por capítulos permite pasar del retrato al entorno y explorar la armadura.','I designed a mobile experience that tells a character’s story through his mask. Chapter navigation takes visitors from the portrait to the setting and the armor.'],
['rack','Nexora / El perchero','Moda interactiva','Interactive fashion','¿Cómo mostrar ambos lados de una prenda sin abrir otra página? En esta tienda conceptual las prendas giran al pasar el cursor. Al elegir una, se desliza al centro para verla de frente y de espalda.','How can shoppers see both sides of an item without leaving the page? In this concept store, clothes rotate on hover. A selected item slides to the center for front and back views.'],
['pay','Electro SCR','Gestión comercial · En desarrollo','Retail management · In development','El cliente elige cómo financiar cada producto y prepara un pedido por WhatsApp. En el panel, el revendedor registra anticipos y consulta el saldo pendiente. La captura muestra datos de prueba.','Customers choose a payment plan for each product and prepare an order for WhatsApp. The reseller dashboard tracks deposits and outstanding balances. The screenshot uses test data.'],
['ball','De Primera','Fútbol argentino · Proyecto personal','Argentine football · Personal project','Reuní resultados, formaciones y resúmenes en una ficha por partido. La interfaz en React consulta datos en vivo y distingue entre una estadística en cero y un dato que todavía no llegó.','I brought scores, lineups and highlights together on a single match page. The React interface polls live data and distinguishes a zero value from a statistic that has yet to arrive.']]
let en=0
const archive=[
['landing-gimnasio','GYM','gym','Gimnasio','Gym','Landing page','Landing page'],
['todo-list-app','✓ To do','todo','Lista de tareas','Task list','Aplicación web','Web app'],
['acumat-2.0','ACUMAT','acu','Acumat 2.0','Acumat 2.0','Proyecto web','Web project'],
['spiderman-css-animation','SPIDER-MAN','spidey','Spider-Man','Spider-Man','Animación CSS','CSS animation'],
['invitacion-vip-25','VIP 25','vip','Invitación VIP','VIP invitation','Invitación digital','Digital invitation'],
['hotel-landing-page','Hotel','hotel','Hotel','Hotel','Landing page','Landing page']]
projects[3]=['ball','De Primera','Proyecto personal · En desarrollo · En pausa','Personal project · Development on hold','Estoy desarrollando una web de fútbol argentino en React. La ficha reúne resultados, formaciones y estadísticas de cada partido. Pausé el desarrollo por ahora. Podés explorar esta recreación con datos de ejemplo.','I’m building a React site for Argentine football. Each match page brings together scores, lineups and stats. Development is currently on hold. Explore this interactive mockup with sample data.']
const tr=(a,b)=>en?b:a
function metric(label,a,b,unit=''){
 return `<div class="split"><span>${a}${unit}</span><span>${label}</span><span>${b}${unit}</span></div><div class="meter" style="--v:${100*a/(a+b)}%"></div>`
}
function match(full=false){
return `<div class="match"><div class="top">DE PRIMERA <em>${tr('EJEMPLO','SAMPLE')} · FT</em></div><div class="score"><span><i></i>River</span><strong>2 – 1</strong><span><i></i>Racing</span></div>${full?`<div class="tabs"><button aria-pressed="true">${tr('Estadísticas','Stats')}</button><button aria-pressed="false">${tr('Formación','Lineup')}</button></div><output aria-live="polite"></output>`:metric(tr('Posesión','Possession'),56,44,'%')}</div>`
}
function formation(){
return '<div class="split">River · 4-3-3</div><div class="field">'+[[1],[4,2,6,3],[8,5,10],[7,9,11]].map(col=>'<span>'+col.map(n=>'<i>'+n+'</i>').join('')+'</span>').join('')+'</div>'
}
function openProject(j){
const [key,name,...t]=projects[j]
const media=j<2?`<video controls playsinline muted autoplay poster="${key}.webp" src="${key}.mp4"></video>`:j===2?'<img src="pay.webp" alt="Electro SCR">':match(true)
$('.inside').innerHTML=media+`<div><small class="${j===3?'pause':''}">${t[en]}</small><h3 id="title">${name}</h3><p>${t[2+en]}</p></div>`
if(j===3){
 const tabs=document.querySelectorAll('.tabs button')
 const show=i=>{
 tabs.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 $('output').innerHTML=i?formation():metric(tr('Posesión','Possession'),56,44,'%')+metric(tr('Remates','Shots'),14,9)+metric(tr('Al arco','On target'),6,4)
 }
 tabs.forEach((b,i)=>b.onclick=()=>show(i));show(0)
}
modal.showModal();modal.scrollTop=0
}
function render(){
document.documentElement.lang=tr('es','en')
document.title=tr('Alejo Silva — Diseño web y QA','Alejo Silva — Web design & QA')
document.querySelectorAll('.langs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===en))
$('#cv').href='AlejoSilvaCv_'+tr('ES','EN')+'.pdf'
document.querySelectorAll('[data-en]').forEach(el=>{el.dataset.es??=el.textContent;el.textContent=tr(el.dataset.es,el.dataset.en)})
$('.grid').innerHTML=projects.map(([key,name,...t],j)=>`<article><button><span class="art ${key}">${j===3?match():'<img alt="" src="'+key+'.webp">'}<b>${j<2?tr('▶ Ver demo','▶ Watch demo'):j===3?tr('Explorar ficha ↗','Explore match ↗'):tr('Ver caso ↗','View case ↗')}</b></span><h3>${name}</h3><small class="${j===3?'pause':''}">0${j+1} / ${t[en]}</small></button></article>`).join('')
document.querySelectorAll('article button').forEach((btn,j)=>btn.onclick=()=>openProject(j))
$('.grid').insertAdjacentHTML('beforeend','<div class="archive"></div>');$('.archive').innerHTML=archive.map(([repo,word,theme,...labels],j)=>`<a href="https://github.com/alefofsilva/${repo}" target="_blank" rel="noopener"><span class="art ${theme}"><strong>${word}</strong><b>GitHub ↗</b></span><h3>${labels[en]}</h3><small>${String(j+5).padStart(2,'0')} / ${labels[2+en]}</small></a>`).join('')
}
$('dialog button').onclick=()=>modal.close()
modal.onclose=()=>$('.inside').replaceChildren()
modal.onclick=e=>{if(e.target===modal)modal.close()}
try{en=Number(localStorage.getItem('portfolio.lang')==='en')}catch{}
document.querySelectorAll('.langs button').forEach((btn,i)=>btn.onclick=()=>{en=i;render();typing();try{localStorage.setItem('portfolio.lang',document.documentElement.lang)}catch{}})
render()
let timer
function typing(){
 clearTimeout(timer)
 const words=[tr('Desarrollador web','Web developer'),tr('Diseñador web','Web designer'),'QA Tester']
 let i=0,n=words[0].length,erase=true
 const step=()=>{
  const word=words[i]
  $('#role').textContent=word.slice(0,n)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  let delay=erase?48:95
  if(n===word.length){erase=true;delay=2550}
  if(!n){erase=false;i=(i+1)%words.length;delay=200}
  n+=erase?-1:1
  timer=setTimeout(step,delay)
 }
 step()
}
typing()
const links=[...document.querySelectorAll('nav a')]
function highlight(){
 const sections=links.map(a=>document.querySelector(a.hash))
 let current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.42).pop()||sections[0]
 links.forEach(a=>{a.classList.toggle('active',a.hash==='#'+current.id);if(a.classList.contains('active'))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',highlight,{passive:true});highlight()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}))
document.querySelectorAll('#about>*,#work h2,.services article').forEach(el=>observer.observe(el))
