const c=$('canvas'),ctx=c.getContext('2d'),quiet=matchMedia('(prefers-reduced-motion: reduce)')
let w,h,px=0,py=0,time=0,last=0,active=true
function resize(){
 w=c.clientWidth;h=c.clientHeight
 c.width=2*w;c.height=2*h;ctx.setTransform(2,0,0,2,0,0);draw()
}
const {sin,cos,PI}=Math
function draw(){
 ctx.clearRect(0,0,w,h)
 ctx.save();ctx.translate(w*(innerWidth>850?.58:.48),h*.5);ctx.rotate(-.57+py*.14)
 const size=Math.min(w*.34,h*.45)
 ctx.globalCompositeOperation='lighter'
 for(let j=0;j<132;j++){
 const v=j/132*2*PI
 ctx.beginPath()
 for(let i=0;i<=260;i++){
 const u=i/260*2*PI,a=v+2*u+time,b=.37+.105*cos(3*u+time),r=.72+b*cos(a)+.12*sin(3*u+time),x=r*cos(u),y=r*sin(u),z=b*sin(a)+.27*sin(2*u+time+px)
 ctx.lineTo(size*x*1.1,size*(y*.69+z*.84))
 }
 ctx.lineWidth=.8;ctx.strokeStyle='rgba(49,100,255,'+(.24+.13*sin(v*3+time))+')';ctx.stroke()
 }
 ctx.restore()
}
function tick(t){if(active&&!quiet.matches&&t-last>42){time+=.009;last=t;draw()}requestAnimationFrame(tick)}
new IntersectionObserver(([e])=>active=e.isIntersecting).observe(c)
addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5})
new ResizeObserver(resize).observe(c);resize();requestAnimationFrame(tick)
