const paths={prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2c-6 4-6 16 0 20 6-4 6-16 0-20',
 moon:'M21 13a9.5 9.5 0 1 1-10-11 8 8 0 0 0 10 11Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6M18.4 18.4 20 20M4 20l1.6-1.6m12.8-12.8L20 4',
 menu:'M3 7h18M3 16h18',x:'M5 5l14 14M5 19 19 5',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',
 'in':'M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5ZM7 10.5v7M7 7v.2m4.3 3.3v7m0-3.9c0-4.1 5.7-4.5 5.7-.3v4.2',
 git:'M9 22v-3.5c-4 1.2-4.5-1-5.3-2-.4-.5-.9-.8-1.7-1M15.5 22v-3.9c0-1-.3-1.8-1-2.4 3.8-.4 7.1-1.8 7.1-7 0-1.5-.6-2.8-1.7-3.8.4-1 .3-2.5-.1-3.5-1.5 0-2.7.7-4.4 1.7a13 13 0 0 0-6.8 0C7 2 5.4 1.3 4.3 1.4c-.5 1.1-.6 2.4-.1 3.5-1.2 1.1-1.8 2.4-1.8 3.8 0 5.2 3.3 6.6 7.2 7-.6.5-.9 1.6-.9 2.5',
 pin:'M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 terminal:'M4 5l7 7-7 7m9 0h7',
 rain:'M5 15a5 5 0 0 1 0-9.5A7 7 0 0 1 18 7a4 4 0 0 1 1 8M9 13l-2 5m7-5-3 8m7-4-1 3',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m-5 0 5-5',
 volume:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',
 badge:'M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0M8 15l-1 7 5-3 5 3-1-7M9 9l2 2 4-4',
 bug:'M6 12a6 6 0 0 1 12 0v3a6 6 0 0 1-12 0zM6 12h12M12 12v9M8 6 5 3M16 6l3-3M6 14H2M18 14h4M6 10 2 8m16 2 4-2M6 18l-4 2m16-2 4 2',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
 pen:'M3 21l4-15 11 3 3 7-8 5zM3 21l8-8m3-2a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 3l7 7',
 copy:'M8 8h13v13H8zM5 16H3V3h13v2',
 play:'M6 4v16l13-8z'
}
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const all=s=>[...document.querySelectorAll(s)]
all('[data-i]').forEach(el=>el.innerHTML=svg(el.dataset.i))
const get=k=>{try{return localStorage.getItem('portfolio.'+k)}catch{}}
const save=(k,v)=>{try{localStorage.setItem('portfolio.'+k,v)}catch{}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const body=document.body, finder=$('#finder'), field=$('#finder input')
let group='all',selected=2
const groups=['lab','lab','app','app','web','app','web','lab','web','web']
const order=[2,3,0,1,9,6,4,7,8,5]
const tags=['scroll mobile doom cinematic animación','ropa tienda moda ecommerce 3d','ventas pagos gestión stock cuotas catalogo whatsapp','react fútbol estadisticas api','fitness landing gimnasio','javascript tareas productividad','tienda ecommerce catálogo panadería','css animación pixel','eventos invitaciones','reservas turismo suites']
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
})
modal.onclose=()=>{ if(!modal.open) $('.inside').replaceChildren() }
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function results(){
 const data=items(),q=clean(field.value.trim())
 $('#matches').innerHTML=order.filter(j=>clean(data[j].join(' ')+' '+tags[j]+' '+caseInfo[j].stack.join(' ')).includes(q)).map(j=>{
 const item=data[j]
 return '<button data-go="'+j+'"><img src="'+item[0]+'.webp" alt=""><span>'+item[1]+'<small>'+item[2+en]+'</small></span></button>'
 }).join('')||'<p>'+tr('No encontré ese proyecto. Probá con «tienda» o «React».','No results. Try “React” or “web”.')+'</p>'
 all('[data-go]').forEach(b=>b.onclick=()=>{finder.close();openProject(+b.dataset.go)})
}
function find(){field.value='';results();finder.showModal();field.focus()}
field.oninput=results
finder.onkeydown=e=>{
 const a=[field,...all('[data-go]')],k=a.indexOf(e.target)
 if(e.key==='Enter'&&k===0){e.preventDefault();a[1]?.click()}
 if(k>=0&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();a[(k+(e.key==='ArrowUp'?-1:1)+a.length)%a.length].focus()}
}
$('#find').onclick=find
function menu(open){
 $('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=svg(open?'x':'menu')
}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.composedPath().includes($('#menu'))&&$('header').classList.contains('open'))menu(false)})
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!modal.open&&!$('#terminal').open){e.preventDefault();if(finder.open)finder.close();else find()}
 if(e.key==='Escape')menu(false)
})
const header=$('header'),nav=[...all('nav a'),$('.contact')]
const sections=nav.map(a=>a.hash==='#home'?$('#journey'):$(a.hash))
let navTops=[],currentLink,headerPinned
function measureLinks(){
 navTops=sections.map(el=>el.getBoundingClientRect().top+scrollY)
 syncHeader()
}
function syncHeader(){
 const y=scrollY+innerHeight*.38
 let i=navTops.length-1
 while(i>0&&navTops[i]>y)i--
 if(nav[i]!==currentLink){
  currentLink?.removeAttribute('aria-current')
  currentLink=nav[i];currentLink.setAttribute('aria-current','location')
 }
 const pin=scrollY>35
 if(pin!==headerPinned){headerPinned=pin;header.classList.toggle('stick',pin)}
}
const resizeNav=new ResizeObserver(measureLinks)
sections.forEach(section=>resizeNav.observe(section))
addEventListener('scroll',syncHeader,{passive:true})
addEventListener('resize',measureLinks)
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('alejof.silva@gmail.com');$('#copied').textContent=tr('Correo copiado','Copied')}catch{const r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copied').textContent=tr('Correo seleccionado para copiar','Email selected for copying')}setTimeout(()=>$('#copied').textContent='',3000)}
function theme(){
 const light=body.classList.contains('light')
 $('#theme').innerHTML=svg(light?'moon':'sun')
 label('#theme',light?tr('Usar tema oscuro','Dark mode'):tr('Usar tema claro','Light mode'))
}
const label=(s,n)=>{$(s).title=n;$(s).setAttribute('aria-label',n)}
$('#theme').onclick=()=>{const light=body.classList.toggle('light');save('theme',light?'light':'dark');theme()}
function render(){
 document.documentElement.lang=tr('es','en')
 document.title=tr('Alejo Silva — Desarrollo web, diseño y QA','Alejo Silva — Web development, design & QA')
 all('[data-en]').forEach(el=>{el.dataset.es??=el.textContent;el.textContent=tr(el.dataset.es,el.dataset.en)})
 $('#cv').href='AlejoSilvaCv_'+tr('ES','EN')+'.pdf'
 $('#lang b').textContent=tr('ES','EN')
 $('#laptop').dataset.hint='Terminal';label('#lang',tr('Switch to English','Cambiar a español'))
 label('#menu',tr('Menú','Menu'));label('#copy',tr('Copiar email','Copy email'))
 label('#laptop','Terminal · Ctrl + `')
 label('#find',tr('Buscar proyectos','Search projects'));label('#weather',tr('Lluvia','Rain'));label('#sound',tr('Sonido ambiente','Ambient sound'))
 $('#vista').alt=tr('Alejo con un mate frente al Obelisco de Buenos Aires','Alejo drinking mate overlooking the Obelisk in Buenos Aires')
 field.placeholder=tr('Buscar por proyecto o tecnología','Search projects or technologies')
 field.setAttribute('aria-label',field.placeholder)
 if(navigator.platform.includes('Mac'))$('kbd').textContent='⌘ K'
 theme();list();test();measureLinks()
}
$('#lang').onclick=()=>{en=1-en;save('lang',tr('es','en'));render()}
body.classList.toggle('light',get('theme')==='light')
en=+(get('lang')==='en')
render()

