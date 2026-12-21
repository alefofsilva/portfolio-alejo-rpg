const $=s=>document.querySelector(s), modal=$('dialog')
const projects=[
['doom','Nexora / Doom','Web cinematográfica','Cinematic website','Diseñé una experiencia móvil que cuenta la historia de un personaje a través de su máscara. La navegación por capítulos permite pasar del retrato al entorno y explorar la armadura.','I designed a mobile experience that tells a character’s story through his mask. Chapter navigation takes visitors from the portrait to the setting and the armor.'],
['rack','Nexora / El perchero','Moda interactiva','Interactive fashion','¿Cómo mostrar ambos lados de una prenda sin abrir otra página? En esta tienda conceptual las prendas giran al pasar el cursor. Al elegir una, se desliza al centro para verla de frente y de espalda.','How can shoppers see both sides of an item without leaving the page? In this concept store, clothes rotate on hover. A selected item slides to the center for front and back views.'],
['pay','Electro SCR','Gestión comercial · En desarrollo','Retail management · In development','El cliente elige cómo financiar cada producto y prepara un pedido por WhatsApp. En el panel, el revendedor registra anticipos y consulta el saldo pendiente. La captura muestra datos de prueba.','Customers choose a payment plan for each product and prepare an order for WhatsApp. The reseller dashboard tracks deposits and outstanding balances. The screenshot uses test data.'],
['ball','De Primera','Fútbol argentino · Proyecto personal','Argentine football · Personal project','Reuní resultados, formaciones y resúmenes en una ficha por partido. La interfaz en React consulta datos en vivo y distingue entre una estadística en cero y un dato que todavía no llegó.','I brought scores, lineups and highlights together on a single match page. The React interface polls live data and distinguishes a zero value from a statistic that has yet to arrive.']]
let en=0
function render(){
document.documentElement.lang=en?'en':'es'
document.title=en?'Alejo Silva — Web design & QA':'Alejo Silva — Diseño web y QA'
$('#lang').innerHTML=en?'ES / <i>EN</i>':'<i>ES</i> / EN'
$('#cv').href='AlejoSilvaCv_'+(en?'EN':'ES')+'.pdf'
document.querySelectorAll('[data-en]').forEach(el=>{el.dataset.es??=el.textContent;el.textContent=en?el.dataset.en:el.dataset.es})
$('.grid').innerHTML=projects.map(([key,name,...t],j)=>`<article><button><span class="art ${key}">${j===3?'DE PRIMERA':'<img alt="" src="'+key+'.webp">'}<b>${j<2?(en?'▶ Watch demo':'▶ Ver demo'):(en?'View case ↗':'Ver caso ↗')}</b></span><h3>${name}</h3><small>0${j+1} / ${t[en]}</small></button></article>`).join('')
document.querySelectorAll('article button').forEach((btn,j)=>btn.onclick=()=>{
const p=projects[j],k=p[0]
$('.inside').innerHTML=(j<2?`<video controls playsinline muted autoplay poster="${k}.webp" src="${k}.mp4"></video>`:j===2?'<img src="pay.webp" alt="Electro SCR">':'')+`<div><small>${p[2+en]}</small><h3 id="title">${p[1]}</h3><p>${p[4+en]}</p></div>`
modal.showModal()})
}
$('dialog button').onclick=()=>modal.close()
modal.onclose=()=>$('.inside').replaceChildren()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#lang').onclick=()=>{en=1-en;render()}
for(const name of ['landing-gimnasio','todo-list-app','acumat-2.0','spiderman-css-animation','invitacion-vip-25','hotel-landing-page'])$('details').insertAdjacentHTML('beforeend','<a href="https://github.com/alefofsilva/'+name+'">'+name+' ↗</a>')
render()
