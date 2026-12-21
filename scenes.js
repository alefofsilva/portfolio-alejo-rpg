const tones={pay:'#85c9ff',ball:'#75edbc',doom:'#67f3bf',rack:'#d0f471',hotel:'#ffcea2',acu:'#ffbd77',gym:'#ff9984',spidey:'#ffa59b',vip:'#ff99e8',todo:'#88e4db'}
const pitches={
 pay:['Cada producto puede tener un plan de cuotas distinto. Diseñé el pedido y el panel de cobros para que el revendedor vea cuánto se pagó y qué falta cobrar.','Each item can have its own payment plan. I built the order and payments dashboard so resellers can see what’s paid and what’s outstanding.'],
 ball:['Un partido, todas sus estadísticas. Armé una ficha para consultar el marcador, los remates y la formación sin perder de vista el resultado. Probala con datos de ejemplo.','One match, all its stats. I built a match view that keeps the score visible while you check shots and lineups. Try it with sample data.'],
 doom:['Una máscara se arma en siete piezas a medida que bajás por la página. Cada movimiento responde al scroll, incluso cuando volvés atrás.','Seven pieces form a mask as you scroll. The sequence follows your movement in both directions.'],
 rack:['Un perchero para explorar una colección sin abrir fichas individuales. Elegí una prenda y girala para ver el estampado de la espalda.','An interactive rack for browsing a collection in one view. Pick an item and turn it around to see the print on the back.']
}
const effects=[
 ['El visitante controla el ritmo de la secuencia. Puede detener el armado en cualquier punto y volver al retrato.','Visitors control the pace. They can pause the assembly anywhere and scroll back to the portrait.'],
 ['Podés comparar el frente y la espalda en el mismo lugar. La prenda siguiente aparece siempre de frente.','You can compare both sides in place. Each new garment starts facing forward.'],
 ['El revendedor ve el total, lo abonado y el saldo después de cada pago. Si una operación se cancela, el sistema debe devolver el stock una sola vez.','The reseller sees the total, amount paid and remaining balance after each payment. A cancellation must restore inventory only once.'],
 ['El marcador permanece visible al cambiar de pestaña. En el laboratorio podés probar por qué un cero en remates y un dato pendiente se muestran distinto.','The score stays visible across tabs. The lab shows why zero shots and missing stats need different displays.'],
 ['Desde la página de servicios, el visitante puede abrir una conversación con el gimnasio.','Visitors can start a chat with the gym from the services page.'],
 ['La lista conserva el estado de cada tarea al recargar la página en el mismo navegador.','The list keeps each task’s status when you reload in the same browser.'],
 ['El cliente puede revisar varias máquinas juntas y corregir su selección antes de consultar.','Customers can review several machines together and change their selection before getting in touch.'],
 ['El navegador reproduce el movimiento de la figura con estilos CSS.','The browser plays the figure’s motion using CSS.'],
 ['La persona invitada puede consultar los datos y abrir la confirmación desde el mismo pase.','Guests can check the event details and RSVP from the same pass.'],
 ['El visitante puede recorrer las habitaciones y pasar a la consulta desde una sola página.','Visitors can explore rooms and start an inquiry from the same page.']
]
function outcome(j){
 return '<div class="outcome"><h4>'+tr('Resultado','Outcome')+'</h4><p>'+textOf(effects[j])+'</p></div>'
}
function setScene(key){
 const container=$('#scenery'),portal=$('#portal')
 if(portal.dataset.scene===key)return
 const previous=portal.dataset.scene
 portal.dataset.scene=key
 portal.style.setProperty('--tone',tones[key])
 portal.style.setProperty('--shift',Object.keys(tones).indexOf(key)<Object.keys(tones).indexOf(previous)?'-1':'1')
 const layer=new Image()
 layer.dataset.art=key
 layer.alt='';layer.decoding='async'
 const showLayer=()=>{
  if(portal.dataset.scene!==key)return
  const old=container.lastElementChild
  if(old)container.replaceChildren(old)
  container.append(layer)
  if(old){
   const release=()=>{if(old!==container.lastElementChild)old.remove()}
   if(reduced.matches)release()
   else layer.addEventListener('animationend',release,{once:true})
  }
 }
 layer.src='scene-'+key+'.webp'
 layer.decode().then(showLayer).catch(()=>{if(layer.complete&&layer.naturalWidth)showLayer()})
}
function traceResult(lab,phase,units){
 const strip=$('#trace')
 strip.dataset.kind=['stock','dates','stats'][lab]
 strip.dataset.phase=phase
 if(lab===0){
  strip.innerHTML=Array.from({length:12},(_,i)=>'<span class="'+(i<units?'filled ':'')+(i>=10?'extra':'')+'" style="--i:'+i+'"></span>').join('')
 }else{
  strip.innerHTML=(lab===1?[0,1,2]:[0,1]).map((n)=>'<span class="'+(phase===1&&n===lab%2?'invalid':'')+(phase===0&&(lab===2||n>0)?' muted':'')+'" style="--i:'+n+'"></span>').join('')
 }
}
function initScenes(){
 const tabs=all('.disciplines [role=tab]')
 const activate=tab=>{
  for(const item of tabs){
   const active=item===tab
   item.tabIndex=active?0:-1
   item.setAttribute('aria-selected',active)
   document.getElementById(item.getAttribute('aria-controls')).inert=!active
  }
 }
 tabs.forEach((tab,index)=>{
  tab.onclick=()=>activate(tab)
  tab.onkeydown=e=>{
   const next={ArrowRight:(index+1)%tabs.length,ArrowLeft:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key]
   if(typeof next!=='number')return
   e.preventDefault()
   activate(tabs[next]);tabs[next].focus({preventScroll:true})
  }
 })
 all('[data-case]').forEach(el=>el.onclick=()=>openProject(+el.dataset.case))
 $('#serviceQA').onclick=()=>pickLab(0)
 // Small, bounded layer offset, restricted to precise pointers.
 const display=$('#feature')
 const hover=matchMedia('(hover:hover) and (pointer:fine)')
 let queued=0,px=0,py=0
 const draw=()=>{
  queued=0
  $('#scenery').style.transform='translate3d('+(-px).toFixed(1)+'px,'+(-py).toFixed(1)+'px,0)'
 }
 display.addEventListener('pointermove',e=>{
  if(!hover.matches||reduced.matches||body.classList.contains('in-flight')||innerWidth<761)return
  px=(e.clientX/innerWidth-.5)*18;py=(e.clientY/innerHeight-.5)*14
  if(!queued)queued=requestAnimationFrame(draw)
 })
 display.addEventListener('pointerleave',()=>{px=py=0;draw()})
 // Render light rain only on the exposed glass of the closing illustration.
 const canvas=$('#nightRain'),ctx=canvas.getContext('2d')
 const glass=new Path2D('M649 63L934 0H1430V145L1335 186L1310 232L1300 297L1270 340L1284 434L1340 473L1245 558L1194 603L1150 540L1102 610L984 644L712 624L650 592Z')
 ctx.scale(canvas.width/1672,canvas.height/941)
 const drops=Array.from({length:156},()=>[Math.random()*800,Math.random()*740,.5+Math.random()*.7])
 let visible=false,token=0,then=0
 function rain(now){
  token=0
  if(!visible||document.hidden||reduced.matches)return
  token=requestAnimationFrame(rain)
  if(now-then<36)return
  then=now
  ctx.clearRect(0,0,1672,941)
  ctx.save();ctx.clip(glass)
  ctx.strokeStyle='rgba(195,217,255,.42)';ctx.lineWidth=1.35;ctx.beginPath()
  for(const [x0,y0,k] of drops){
   const y=(y0+now*.89*k)%740-28,x=654+x0-y*.165
   ctx.moveTo(x,y);ctx.lineTo(x-3*k,y+18*k)
  }
  ctx.stroke()
  for(let i=0;i<10;i++){
   const p=((i*.1+now*.00011)%1)**1.85
   ctx.fillStyle='#ffecb5';ctx.beginPath();ctx.arc(1060-124*p,525+94*p,1.4+p*2,0,7);ctx.fill()
  }
  ctx.restore()
 }
 function start(){if(!token)token=requestAnimationFrame(rain)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(canvas)
 reduced.addEventListener('change',start)
 document.addEventListener('visibilitychange',start)
}
