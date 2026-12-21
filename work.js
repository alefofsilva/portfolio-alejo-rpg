const $=s=>document.querySelector(s), modal=$('dialog')
const projects=[
['doom','Nexora / Doom','Web cinematográfica','Cinematic website','Diseñé una experiencia móvil que cuenta la historia de un personaje a través de su máscara. La navegación por capítulos permite pasar del retrato al entorno y explorar la armadura.','I designed a mobile experience that tells a character’s story through his mask. Chapter navigation takes visitors from the portrait to the setting and the armor.'],
['rack','Nexora / El perchero','Moda interactiva','Interactive fashion','¿Cómo mostrar ambos lados de una prenda sin abrir otra página? En esta tienda conceptual las prendas giran al pasar el cursor. Al elegir una, se desliza al centro para verla de frente y de espalda.','How can shoppers see both sides of an item without leaving the page? In this concept store, clothes rotate on hover. A selected item slides to the center for front and back views.'],
['pay','Electro SCR','Gestión comercial · En desarrollo','Retail management · In development','El cliente elige cómo financiar cada producto y prepara un pedido por WhatsApp. En el panel, el revendedor registra anticipos y consulta el saldo pendiente. El video recorre el catálogo y las opciones de pago.','Customers choose a payment plan for each product and prepare an order for WhatsApp. The reseller dashboard tracks deposits and outstanding balances. The video shows the catalog and payment options.'],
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
const extras=[
 ['PowerFit','PowerFit','Una landing para conocer los servicios del gimnasio y consultar por WhatsApp.','A gym landing page with training options and a direct WhatsApp link.'],
 ['Lista de tareas','Task list','Agregá tareas, marcalas como hechas y volvé a abrir la página. La lista se guarda en el navegador.','Add tasks, mark them as done and come back later. The list is stored in your browser.'],
 ['Acumat 2.0','Acumat 2.0','Catálogo de maquinaria para panaderías. Permite comparar equipos y armar un carrito.','A bakery equipment catalog with product listings and a shopping cart.'],
 ['Spider-Man','Spider-Man','Una animación en CSS que combina pixel art y movimiento.','A CSS animation combining pixel art and motion.'],
 ['Invitación VIP','VIP invitation','Pase digital de cumpleaños con los datos del evento y confirmación por WhatsApp.','A digital birthday pass with event details and an RSVP via WhatsApp.'],
 ['Hotel Aura','Hotel Aura','Una visita al hotel a través de sus suites, experiencias y galería de fotos.','A tour of the hotel through its suites, experiences and photo gallery.']
]
const pages='https://alefofsilva.github.io/'
function items(){
 return [...projects,...archive.map(([repo,,key,,,es,eng],i)=>[key,extras[i][en],es,eng,...extras[i].slice(2)])]
}
function linkTo(j){
 const url=[pages+'nexora-doom-scroll/','perchero.html','https://electroscr.com.ar/','partido.html?'+tr('es','en'),'https://landing-gimnasio-theta.vercel.app/'][j]||pages+archive[j-4][0]+'/'
 const label=j===3?tr('Explorar ficha de ejemplo','Explore sample match'):j===1?tr('Abrir demo del perchero','Open rack demo'):tr('Visitar proyecto','Visit project')
 return `<a class="visit" target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`
}
function openProject(j){
 const [key,name,...t]=items()[j]
 const demo=[3,4,5,6,8,9].includes(j)
 const note=demo?tr('Vista ilustrativa creada a partir de la interfaz.','Illustrative preview based on the interface.'):j===1?tr('El enlace abre la versión inicial del perchero.','The link opens the first version of the rack.'):''
 modal.classList.toggle('wide',![0,1,7,8].includes(j))
 $('.inside').innerHTML=`<div class="player"><video controls muted autoplay playsinline poster="${key}.webp" src="${key}.mp4" aria-label="${name}"></video>${linkTo(j)}</div><div class="description"><small class="${j===3?'pause':''}">${t[en]}</small><h3 id="title">${name}</h3><p>${t[2+en]}</p><p class="note">${note}</p>${j>=4?'<a class="repo" href="https://github.com/alefofsilva/'+archive[j-4][0]+'" target="_blank" rel="noopener">GitHub ↗</a>':''}</div>`
 modal.showModal();modal.scrollTop=0
}
function theme(){
 const dark=document.documentElement.classList.contains('dark')
 const b=$('.theme')
 b.innerHTML=dark?'☀ <span>'+tr('Claro','Light')+'</span>':'☾ <span>'+tr('Oscuro','Dark')+'</span>'
 b.title=dark?tr('Cambiar a tema claro','Switch to light mode'):tr('Cambiar a tema oscuro','Switch to dark mode')
 b.setAttribute('aria-label',b.title)
}
$('.theme').onclick=()=>{
 const dark=document.documentElement.classList.toggle('dark')
 try{localStorage.setItem('portfolio.theme',dark?'dark':'light')}catch{}
 theme()
}
function render(){
document.documentElement.lang=tr('es','en')
document.title=tr('Alejo Silva — Diseño web y QA','Alejo Silva — Web design & QA')
document.querySelectorAll('.langs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===en))
$('#cv').href='AlejoSilvaCv_'+tr('ES','EN')+'.pdf'
document.querySelectorAll('[data-en]').forEach(el=>{el.dataset.es??=el.textContent;el.textContent=tr(el.dataset.es,el.dataset.en)})
theme()
$('.grid').innerHTML=items().map(([key,name,...t],j)=>`<article><button><span class="art ${key}"><img loading="lazy" alt="" src="${key}.webp"><b>▶ ${tr('Ver video','Watch video')}</b></span><h3>${name}</h3><small class="${j===3?'pause':''}">${String(j+1).padStart(2,'0')} / ${t[en]}</small></button>${linkTo(j)}</article>`).join('')
document.querySelectorAll('.grid button').forEach((btn,j)=>btn.onclick=()=>openProject(j))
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
