(()=>{
const clock=new Intl.DateTimeFormat('es-AR',{timeZone:'America/Argentina/Buenos_Aires',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const time=()=>$('#time').textContent=clock.format(new Date())
time();setInterval(time,10000)
const canvas=$('#fx'), ctx=canvas.getContext('2d')
canvas.width=1672;canvas.height=941
let wet=false,visible=true,suspended=false,frame=0,prev=0
const rand=(a,b)=>a+Math.random()*(b-a)
const stars=Array.from({length:52},()=>[rand(660,1320),rand(5,187),rand(0,6),rand(.55,1.5)])
const rain=Array.from({length:320},()=>[rand(640,1480),rand(10,775),rand(0.5,1.3)])
const traffic=Array.from({length:10},(_,i)=>[i/10,Math.random()*7])
const clip=new Path2D('M649 63L934 0H1430V145L1335 186L1310 232L1300 297L1270 340L1284 434L1340 473L1245 558L1194 603L1150 540L1102 610L984 644L712 624L650 592Z')
function paint(now){
 if(suspended||document.hidden||!visible){frame=0;return}
 if(reduced.matches){frame=0;ctx.clearRect(0,0,1672,941);return}
 frame=requestAnimationFrame(paint)
 if(now-prev<32)return
 const dt=Math.min(60,now-prev),s=now*.001;prev=now
 ctx.clearRect(0,0,1672,941);ctx.save();ctx.clip(clip)
 if(wet){
  ctx.strokeStyle='rgba(197,206,255,.36)';ctx.lineWidth=1.2;ctx.beginPath()
  for(const p of rain){
   p[0]-=dt*.17*p[2];p[1]+=dt*.95*p[2]
   if(p[1]>710||p[0]<640){p[1]=-5;p[0]=rand(652,1475)}
   ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-p[2]*3,p[1]+p[2]*18)
  }ctx.stroke()
 }else{
  ctx.fillStyle='#fffde0'
  for(const [x,y,o,r] of stars){ctx.globalAlpha=.45+.43*Math.sin(s*1.6+o);ctx.fillRect(x,y,r,r)}
 }
 ctx.globalAlpha=.8
 for(const [o,drift] of traffic){
  const a=((s*.13+o)%1)**1.75
  ctx.fillStyle='#fff3b8';ctx.beginPath();ctx.arc(1059-124*a+drift,524+94*a,1+a*1.85,0,7);ctx.fill()
  ctx.fillStyle='#fe6854';ctx.fillRect(1084-88*(1-a)+drift,527+97*(1-a),3,2.2)
 }
 ctx.restore()
 ctx.fillStyle='#ffdeb3'
 for(let i=0;i<22;i++){
  const k=(i*.093+s*.19)%1
  ctx.globalAlpha=.20*Math.sin(Math.PI*k)
  ctx.beginPath();ctx.arc(1114+Math.sin(k*7+s*.9)*11+Math.cos(i*4)*3,626-75*k,3+k*4,0,7);ctx.fill()
 }
 ctx.globalAlpha=1
}
const start=()=>{if(!frame)frame=requestAnimationFrame(paint)}
document.addEventListener('camerachange',e=>{suspended=e.detail;if(!suspended&&visible)start()})
new IntersectionObserver(e=>{visible=e[0].isIntersecting;start()}).observe($('#home'))
reduced.addEventListener('change',start)
let audio,master,filter,osc,enabled=false
function mix(){
 if(!audio)return
 master.gain.setTargetAtTime(enabled&&!document.hidden&&!modal.open?(wet?.13:.085):0,audio.currentTime,.15)
 filter.frequency.setTargetAtTime(wet?2400:460,audio.currentTime,.5)
 osc.gain.setTargetAtTime(wet?.12:.3,audio.currentTime,.6)
}
function build(){
 audio=new AudioContext();master=audio.createGain();master.gain.value=0;master.connect(audio.destination)
 const buf=audio.createBuffer(2,audio.sampleRate*6,audio.sampleRate)
 for(let i=0;i<2;i++){const v=buf.getChannelData(i);for(let j=0;j<v.length;j++)v[j]=Math.random()*2-1}
 const source=audio.createBufferSource();source.buffer=buf;source.loop=true;filter=audio.createBiquadFilter();filter.type='lowpass'
 source.connect(filter).connect(master);source.start()
 osc=audio.createGain();osc.connect(master)
 for(const [i,hz] of [110,164.81,220,277.18,329.63,493.88].entries()){
  const tone=audio.createOscillator(),amp=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain()
  tone.frequency.value=hz;depth.gain.value=.14;lfo.frequency.value=.035+i*.017;amp.gain.value=.15
  lfo.connect(depth).connect(amp.gain);tone.connect(amp).connect(osc);tone.start();lfo.start()
 }
}
$('#weather').onclick=()=>{wet=!wet;body.classList.toggle('wet',wet);$('#weather').setAttribute('aria-pressed',wet);mix();start()}
$('#sound').onclick=async()=>{
 try{if(!audio)build();if(audio.state==='suspended')await audio.resume();enabled=!enabled;mix()
 $('#sound i').innerHTML=svg(enabled?'volume':'mute');$('#sound').setAttribute('aria-pressed',enabled)}
 catch{$('#sound').hidden=true}
}
document.addEventListener('visibilitychange',()=>{mix();start()})
modal.addEventListener('close',mix)
new MutationObserver(()=>{if(audio&&modal.open)master.gain.setTargetAtTime(0,audio.currentTime,.1)}).observe(modal,{attributes:true,attributeFilter:['open']})
})()
