// All three examples operate on ephemeral, local values only.
function restore(order) {
  if (order.canceled) return order
  return {
    stock: order.stock + order.quantity,
    quantity: order.quantity,
    canceled: true
  }
}
function dueDate(start, months) {
  const year = start.getUTCFullYear()
  const month = start.getUTCMonth() + months
  const end = new Date(Date.UTC(year, month + 1, 0))
  const day = Math.min(start.getUTCDate(), end.getUTCDate())
  return new Date(Date.UTC(year, month, day))
}
function displayStat(value) {
  return value ?? '—'
}
let lab=0,phase=0,completed=new Set()
const casesQA=[
 {code:restore,title:['¿Y si cancelás dos veces?','What if you cancel twice?'],id:['Pedido de prueba #1042','Test order #1042'],
 context:['De 10 unidades se reservaron 2. Simulá una cancelación que se envía dos veces por un corte de conexión. El stock debería volver a 10.','Two of ten units are reserved. Simulate a network retry sending a cancellation twice. Inventory should return to ten.'],
 action:['Cancelar dos veces','Cancel twice'],
 feedback:[['Quedan 8 unidades. El pedido sigue confirmado.','Eight units left. The order is confirmed.'],['El primer intento llevó el stock a 10. El segundo sumó otras 2 unidades que nunca se vendieron.','The first request restored 10 units. The second added two that were never sold.'],['El segundo intento ya encuentra el pedido cancelado y no modifica el stock. En producción, el cambio de estado y la devolución deben guardarse en una sola transacción.','The retry sees the canceled order and leaves stock untouched. In production, the status change and inventory update need a single transaction.']]},
 {code:dueDate,title:['¿Qué día vence la cuota?','When is payment due?'],id:['Plan mensual de prueba','Sample monthly plan'],
 context:['Una compra se entrega el 31 de enero de 2027. El primer pago es ese día. En meses más cortos, la cuota vence el último día. En marzo debe volver al 31.','An order is delivered on January 31, 2027. Payment starts that day. In shorter months use the final day, then return to the 31st in March.'],
 action:['Calcular vencimientos','Calculate due dates'],
 feedback:[['Esperamos el 28 de febrero y el 31 de marzo.','Expected dates are February 28 and March 31.'],['El calendario trasladó el 31 de febrero al 3 de marzo. La segunda cuota quedó en el mes equivocado.','Date rollover turned February 31 into March 3. The second payment landed in the wrong month.'],['Limité cada fecha al último día de su mes. Uso la fecha de entrega como referencia para que marzo no herede el 28.','I cap each due date at month-end. Using the original delivery date keeps March from inheriting the 28th.']]},
 {code:displayStat,title:['¿Cero o sin datos?','Zero or missing?'],id:['Partido de ejemplo','Sample match'],
 context:['La API informa 0 remates al arco del local. Para el visitante todavía no envió el dato. ¿Podés distinguirlos en la ficha?','The API reports zero shots on target for the home team. The away value is missing. Can you tell them apart?'],
 action:['Cargar estadísticas','Load stats'],
 feedback:[['La ficha debe mostrar un cero para el local y un guion para el visitante.','Show zero for home and a dash for away.'],['El operador || trata el cero como un valor falso. Desapareció una estadística válida.','The || operator treats zero as falsy. A valid statistic disappeared.'],['Con ?? solo se reemplazan valores nulos o ausentes. El cero se conserva.','With ?? only missing or null values are replaced. Zero stays visible.']]}
]
function pickLab(n){lab=n;phase=0;test()}
function test(){
 const d=casesQA[lab],fixed=phase===2,run=$('#run')
 $('#problem').textContent=textOf(d.title);$('#context').textContent=textOf(d.context)
 $('#sample').textContent=textOf(d.id)
 const previous=phase===1
 body.querySelector('.lab').dataset.state=phase
 if(fixed)completed.add(lab)
 const done=completed.size===casesQA.length
 run.textContent=fixed&&done?tr('Volver a empezar','Start over'):fixed?tr('Siguiente desafío','Next challenge'):textOf(d.action)
 run.hidden=previous;$('#fix').hidden=!previous;$('#fix').textContent=tr('Aplicar corrección y repetir','Apply fix and retest')
 $('#source').textContent=d.code.toString()
 all('[data-lab]').forEach((b,i)=>{b.setAttribute('aria-pressed',lab===i);b.classList.toggle('done',completed.has(i))})
 let stockValue
 const box=$('#reading')
 function display(names,values,wrong){
  return names.map((name,i)=>'<div class="'+(i===wrong?'wrong':'')+'"><small>'+name+'</small><strong>'+values[i]+'</strong></div>').join('')
 }
 if(lab===0){
  const first={stock:8,quantity:2,canceled:false}
  const apply=fixed?restore:o=>({...o,stock:o.stock+o.quantity,canceled:true})
  const a=apply(first),b=apply(a)
  stockValue=phase?b.stock:first.stock
  box.innerHTML=display(tr(['Reserva','Cancelación','Reintento'],['Reserved','Canceled','Retried']),[8,phase?a.stock:'…',phase?b.stock:'…'],previous?2:-1)
 }else if(lab===1){
  const start=new Date(Date.UTC(2027,0,31))
  const values=[0,1,2].map(i=>!phase&&i?'…':(fixed?dueDate(start,i):new Date(Date.UTC(2027,i,31))).toLocaleDateString(en?'en-GB':'es-AR',{day:'2-digit',month:'short',timeZone:'UTC'}))
  box.innerHTML=display(tr(['Entrega','Cuota 2','Cuota 3'],['Delivery','Payment 2','Payment 3']),values,previous?1:-1)
 }else{
  const format=fixed?displayStat:x=>x||'—'
  box.innerHTML=display(tr(['Local','Visitante'],['Home','Away']),phase?[format(0),format(null)]:['…','…'],previous?0:-1)
 }
 traceResult(lab,phase,stockValue)
 $('#result').innerHTML='<b>'+[tr('Estado inicial','Initial state'),tr('Error reproducido','Bug reproduced'),done?tr('3 de 3 pruebas superadas','3 of 3 tests passed'):tr('Prueba superada','Test passed')][phase]+'</b>'+textOf(d.feedback[phase])+(fixed?labSummary(lab):'')
}
function initLab(){
 all('[data-lab]').forEach(b=>b.onclick=()=>pickLab(+b.dataset.lab))
 $('#run').onclick=()=>{if(phase===2){if(completed.size===casesQA.length){completed.clear();pickLab(0)}else pickLab([1,2].map(n=>(lab+n)%3).find(i=>!completed.has(i)));return}phase=1;test();$('#fix').focus({preventScroll:true})}
 $('#fix').onclick=()=>{phase=2;test();$('#run').focus({preventScroll:true})}
 $('#reset').onclick=()=>pickLab(lab)
}

// Run the same three local functions across boundary conditions. These are
// portfolio simulations, never metrics from the production systems.
function verifyExample(i){
 let passed=0,total=0
 function check(ok){total++;if(ok)passed++}
 if(i===0){
  for(let quantity=1;quantity<=10;quantity++){
   const once=restore({stock:10-quantity,quantity,canceled:false})
   const twice=restore(once)
   check(once.stock===10&&twice.stock===10&&twice.canceled)
  }
 }else if(i===1){
  for(let year=2025;year<=2032;year++)for(let month=0;month<12;month++)for(let day=28;day<=31;day++){
   const from=new Date(Date.UTC(year,month,day))
   if(from.getUTCMonth()!==month)continue
   for(let n=1;n<=4;n++){
    const target=dueDate(from,n),m=(month+n)%12,y=year+Math.floor((month+n)/12)
    const end=[31,y%4===0?29:28,31,30,31,30,31,31,30,31,30,31][m]
    check(target.getUTCFullYear()===y&&target.getUTCMonth()===m&&target.getUTCDate()===Math.min(day,end))
   }
  }
 }else{
  for(const [value,expected] of [[0,0],[1,1],[100,100],[null,'—'],[undefined,'—']])check(displayStat(value)===expected)
 }
 return {passed,total}
}
function labSummary(i){
 const {passed,total}=verifyExample(i)
 const detail=[
 ['Simulé dos cancelaciones seguidas para cada reserva de 1 a 10 unidades.','I simulated a repeated cancellation for reservations of 1 to 10 items.'],
 ['Probé fechas del 28 al 31 entre 2025 y 2032, con plazos de uno a cuatro meses. Incluye dos años bisiestos.','I tested days 28 to 31 from 2025 through 2032 over one to four months, including two leap years.'],
 ['Probé 0, 1, 100 y dos valores ausentes, null y undefined.','I checked 0, 1, 100 and two missing values, null and undefined.']
 ][i]
 return '<div class="verification"><strong>'+passed+' / '+total+' '+tr('comprobaciones locales','local checks passed')+'</strong><span>'+textOf(detail)+'</span></div>'
}
