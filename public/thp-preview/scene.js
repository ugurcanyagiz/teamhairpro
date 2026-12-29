const labels=['SERVICES','STYLISTS','ABOUT'],clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,t)=>a+(b-a)*t
function info(f){
 const k=f<283?0:f<471?1:2
 return {k,p:smooth((f-[89,283,471][k])/36)*smooth(([283,471,680][k]-f)/31)}
}
function stage(g,src,f,u,r=1){
 const {width:w,height:h}=g.canvas,m=w<740*r||w<h*.99,narrow=h<530*r
 const {k,p}=info(f),a=smooth((f-44)/97)
 const dim=Math.min(w,.79*h),size=mix(dim,Math.min(w*.94,h*(narrow?.44:.55)),a)
 const s=Math.max(1,Math.round(mix(size,m?Math.min(w*.18,h*.104):Math.min(.42*w,.48*h),u)))
 const cx=mix(w*.5,w*(m?.745:.253),u),cy=mix(h*mix(.47,narrow?.435:.37,a),h*(m?(narrow?.235:.17):.422),u)
 const x=Math.max(0,Math.round(cx-s/2)),y=Math.max(0,Math.round(cy-s/2))
 g.imageSmoothingEnabled=true;g.drawImage(src,x,y,s,s);g.imageSmoothingEnabled=false
 if(x)g.drawImage(g.canvas,x,y,1,s,0,y,x,s)
 if(w>x+s)g.drawImage(g.canvas,x+s-1,y,1,s,x+s,y,w-x-s,s)
 if(y)g.drawImage(g.canvas,0,y,w,1,0,0,w,y)
 if(h>y+s)g.drawImage(g.canvas,0,y+s-1,w,1,0,y+s,w,h-y-s)
 if(!p)return
 const title=labels[k],font=mix(Math.min(w*.145,h*(narrow?.12:.137)),m?Math.min(w*.091,h*.065):Math.min(w*.075,h*.105),u)
 g.save();g.font=font+'px BoldFace';g.textBaseline='alphabetic'
 let widths=[...title].map(ch=>g.measureText(ch).width-.06*font),total=widths.reduce((a,b)=>a+b)+.06*font
 const arrow=.62*font*(1-u),tw=total+arrow*1.32
 let left=mix((w-tw)/2,m?w*.055:.253*w-tw/2,u),mid=mix(h*(narrow?.728:.694),h*(m?(narrow?.235:.17):.712),u)
 let start=left
 for(let j=0;j<title.length;j++){
 const v=smooth(p*1.48-j*.06)
 g.globalAlpha=v;g.fillStyle=['#391e2a','#391c19','#233223'][k]
 g.fillText(title[j],left,mid+font*(.363+.38*(1-v)))
 left+=widths[j]}
 if(arrow>1){
 let v=smooth((p-.47)/.53);g.globalAlpha=v*(1-u);g.translate(start+tw-arrow*.5,mid+(1-v)*font*.34);g.rotate(-.72*(1-v));g.fillStyle='#ff582b';g.beginPath();g.arc(0,0,arrow/2,0,7);g.fill()
 g.strokeStyle='white';g.lineWidth=arrow*.065;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-.16*arrow,.16*arrow);g.lineTo(.16*arrow,-.16*arrow);g.lineTo(-.16*arrow,-.16*arrow);g.moveTo(.16*arrow,-.16*arrow);g.lineTo(.16*arrow,.16*arrow);g.stroke()}
 g.restore()
 return [start/r,(mid-font*.55)/r,tw/r,font*1.1/r]
}
const $=s=>document.querySelector(s),v=$('video'),c=$('canvas'),g=c.getContext('2d',{alpha:false}),b=$('#next'),hit=$('#hit'),panel=$('#panel'),back=$('#back'),poster=new Image(),rm=matchMedia('(prefers-reduced-motion: reduce)')
const span=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight)
let frame=0,target=0,run=0,last=0,shown=0,amount=0,opened=false,source=poster,r=1
// Native vertical scrolling remains available even before the media is ready.
const stops=[0,170,369,585]
const compact=matchMedia('(max-width: 740px), (any-pointer: coarse)')
let index=0, startFrame=0, elapsed=0
const duration=.66
const sheets=[]
const cell=document.createElement('canvas')
cell.width=cell.height=576
const tile=cell.getContext('2d')
function renderMobile(){
 if(!compact.matches)return
 const scene=frame<=170?0:frame<=369?1:2
 const n=Math.round(30*(frame-stops[scene])/(stops[scene+1]-stops[scene]))
 const row=n===0?scene-1:scene, pos=n===0?29:n-1
 if(row<0){source=poster;shown=0;draw();return}
 const image=sheets[row]
 if(!image?.naturalWidth)return
 tile.drawImage(image,576*(pos%6),576*Math.floor(pos/6),576,576,0,0,576,576)
 source=cell;shown=Math.round(frame);draw()
}
function loadMedia(){
 if(compact.matches){
  if(!sheets.length)for(let i=0;i<3;i++){
   const sheet=new Image()
   sheets.push(sheet)
   sheet.onload=renderMobile
   sheet.onerror=()=>{if(!v.getAttribute('src'))v.src=v.dataset.src}
   sheet.src='/thp-preview/swipe-'+i+'.webp'
  }
  renderMobile()
 }else if(!v.getAttribute('src'))v.src=v.dataset.src
}
function choose(i){
 if(opened || i===index || i<0 || i>=stops.length)return
 index=i
 startFrame=frame
 elapsed=0
 target=stops[i]
 schedule()
}
const stepHeight=()=>Math.max(1,document.querySelector('.snap').offsetHeight)
function modeChanged(){
 if(compact.matches){
  index=stops.reduce((best,t,i)=>Math.abs(t-frame)<Math.abs(stops[best]-frame)?i:best,0)
  target=stops[index]; startFrame=frame;elapsed=0
  scrollTo({top:index*stepHeight(),behavior:'instant'})
 }else{
  scrollTo({top:frame/610*span(),behavior:'instant'})
 }
 loadMedia();sync()
}
compact.addEventListener('change',modeChanged)

function draw(){
 if(source===poster&&!poster.naturalWidth)return
 const box=stage(g,source,shown,smooth(amount),r),{k,p}=info(shown)
 hit.disabled=(compact.matches&&Math.abs(shown-target)>12)||p<.54||opened||amount>0
 hit.setAttribute('aria-label',labels[k]);hit.textContent=labels[k]
 if(box){for(const [i,n] of ['left','top','width','height'].entries())hit.style[n]=box[i]+'px'}
 b.classList.toggle('up',shown>=575);b.setAttribute('aria-label',shown>=575?'Back to top':'Next scene')
}
function resize(){
 r=Math.min(devicePixelRatio||1,2300/Math.max(innerWidth,innerHeight))
 c.width=Math.round(c.clientWidth*r);c.height=Math.round(c.clientHeight*r);draw()
}
function seek(){if(v.readyState>=1&&!v.seeking&&Math.abs(v.currentTime-Math.round(frame)/48)>.009)v.currentTime=Math.round(frame)/48}
function tick(now){
 run=0;let dt=Math.min(.05,(now-last)/1000);last=now
 if(!opened&&!amount&&compact.matches){
 elapsed=Math.min(duration,elapsed+dt)
 frame=rm.matches||elapsed>=duration?target:mix(startFrame,target,smooth(elapsed/duration))
 renderMobile();if(sheets.some(img=>img.complete&&!img.naturalWidth))seek()
 }else if(!opened&&!amount){frame+=(target-frame)*(1-Math.exp(-17*dt));if(Math.abs(target-frame)<.35||rm.matches)frame=target;seek()}
 if(amount!==Number(opened)){amount=rm.matches?Number(opened):clamp(amount+(opened?1:-1)*dt/.46);draw()
 if(!amount){hit.focus({preventScroll:true});sync()}}
 if((!opened&&frame!==target)||amount!==Number(opened))schedule()
}
function schedule(){if(!run){last=performance.now();run=requestAnimationFrame(tick)}}
function sync(){
 if(opened)return
 if(compact.matches){
  const position=Math.min(3,Math.max(0,scrollY/stepHeight()))
  if(Math.abs(position-index)>.49)choose(Math.round(position))
  schedule();return
 }
 let f=clamp(scrollY/span())*610
 target=rm.matches?(f<85?0:f<280?170:f<460?369:585):f
 schedule()
}
function show(on){
 if(opened===on)return
 opened=on
 document.documentElement.classList.toggle('inside',on)
 panel.inert=!on;panel.setAttribute('aria-hidden',String(!on));b.disabled=on
 if(on){
 
 let k=info(shown).k
 Array.from(panel.children).forEach((e,i)=>e.hidden=i!==k)
 panel.scrollTop=0;back.focus({preventScroll:true})
 }else if(!compact.matches&&!v.seeking&&v.readyState>=2){shown=Math.round(v.currentTime*48);source=v}
 schedule()
}
hit.onclick=()=>show(true);back.onclick=()=>show(false)
addEventListener('keydown',e=>{if(e.key==='Escape')show(false)})
b.onclick=()=>{if(compact.matches){const i=(index+1)%stops.length;choose(i);scrollTo({top:i*stepHeight(),behavior:'instant'});return}let f=610*scrollY/span();scrollTo({top:([170,369,585,610].find(x=>x>f+1&&f<575)||0)*span()/610,behavior:rm.matches?'instant':'smooth'})}
poster.onload=draw;poster.src=v.poster
v.onloadeddata=()=>{if(compact.matches&&sheets.every(img=>img.naturalWidth))return;source=v;draw();sync();seek()}
v.onseeked=()=>{if(compact.matches&&sheets.every(img=>img.naturalWidth))return;if(!opened){source=v;shown=Math.round(v.currentTime*48);draw();seek()}}
addEventListener('scroll',sync,{passive:true});addEventListener('resize',()=>{resize();sync()});rm.addEventListener('change',sync)
document.fonts.load?.('60px BoldFace').then(draw);document.fonts.ready.then(draw);resize();loadMedia();sync()
panel.addEventListener?.('toggle',e=>{
 if(!opened||!e.target.open)return
 let summary=e.target.firstElementChild,rect=summary.getBoundingClientRect(),area=panel.getBoundingClientRect()
 if(rect.y<area.y||rect.bottom+105>area.bottom)panel.scrollTo({top:panel.scrollTop+rect.y-area.y,behavior:rm.matches?'instant':'smooth'})
},true)

// Short swipes can fall below a browser's snap threshold. Complete just one
// adjacent step on release, leaving native scroll in charge on cancellation.
let swipeStart
addEventListener('touchstart',e=>{
 swipeStart=null
 if(!compact.matches||opened||amount||e.touches.length!==1)return
 const t=e.touches[0]
 swipeStart={x:t.clientX,y:t.clientY,from:index}
},{passive:true})
addEventListener('touchcancel',()=>{swipeStart=null},{passive:true})
addEventListener('touchend',e=>{
 const a=swipeStart
 swipeStart=null
 if(!a||opened||e.touches.length||!compact.matches||!e.changedTouches.length)return
 const t=e.changedTouches[0],dy=a.y-t.clientY
 if(Math.abs(dy)<32||Math.abs(dy)<1.2*Math.abs(t.clientX-a.x))return
 const i=Math.max(0,Math.min(3,a.from+Math.sign(dy)))
 if(e.cancelable)e.preventDefault()
 scrollTo({top:i*stepHeight(),behavior:'instant'})
 choose(i)
},{passive:false})
