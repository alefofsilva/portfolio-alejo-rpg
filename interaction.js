initRail()
initLab()
// A constrained command palette. No shell access or arbitrary evaluation.
;(()=>{
 const terminal=$('#terminal'),log=$('#transcript'),input=$('#command'),history=[]
 let cursor=0
 const banner=()=>tr('Escribí ayuda o elegí un comando. Usá Tab para completar.','Type help or pick a command. Press Tab to complete.')
 const aliases={ayuda:'help',proyectos:'projects',abrir:'open',lluvia:'rain',sonido:'sound',inicio:'home',contacto:'contact',limpiar:'clear',salir:'exit',buscar:'search',perfil:'about',tema:'theme'}
 const commands=['help','projects','open','search','about','qa','rain','sound','theme','cv','contact','home','clear','exit']
 const localized=()=>commands.map(c=>en?c:Object.keys(aliases).find(k=>aliases[k]===c)||c)
 function print(v,cls=''){
  const p=document.createElement('div');p.className=cls;p.textContent=v;log.append(p)
  while(log.childElementCount>45)log.firstElementChild.remove()
  log.scrollTop=log.scrollHeight
 }
 function button(text,handler,parent=log){
  const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=handler;parent.append(b);log.scrollTop=log.scrollHeight
 }
 function jump(id){
  terminal.close();location.hash=id==='home'?'journey':id
  document.getElementById(id==='home'?'journey':id).scrollIntoView({behavior:'instant'})
 }
 function command(line){
  input.value='';line=line.trim();if(!line)return
  history.push(line);cursor=history.length;print('$ '+line,'entry')
  const [raw,...rest]=clean(line).split(/\s+/),key=Object.hasOwn(aliases,raw)?aliases[raw]:raw,arg=rest.join(' ')
  const matching=order.filter(j=>clean(items()[j].slice(0,2).join(' ')+' '+tags[j]+' '+caseInfo[j].stack.join(' ')).includes(arg))
  const go=j=>{terminal.close();openProject(j)}
  switch(key){
   case 'help':print(localized().join(' · '));print(tr('Ejemplos: abrir electro, proyectos react, qa 2.','Examples: open electro, projects react, qa 2.'));break
   case 'projects':case 'open':
    if(key==='open'&&arg&&matching.length===1){go(matching[0]);return}
    if(!matching.length)print(tr('Sin resultados. Probá con proyectos.','No results. Try projects.'))
    else matching.forEach(j=>button(items()[j][1],()=>go(j)))
    break
   case 'qa':
    if(arg&&!['1','2','3'].includes(arg)){print(tr('Elegí qa 1, qa 2 o qa 3.','Choose qa 1, qa 2 or qa 3.'));break}
    pickLab(arg?+arg-1:0);jump('test');return
   case 'contact':case 'about':case 'home':jump(key);return
   case 'rain':case 'sound':case 'theme':{
    const target=$(key==='rain'?'#weather':'#'+key)
    target.click();terminal.close();$('#journey').scrollIntoView({behavior:'instant'});return
   }
   case 'cv':$('#cv').click();print(tr('CV en español.','English CV.'));break
   case 'clear':log.replaceChildren();break
   case 'exit':terminal.close();return
   case 'search':terminal.close();find();return
   default:print(tr('Comando desconocido. Escribí ayuda.','Unknown command. Type help.'))
  }
  input.focus({preventScroll:true})
 }
 function show(){
  if(terminal.open){terminal.close();return}
  if($('dialog[open]'))return
  log.replaceChildren();print(banner())
  input.placeholder=tr('abrir electro','open electro');input.value=''
  $('#shortcuts').replaceChildren()
  for(const item of tr(['ayuda','proyectos','qa 2','lluvia','cv'],['help','projects','qa 2','rain','cv']))button(item,()=>command(item),$('#shortcuts'))
  cursor=history.length;terminal.showModal();input.focus()
 }
 $('#laptop').onclick=$('.termButton').onclick=show
 $('#cli').onsubmit=e=>{e.preventDefault();command(input.value)}
 input.onkeydown=e=>{
  if(['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=history[cursor]||''
  }
  if(e.key==='Tab'&&!e.shiftKey&&input.value){
   const hit=localized().filter(x=>x.startsWith(clean(input.value)))
   if(hit.length===1&&hit[0]!==input.value){e.preventDefault();input.value=hit[0]}
  }
 }
 addEventListener('keydown',e=>{if(e.ctrlKey&&e.code==='Backquote'){e.preventDefault();show()}})
})()
// Camera, virtual laptop screen and surrounding room move at separate depths.
;(()=>{
 const journey=$('#journey'),home=$('#home'),room=$('#room'),work=$('#work'),portal=$('#portal')
 const rule=matchMedia('(min-width:921px) and (min-height:680px) and (prefers-reduced-motion:no-preference), (max-width:760px) and (min-height:620px) and (orientation:portrait) and (prefers-reduced-motion:no-preference)')
 const pocket=matchMedia('(max-width:760px)')
 const gauge=document.createElement('div')
 gauge.style.cssText='position:absolute;height:100svh;width:1px;visibility:hidden;pointer-events:none;top:0'
 home.append(gauge)
 const clamp=x=>Math.max(0,Math.min(1,x))
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
 let size,raf=0,last=-1,inMotion=false
 const hero=[$('.intro'),$('.stagebar'),$('#laptop')]
 function measure(){
  const active=rule.matches
  body.classList.toggle('journey',active)
  last=-1
  const w=journey.clientWidth,h=gauge.offsetHeight,compact=pocket.matches&&active
  const start=compact?Math.max(0,home.offsetHeight-h):0
  const duration=compact?Math.max(1,Math.round(h*.86)):journey.offsetHeight-h
  home.style.setProperty('--pinTop',-start+'px')
  journey.style.height=compact?(start+duration+h)+'px':''
  const rw=room.offsetWidth,rh=room.offsetHeight
  size={w,h,dist:journey.offsetHeight-h,start,compact,active,x:room.offsetLeft+rw*.493,y:room.offsetTop+rh*.754-start,sw:rw*.104,sh:rh*.136}
  room.style.transformOrigin='49.3% 75.4%'
  paint()
 }
 function paint(){
  raf=0
  const {w,h,dist,start,compact,active,x,y,sw,sh}=size
  const t=!active?0:dist-scrollY<=1?1:clamp((scrollY-start)/(dist-start))
  if(t===last)return
  last=t
  const middle=t>0&&t<1
  if(inMotion!==middle){
   inMotion=middle
   body.classList.toggle('in-flight',middle)
   document.dispatchEvent(new CustomEvent('camerachange',{detail:middle}))
  }
  const alpha=1-smooth(t/.26)
  if(compact)home.querySelector('.panorama').style.setProperty('--fade',alpha)
  hero.forEach(el=>{el.style.opacity=alpha;el.style.visibility=alpha?'':'hidden'})
  hero[0].style.transform=middle&&alpha?'translate3d(0,'+(-54*t/.26)+'px,0)':''
  portal.style.visibility=active&&t<.09?'hidden':''
  work.style.pointerEvents=active&&t<.93?'none':''
  const a=smooth((t-.11)/.84),focus=smooth(t/.75)
  const cx=x+(w*.5-x)*focus,cy=y+(h*.5-y)*focus
  const zoom=1+(compact?2.05:2.85)*smooth(t/.88),cover=smooth((t-.15)/.81)
  const W=sw*zoom*(1-cover)+w*cover,H=sh*zoom*(1-cover)+h*cover
  if(middle){
   room.style.transform='translate3d('+(cx-x)+'px,'+(cy-y)+'px,0) scale('+zoom+')'
   room.style.opacity=1-smooth((t-.37)/.55)*.94
   // Perspective follows the notebook lid until the screen fills the viewport.
   const slant=(compact?.095:.24)*(1-a)*H/h
   const offsetX=cx-W/2-slant*h*.5
   const offsetY=cy-H/2-(dist-scrollY)
   portal.style.transform='translate3d('+offsetX+'px,'+(offsetY+.021*(1-a)*W)+'px,0) matrix('+[W/w,-.042*(1-a)*W/w,slant,H/h,0,0].join(',')+')'
   portal.style.opacity=smooth((t-.09)/.18)

  }else{
   room.style.transform='';portal.style.transform='';portal.style.opacity=''
   room.style.opacity=''
  }
 }
 function schedule(){if(size.active&&!raf)raf=requestAnimationFrame(paint)}
 new ResizeObserver(()=>{if(pocket.matches)measure()}).observe(home)
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',measure);rule.addEventListener('change',measure)
 $('#journey').addEventListener('focusin',()=>{if(rule.matches&&scrollY>size.dist*.25)scrollTo({top:0,behavior:'instant'})})
 all('a[href="#home"]').forEach(a=>a.href='#journey')
 // Keyboard navigation reaches the gallery even when its projected contents are hidden.
 $('#work').tabIndex=-1
 document.addEventListener('keydown',e=>{
  if(e.key==='Tab'&&!e.shiftKey&&!$('dialog[open]')&&rule.matches&&last<.93&&
   (document.activeElement===$('#sound')||(last>=.26&&document.activeElement.closest('header')))){
   if(document.activeElement.closest('header')&&document.activeElement!==$('.contact'))return
   e.preventDefault();work.scrollIntoView({behavior:'instant'});paint();$('#find').focus({preventScroll:true})
  }
 })
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');observer.unobserve(e.target)}}),{threshold:.08})
 all('.timeline article,.bio figure,.labIntro,.lab,footer .wrap').forEach(el=>{el.classList.add('reveal');observer.observe(el)})
 measure()
})()

