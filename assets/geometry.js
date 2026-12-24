(()=>{
const $=id=>document.getElementById(id), canvas=$('surface'),ctx=canvas.getContext('2d')
const knots=[['Trefoil knot',2,3],['Cinquefoil knot',2,5],['Torus knot (3, 4)',3,4]]
let index=0,angle=.17,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,last=0,frame,drag
const {sin,cos,PI,hypot}=Math
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=w*d;canvas.height=h*d}
 ctx.setTransform(d,0,0,d,w*d/2,h*d/2)
 ctx.clearRect(-w/2,-h/2,w,h)
 const [,p,q]=knots[index],s=Math.min(w/7.7,h/6.85),n=210,m=32
 const line=(a,b)=>{ctx.moveTo(...a);ctx.lineTo(...b)}
 ctx.lineWidth=.6;ctx.strokeStyle='#99ddea35'
 ctx.beginPath()
 for(let r of [2.8,3.25]){ctx.moveTo(r*s,0);ctx.arc(0,0,r*s,0,PI*2)}
 line([-w*.44,0],[w*.44,0]);line([0,-h*.46],[0,h*.46]);ctx.stroke()
 for(let i=0;i<116;i++){
 const x=sin(i*737)*w*.45,y=sin(i*12.21)*h*.44
 ctx.fillStyle=i%9?'#a1ebef60':'#eac183';ctx.fillRect(x,y,i%9?1:2,i%9?1:2)
 }
 const rings=[]
 for(let i=0;i<n;i++){
 const t=i*2*PI/n,u=p*t+angle,v=q*t,r=2.15+.88*cos(v),x=r*cos(u),y=r*sin(u),z=sin(v)
 const dx=-.88*q*sin(v)*cos(u)-p*y,dy=-.88*q*sin(v)*sin(u)+p*x,dz=q*cos(v),l=hypot(dx,dy),L=hypot(l,dz)
 const ring=[]
 for(let j=0;j<m;j++){
 const a=2*PI*j/m,b=.465*cos(a),c=.465*sin(a)
 const X=x-b*dy/l-c*dx*dz/(l*L),Y=y+b*dx/l-c*dy*dz/(l*L),Z=z+c*l/L
 ring.push([s*X,s*(.91*Y-.415*Z),.415*Y+.91*Z])
 }
 rings.push(ring)
 }
 const strips=rings.map((a,i)=>({a,b:rings[(i+1)%n],z:a[0][2],i})).sort((a,b)=>a.z-b.z)
 for(const {a,b,z,i} of strips){
 const light=Math.round(58+z*10)
 ctx.beginPath();for(const point of a)ctx.lineTo(...point);ctx.closePath()
 ctx.fillStyle='rgba(7,32,52,.38)';ctx.fill()
 ctx.strokeStyle='hsla(176,77%,'+light+'%,.87)';ctx.lineWidth=.9;ctx.stroke()
 ctx.beginPath();for(let j=0;j<m;j++)line(a[j],b[j])
 ctx.strokeStyle='hsla(185,85%,'+light+'%,.52)';ctx.lineWidth=.75;ctx.stroke()
 }
 for(let i=0;i<3;i++){
 const a=angle+2*PI*i/3,x=3.25*s*cos(a),y=3.25*s*sin(a)
 ctx.fillStyle='#ffdb98';ctx.shadowColor='#ffbc62';ctx.shadowBlur=10;ctx.beginPath();ctx.arc(x,y,3,0,2*PI);ctx.fill();ctx.shadowBlur=0
 }
}
function tick(now){if(now-last>=40){angle+=Math.min(65,now-last)*.000135;draw();last=now}frame=requestAnimationFrame(tick)}
function sync(){cancelAnimationFrame(frame);$('motion').textContent=playing?'Ⅱ':'▶';$('motion').setAttribute('aria-label',playing?'Pause rotation':'Play rotation');if(playing&&visible)frame=requestAnimationFrame(tick)}
new ResizeObserver(draw).observe(canvas)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas)
$('motion').onclick=()=>{playing=!playing;sync()}
for(const [id,step] of [['next',1],['prev',-1]])$(id).onclick=()=>{index=(index+step+3)%3;$('knot').textContent=knots[index][0];draw()}
canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag!=null){angle+=(e.clientX-drag)/100;drag=e.clientX;draw()}}
canvas.onlostpointercapture=()=>drag=null
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.site-nav.open'))document.querySelector('.nav-toggle').click()})
})()