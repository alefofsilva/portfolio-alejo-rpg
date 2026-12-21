// Each case contains a design constraint, a decision, a user flow and a test to try.
const caseInfo=[
{stack:['JavaScript','CSS','Canvas 2D'],tone:'#37b89e',
challenge:['Armar una máscara al ritmo del scroll sin que el lector pierda el control.','Assemble a mask at the reader’s own scrolling pace.'],
decision:['Dividí la máscara en siete piezas. Cada una calcula su posición a partir del desplazamiento, así que se puede volver atrás.','I split the mask into seven pieces. Each one reads scroll progress, so the sequence also works in reverse.'],
flow:['Scroll / progreso / capas de la máscara','Scroll / progress / mask layers'],
check:['Volvé hacia arriba a mitad del armado. Las piezas deben retroceder en el mismo orden inverso.','Scroll back up halfway through. The pieces should retrace their paths.']},
{stack:['JavaScript','CSS 3D','HTML'],tone:'#adbf42',
challenge:['Mostrar el estampado de la espalda sin hacer que el comprador pierda de vista la prenda.','Show the print on the back without losing the selected garment.'],
decision:['Separé la prenda elegida del lado visible. Al avanzar a otra, vuelvo siempre al frente.','I keep the selected garment and the visible side separate. A new selection always starts on the front.'],
flow:['Selección / lado visible / vista de la prenda','Selection / visible side / garment view'],
check:['Mirá la espalda de una prenda y pasá a otra. La siguiente debe aparecer de frente.','Show the back of an item and switch to another. The next one should face forward.']},
{stack:['JavaScript','Supabase','PostgreSQL'],tone:'#478edf',
challenge:['¿Cómo combinar productos con distintos planes de pago sin confundir al cliente ni al revendedor?','How do you mix payment plans in a single order without confusing the buyer or reseller?'],
decision:['Cada producto conserva su propio plan. El pedido guarda las condiciones de la venta para que un cambio de precio posterior no modifique su saldo.','I keep a plan per product and store the sale terms with the order. A later price change should leave the balance intact.'],
flow:['Catálogo / pedido / cuotas / registro de cobros','Catalog / order / installments / payments'],
check:['El laboratorio reproduce dos riesgos de una venta financiada. Probá una cancelación repetida y un vencimiento a fin de mes.','The lab models two risks in a financed sale. Try a duplicate cancellation and a month-end due date.']},
{stack:['React','Node.js','Supabase'],tone:'#20a681',
challenge:['Distinguir una estadística que todavía no llegó de un cero real.','Tell a missing statistic apart from a real zero.'],
decision:['La ficha separa los datos de cada partido de su presentación. La demo usa datos de ejemplo para que puedas probar las pestañas sin esperar un partido en vivo.','The match view is separate from the data source. Sample data lets you test its tabs even when no match is live.'],
flow:['API / caché / ficha en React','API / cache / React match view'],
check:['Alterná entre estadísticas y formación. El marcador tiene que mantenerse. En el laboratorio podés simular un dato faltante.','Switch between stats and lineup. The score should stay put. Try a missing value in the lab.']},
{stack:['Landing page','WhatsApp'],tone:'#30bb8e',
challenge:['Convertir una visita desde el celular en una consulta sobre entrenamiento.','Make it simple to ask about training from a phone.'],
decision:['Organicé la información por servicio y dejé el contacto por WhatsApp al alcance del visitante.','I grouped the information by service and kept WhatsApp within reach.'],
flow:['Inicio / servicios / consulta','Home / services / inquiry'],
check:['Abrí el contacto desde el celular y verificá el destino sin enviar el mensaje.','Open the contact link on a phone and check the destination without sending a message.']},
{stack:['JavaScript','localStorage'],tone:'#4587de',
challenge:['Conservar las tareas al cerrar la pestaña sin pedir una cuenta.','Keep tasks after closing the tab without requiring an account.'],
decision:['Guardo la lista en el navegador. Los datos se recuperan en el mismo dispositivo y perfil.','I save the list in the browser. It stays in the same device and browser profile.'],
flow:['Tarea / almacenamiento local / lista','Task / local storage / list'],
check:['Marcá una tarea y recargá la página. Comprobá que se mantenga el estado.','Complete a task and reload. Check that its status persists.']},
{stack:['HTML','CSS','JavaScript'],tone:'#e7a035',
challenge:['Ayudar a una panadería a comparar maquinaria y reunir los equipos que necesita.','Help a bakery compare machines and collect the equipment it needs.'],
decision:['Organicé las máquinas en un catálogo con carrito para revisar la selección antes de consultar.','I organized machines in a catalog with a cart that lets the buyer review the selection.'],
flow:['Catálogo / selección / carrito','Catalog / selection / cart'],
check:['Agregá dos equipos distintos. Quitá uno y comprobá que el otro siga en el carrito.','Add two different machines. Remove one and check that the other stays in the cart.']},
{stack:['CSS','Pixel art'],tone:'#d65b67',
challenge:['Mantener la silueta reconocible mientras se mueve un personaje de pixel art.','Keep a pixel-art silhouette recognizable while it moves.'],
decision:['Trabajé la figura y su movimiento con CSS para que el navegador reproduzca el ciclo.','I used CSS for the figure and its motion so the browser can play the loop.'],
flow:['Figura / estilos / ciclo de movimiento','Figure / styles / animation loop'],
check:['Observá la unión entre el final y el comienzo del ciclo.','Watch the transition from the last frame back to the first.']},
{stack:['Diseño responsive','WhatsApp'],tone:'#c5943c',
challenge:['Reunir los datos de una fiesta y la confirmación de asistencia en el mismo pase.','Combine event details and the RSVP in one pass.'],
decision:['Di prioridad a la fecha, el lugar y la confirmación para consultar la invitación desde el teléfono.','I prioritized date, location and RSVP so guests can use the invitation on their phones.'],
flow:['Invitación / datos del evento / confirmación','Invitation / event details / RSVP'],
check:['Probá la invitación con el texto ampliado y revisá si podés leer la fecha sin desplazar hacia los costados.','Zoom the text and check that the date is readable without horizontal scrolling.']},
{stack:['HTML','CSS','JavaScript'],tone:'#6862d2',
challenge:['Transmitir el ambiente de un hotel ficticio y facilitar la exploración de las habitaciones.','Show the atmosphere of a fictional hotel and make rooms easy to explore.'],
decision:['Ordené la visita en suites, experiencias y galería. Las fotografías dan contexto antes de la consulta.','I organized the visit into suites, experiences and a gallery, letting the photography set the scene before an inquiry.'],
flow:['Portada / suites / galería / contacto','Home / suites / gallery / contact'],
check:['En el celular, cambiá de sección y verificá que la navegación no tape los títulos.','On a phone, change sections and check that the navigation keeps headings visible.']}
]
const textOf=pair=>pair[en]
const stackOf=j=>caseInfo[j].stack.map(x=>en&&x==='Diseño responsive'?'Responsive design':x)
const chips=j=>'<div class="skills">'+stackOf(j).map(x=>'<span>'+x+'</span>').join('')+'</div>'
function sampleNote(j){
 if([3,4,5,6,8,9].includes(j))return tr('Video ilustrativo basado en la interfaz.','Illustrative video based on the interface.')
 if(j===1)return tr('El enlace abre la primera versión de la demo.','The link opens the initial demo.')
 return j===0?tr('Proyecto conceptual de Nexora.','A concept by Nexora.'):''
}
let stopPreview=()=>{}
function attachPreview(key){
 const button=$('#watch')
 let clip,delay
 stopPreview=()=>{
  clearTimeout(delay)
  if(clip){clip.pause();clip.removeAttribute('src');clip.load();clip.remove();clip=null}
 }
 button.onpointerleave=stopPreview
 button.onpointerenter=e=>{
  if(body.classList.contains('in-flight')||e.pointerType!=='mouse'||reduced.matches||navigator.connection?.saveData)return
  delay=setTimeout(()=>{
   if(!button.isConnected||body.classList.contains('in-flight')||modal.open||!button.matches(':hover'))return
   clip=document.createElement('video')
   clip.muted=true;clip.playsInline=true;clip.setAttribute('aria-hidden','true')
   clip.src=key+'.mp4';clip.poster=key+'.webp'
   button.querySelector('.deviceScreen').insertBefore(clip,button.querySelector('.playTag'))
   clip.onended=stopPreview;clip.play().catch(()=>{})
  },400)
 }
}
const engineering = {
 pay:[
  ['Pedido','Order','Cada ítem guarda el precio y el plan elegido al confirmar la venta. Las cuotas se calculan con esos valores, incluso si cambia el catálogo.','Each line stores the price and plan at checkout. Installments use those values even if the catalog changes.'],
  ['PostgreSQL','PostgreSQL','Una función de base de datos cambia el estado del pedido y devuelve el stock en la misma transacción. Si algo falla, se revierten ambos cambios.','A database function changes order status and restores stock in a single transaction. A failure rolls both changes back.'],
  ['Permisos','Permissions','Las políticas por fila en Supabase limitan los pedidos que puede consultar cada revendedor. El panel de administración permite revisar las cobranzas del equipo.','Row-level policies in Supabase restrict which orders each reseller can read. Administrators can review payments across the team.']
 ],
 ball:[
  ['Servidor','Server','Node.js consulta al proveedor y guarda la respuesta en caché durante 20 segundos para reutilizarla entre visitas cercanas.','Node.js fetches scores from the provider and caches the response for 20 seconds to serve nearby requests.'],
  ['Interfaz','Interface','En la aplicación, React consulta el marcador cada 30 segundos. La ficha de ejemplo de este portfolio usa datos fijos.','The React app checks the score every 30 seconds. The sample match in this portfolio uses fixed data.']
 ],
 doom:[
  ['Movimiento','Motion','La posición del scroll determina qué fotograma mostrar. Al invertir el desplazamiento se recorre la misma secuencia hacia atrás.','Scroll position selects a frame. Reversing the scroll retraces the same sequence.'],
  ['Canvas','Canvas','Cada lámina contiene 12 fotogramas en cuatro columnas. Calculo la fila y la columna y dibujo solo el recorte que corresponde.','Each sheet holds 12 frames in four columns. I calculate the row and column and draw just the relevant crop.']
 ],
 rack:[
  ['Estado','State','Guardo dos datos por separado, la posición en el perchero y el lado que se está viendo. Al cambiar de prenda restablezco el frente.','The item index and the visible side are independent. Switching garments resets the side to the front.'],
  ['Recorrido','Navigation','Uso el resto de la división por la cantidad de prendas para poder pasar de la última a la primera y viceversa.','Wrapping the index modulo the number of garments lets visitors move from the last item to the first and back.']
 ]
}
function architecture(key){
 const steps=engineering[key]
 if(!steps)return ''
 return '<details class="source engineering"><summary>'+tr('Cómo funciona por dentro','Under the hood')+'</summary>'+steps.map(s=>'<h4>'+s[en]+'</h4><p>'+s[2+en]+'</p>').join('')+'</details>'
}
function openProject(j){
 stopPreview()
 const [key,name,...t]=items()[j],d=caseInfo[j]
 const video='<video controls muted playsinline preload="metadata" poster="'+key+'.webp" src="'+key+'.mp4" aria-label="'+name+'"></video>'
 const block=(h,s)=>'<h4>'+h+'</h4><p>'+s+'</p>'
 const repo=j>=4?'<a class="repo" href="https://github.com/alefofsilva/'+archive[j-4][0]+'" target="_blank" rel="noopener">GitHub</a>':''
 const demo=j===2||j===3?'<button id="toTest" class="outline">'+tr("Probar en el Lab QA","Try in the QA lab")+'</button>':''
 const code=examples[key]?'<details class="source"><summary>'+tr('Ver código','View code')+' · '+examples[key][0]+'</summary><pre><code></code></pre></details>':''
 modal.style.setProperty('--tint',tones[key]);modal.style.setProperty('--picture','url(scene-'+key+'.webp)')
 $('.inside').innerHTML='<div class="player">'+video+'<small>'+sampleNote(j)+'</small>'+linkTo(j)+'</div><div class="description"><small>'+t[en]+'</small><h3 id="title">'+name+'</h3>'+chips(j)+block(tr('El desafío','Challenge'),textOf(d.challenge))+block(tr('Qué hice','Approach'),textOf(d.decision))+outcome(j)+'<p class="flow">'+textOf(d.flow)+'</p>'+architecture(key)+code+block(tr('Cómo probarlo','What to test'),textOf(d.check))+demo+repo+'</div>'
 if(code)modal.querySelector('code').textContent=examples[key][1]
 if(demo)$('#toTest').onclick=()=>{modal.close();pickLab(j===2?0:2);location.hash='test';$('#test').scrollIntoView({behavior:'instant'});$('#run').focus({preventScroll:true})}
 modal.showModal();modal.scrollTop=0
 if(!reduced.matches)modal.querySelector('video').play().catch(()=>{})
}
function galleryIds(){return order.filter(j=>group==='all'||groups[j]===group)}
function list(){
 stopPreview()
 const data=items(),ids=galleryIds()
 if(!ids.includes(selected))selected=ids[0]
 const j=selected,[key,name,...t]=data[j],portrait=['doom','rack','vip','spidey'].includes(key)
 const stage=$('#feature')
 setScene(key)
 stage.style.setProperty('--tint',caseInfo[j].tone)
 stage.innerHTML='<div class="featureCopy" aria-live="polite"><small>'+t[en]+'</small><h3>'+name+'</h3><p>'+(pitches[key]?.[en]||t[2+en])+'</p>'+chips(j)+'<div class="caseActions"><button class="primary" id="readCase">'+tr('Ver caso','View case')+'</button>'+linkTo(j)+'</div></div><button class="device '+(portrait?'mobile':'')+'" id="watch" aria-label="'+tr('Ver video de ','Watch video for ')+name+'"><span class="deviceScreen"><img src="'+key+'.webp" alt=""><span class="playTag">'+svg("play")+tr("Ver video","Play video")+'</span></span></button>'
 attachPreview(key)
 $('#watch').onclick=$('#readCase').onclick=()=>openProject(j)
 const rail=$('#rail'),identity=group+'-'+en
 const rebuild=rail.dataset.identity!==identity
 if(rebuild){
  rail.dataset.identity=identity
  rail.innerHTML=ids.map(n=>'<button aria-label="'+data[n][1]+'" data-pick="'+n+'" aria-pressed="'+(n===j)+'"><img alt="" src="scene-'+data[n][0]+'-sm.webp"><span>'+data[n][1].replace("Nexora / ","")+'</span></button>').join('')
  rail.onclick=e=>{
   const target=e.target.closest('[data-pick]')
   if(!target||+target.dataset.pick===selected)return
   selected=+target.dataset.pick
   list()
  }
 }
 const prev=rail.querySelector('[aria-pressed=true]'),sel=rail.querySelector('[data-pick="'+selected+'"]')
 if(prev&&prev!==sel)prev.setAttribute('aria-pressed','false')
 sel.setAttribute('aria-pressed','true')
 const left=sel.offsetLeft-(rail.clientWidth-sel.offsetWidth)/2
 rail.scrollTo({left,behavior:reduced.matches||rebuild?'instant':'smooth'})
 all('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===group))
 label('#back',tr("Proyecto anterior","Previous project"));label('#next',tr("Siguiente proyecto","Next project"))
}
function slide(delta){
 const a=galleryIds()
 selected=a[(a.indexOf(selected)+delta+a.length)%a.length]
 list()
}
function initRail(){
 initScenes()
 document.addEventListener('camerachange',e=>{if(e.detail)stopPreview()})
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stopPreview()}).observe($('#feature'))
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview()})
 all('.filters button').forEach(b=>b.onclick=()=>{group=b.dataset.filter;selected=galleryIds()[0];list()})
 $('#back').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1)
 $('#showcase').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(e.key==='ArrowLeft'?-1:1);$('#showcase').focus({preventScroll:true})}}
 let point
 $('#feature').addEventListener('touchstart',e=>point=e.touches[0],{passive:true})
 $('#feature').addEventListener('touchcancel',()=>point=null,{passive:true})
 $('#feature').addEventListener('touchend',e=>{
  if(!point)return
  if(!e.changedTouches.length)return
  const dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY
  if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))slide(dx>0?-1:1)
  point=null
 },{passive:true})
}


const examples={
  "doom": [
    "scroll.js",
    "function frameFrom(idx,opacity){\n  const sheet=sheets.get(Math.floor(idx/12));\n  if(!sheet)return false;\n  const cell=idx%12;\n  filmCtx.globalAlpha=opacity;\n  filmCtx.drawImage(sheet,(cell%4)*636,Math.floor(cell/4)*404,636,404,0,0,636,404);\n  return true;\n}"
  ],
  "rack": [
    "perchero.html",
    "function select(nextIndex) {\n  index = (nextIndex + garments.length) % garments.length;\n  side = 'front';\n  render();\n}"
  ],
  "ball": [
    "partido.html",
    "const show=i=>{\n tabs.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))\n $('output').innerHTML=i?formation():metric(tr('Posesión','Possession'),56,44,'%')+metric(tr('Remates','Shots'),14,9)+metric(tr('Al arco','On target'),6,4)\n }"
  ]
}
