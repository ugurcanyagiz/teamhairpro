const labels=['SERVICES','STYLISTS','ABOUT'],clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,t)=>a+(b-a)*t
function info(f){
 const k=f<283?0:f<471?1:2
 return {k,p:smooth((f-[89,283,471][k])/36)*smooth(([283,471,680][k]-f)/31)}
}
// Sample the four corners from the current frame. Feather only its outer margin.
const tint=document.createElement('canvas'),layer=document.createElement('canvas')
tint.width=tint.height=2
const tone=tint.getContext('2d',{willReadFrequently:true}),art=layer.getContext('2d')
// Settled chapters use the original 3D renders with alpha. During panel
// motion only the foreground moves. The full-page tint stays in place.
const cutouts=document.createElement('img')
const theme=document.querySelector('meta[name="theme-color"]')
let previousEdge=''
function syncEdge(){
 const p=tone.getImageData(0,1,2,1).data
 const edge='#'+[0,1,2].map(i=>Math.round((p[i]+p[i+4])/2).toString(16).padStart(2,'0')).join('')
 if(edge===previousEdge)return
 previousEdge=edge
 document.documentElement.style.setProperty('--edge',edge)
 theme.content=edge
}
function composite(g,src,x,y,s,w,h,cutoutIndex=-1){
 const width=src.videoWidth||src.naturalWidth||src.width
 if(!width)return
 for(let i=0;i<4;i++){
  const col=i%2,row=i>>1
  tone.drawImage(src,col*(width-8),row*(width-8),8,8,col,row,1,1)
 }
 g.imageSmoothingEnabled=true
 syncEdge()
 g.drawImage(tint,-w/2,-h/2,2*w,2*h)
 if(cutoutIndex>=0 && cutouts.naturalWidth){
  const side=cutouts.naturalHeight
  g.drawImage(cutouts,cutoutIndex*side,0,side,side,x,y,s,s)
  return
 }
 const n=Math.min(width,1080)
 if(layer.width!==n)layer.width=layer.height=n
 art.globalCompositeOperation='source-over'
 art.drawImage(src,0,0,n,n)
 art.globalCompositeOperation='destination-in'
 for(const gradient of [art.createLinearGradient(0,0,n,0),art.createLinearGradient(0,0,0,n)]){
  gradient.addColorStop(0,'transparent')
  gradient.addColorStop(.085,'black')
  gradient.addColorStop(.915,'black')
  gradient.addColorStop(1,'transparent')
  art.fillStyle=gradient
  art.fillRect(0,0,n,n)
 }
 g.drawImage(layer,x,y,s,s)
}
function stage(g,src,f,u,r=1){
 const {width:w,height:h}=g.canvas,m=w<=739*r||w<=h*.99,narrow=h<530*r
 const {k,p}=info(f),a=smooth((f-44)/97)
 const dim=Math.min(w,.79*h),size=mix(dim,Math.min(w*.94,h*(narrow?.44:.55)),a)
 const s=Math.max(1,Math.round(mix(size,m?Math.min(w*.18,h*.104):Math.min(.42*w,.48*h),u)))
 const cx=mix(w*.5,w*(m?.745:.253),u),cy=mix(h*mix(.47,narrow?.435:.37,a),h*(m?(narrow?.235:Math.max(.17,96*r/h)):.422),u)
 const x=Math.max(0,Math.round(cx-s/2)),y=Math.max(0,Math.round(cy-s/2))
 composite(g,src,x,y,s,w,h,compact.matches && f===stops[k+1]?k:-1)
 if(!p)return
 const title=labels[k],font=mix(Math.min(w*.145,h*(narrow?.12:.137)),m?Math.min(w*.091,h*.065):Math.min(w*.075,h*.105),u)
 g.save();g.font=font+'px BoldFace';g.textBaseline='alphabetic'
 let widths=[...title].map(ch=>g.measureText(ch).width-.06*font),total=widths.reduce((a,b)=>a+b)+.06*font
 const arrow=.62*font*(1-u),tw=total+arrow*1.32
 let left=mix((w-tw)/2,m?w*.055:.253*w-tw/2,u),mid=mix(h*(narrow?.728:.694),h*(m?(narrow?.235:Math.max(.17,96*r/h)):.712),u)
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
const gallery=$("#gallery"),sheet=$("#gallerySheet")
let frame=0,target=0,run=0,last=0,shown=0,amount=0,opened=false,source=poster,r=1
const stops=[0,170,369,585]
const compact=matchMedia('(max-width: 740px), (any-pointer: coarse)')
let index=0, startFrame=0, elapsed=0
const duration=.54
const glide=t=>smooth(t+.22*t*(1-t))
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
 source=cell
 // Use the same rendering throughout the last animation sample, including
 // the first sample of the reverse transition.
 shown=n===30?stops[scene+1]:n===0?stops[scene]:Math.round(frame)
 draw()
}
function loadMedia(){
 if(compact.matches){
  if(!cutouts.src){
   cutouts.onload=draw
   cutouts.src='/thp-preview/tools-alpha.webp'
  }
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
function busy(){return sheet.open||opened || amount>0 || frame!==target || Math.abs(shown-target)>5}
function choose(i){
 if(busy() || i===index || i<0 || i>=stops.length)return
 index=i
 if(i!==0){gallery.classList.add('gone');gallery.disabled=true}
 startFrame=frame
 elapsed=0
 target=stops[i]
 hit.disabled=true
 schedule()
}
compact.addEventListener('change',()=>{loadMedia();sync()})

function draw(){
 if(source===poster&&!poster.naturalWidth)return
 if(index===0&&shown<25&&gallery.disabled){gallery.disabled=false;gallery.classList.remove('gone')}
 const box=stage(g,source,shown,smooth(amount),r),{k,p}=info(shown)
 hit.disabled=busy()||p<.54||opened||amount>0
 hit.setAttribute('aria-label',labels[k]);hit.textContent=labels[k]
 if(box){for(const [i,n] of ['left','top','width','height'].entries())hit.style[n]=box[i]+'px'}
 b.classList.toggle('up',shown>=575);b.setAttribute('aria-label',shown>=575?'Back to top':'Next scene')
}
function resize(){
 r=Math.min(devicePixelRatio||1,2300/Math.max(innerWidth,innerHeight))
 const w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r)
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 draw()
}
function seek(){if(v.readyState>=1&&!v.seeking&&Math.abs(v.currentTime-Math.round(frame)/48)>.009)v.currentTime=Math.round(frame)/48}
function tick(now){
 run=0;let dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now
 if(!opened&&!amount){
 elapsed=Math.min(duration,elapsed+dt)
 frame=rm.matches||elapsed>=duration?target:mix(startFrame,target,glide(elapsed/duration))
 if(compact.matches)renderMobile()
 if(!compact.matches||sheets.some(img=>img.complete&&!img.naturalWidth)){seek();if(frame===target&&!v.seeking)draw()}
 }
 if(amount!==Number(opened)){amount=rm.matches?Number(opened):clamp(amount+(opened?1:-1)*dt/.46);draw()
 if(!amount){hit.focus({preventScroll:true});sync()}}
 if((!opened&&frame!==target)||amount!==Number(opened))run=requestAnimationFrame(tick)
}
function schedule(){if(!run){last=performance.now();run=requestAnimationFrame(tick)}}
function sync(){if(!opened)schedule()}
function show(on){
 if(opened===on)return
 opened=on
 document.documentElement.classList.toggle('inside',on)
 panel.inert=!on;panel.setAttribute('aria-hidden',String(!on));b.disabled=on
 if(on){
 contact=null
 let k=info(shown).k
 Array.from(panel.children).forEach((e,i)=>e.hidden=i!==k)
 panel.scrollTop=0;back.focus({preventScroll:true})
 }else if(!compact.matches&&!v.seeking&&v.readyState>=2){shown=Math.round(v.currentTime*48);source=v}
 schedule()
}
hit.onclick=()=>show(true);back.onclick=()=>show(false)
addEventListener('keydown',e=>{if(e.key==='Escape')show(false)})
b.onclick=()=>choose((index+1)%stops.length)
poster.onload=draw;poster.src=v.poster
v.onloadeddata=()=>{if(compact.matches&&sheets.every(img=>img.naturalWidth))return;source=v;draw();sync();seek()}
v.onseeked=()=>{if(compact.matches&&sheets.every(img=>img.naturalWidth))return;if(!opened){source=v;shown=Math.round(v.currentTime*48);draw();seek()}}
window.visualViewport?.addEventListener('resize',resize);addEventListener('resize',()=>{resize();sync()});rm.addEventListener('change',sync)
document.fonts.load?.('60px BoldFace').then(draw);document.fonts.ready.then(draw);resize();loadMedia();sync()
panel.addEventListener?.('toggle',e=>{
 if(!opened||!e.target.open)return
 let summary=e.target.firstElementChild,rect=summary.getBoundingClientRect(),area=panel.getBoundingClientRect()
 if(e.target.parentElement.classList.contains("catalog")||rect.y<area.y||rect.bottom+105>area.bottom)panel.scrollTo({top:panel.scrollTop+rect.y-area.y,behavior:rm.matches?'instant':'smooth'})
},true)

// The page never scrolls. A contact owns one transition until lift or cancel.
let contact=null, suppressClickUntil=0
addEventListener('touchstart',e=>{
 contact=null
 if(sheet.open || opened || amount || e.touches.length!==1 || (window.visualViewport?.scale||1)>1.05)return
 const t=e.touches[0]
 contact={id:t.identifier,x:t.clientX,y:t.clientY,used:false,blocked:busy()}
},{passive:true,capture:true})
function swipe(e,t){
 if(!contact||opened||!t||t.identifier!==contact.id)return
 const dy=contact.y-t.clientY, dx=contact.x-t.clientX
 if(!contact.used && (Math.abs(dy)<21||Math.abs(dy)<1.15*Math.abs(dx)))return
 if(e.cancelable)e.preventDefault()
 suppressClickUntil=performance.now()+320
 if(contact.used)return
 contact.used=true
 if(!contact.blocked)choose(index+Math.sign(dy))
}
addEventListener('touchmove',e=>{
 if(e.touches.length!==1){contact=null;return}
 swipe(e,e.touches[0])
},{passive:false,capture:true})
addEventListener('touchend',e=>{
 if(!e.touches.length)swipe(e,e.changedTouches[0])
 contact=null
},{passive:false,capture:true})
addEventListener('touchcancel',()=>{contact=null},{passive:true,capture:true})
addEventListener('click',e=>{
 if(e.detail && performance.now()<suppressClickUntil){
  e.preventDefault();e.stopImmediatePropagation()
 }
},true)

// Keep momentum events in the same wheel burst until input has gone quiet.
let wheelLast=-Infinity,wheelSum=0,wheelUsed=false
addEventListener('wheel',e=>{
 if(sheet.open||opened||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return
 if(e.cancelable)e.preventDefault()
 const now=performance.now()
 if(now-wheelLast>260){wheelSum=0;wheelUsed=busy()}
 wheelLast=now
 if(wheelUsed||contact)return
 wheelSum+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
 if(Math.abs(wheelSum)>=16){wheelUsed=true;choose(index+Math.sign(wheelSum))}
},{passive:false})
addEventListener('keydown',e=>{
 if(sheet.open||opened||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 const step={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key]
 if(step){e.preventDefault();choose(index+step)}
})

// Support links from the site's existing navigation and saved bookmarks.
function followSection(){
 const hash=location.hash.toLowerCase()
 if(hash==='#hero-booking'){
  location.replace(document.getElementById('reserve').href)
  return
 }
 const dest={'#services':1,'#stylists':2,'#about':3,'#call':3}[hash]
 if(!dest)return
 let attempts=0
 function go(){
  if(location.hash.toLowerCase()!==hash||++attempts>300)return
  if(opened && index!==dest)show(false)
  if(!busy() && index!==dest)choose(dest)
  if(!opened && index===dest && !busy() && !hit.disabled){
   show(true)
   if(hash==='#call')panel.querySelector('section:not([hidden]) a')?.focus({preventScroll:true})
   return
  }
  if(!opened||index!==dest)setTimeout(go,50)
 }
 go()
}
window.addEventListener('hashchange',followSection)
followSection()

// Gallery stays independent of the chapter gesture state.
const sheetHead=sheet.querySelector('.gallery-head'),grip=$('#grip'),mount=$('#igMount'),notice=$('#igStatus')
let expanded=false,drag=null,ignoreTap=false,loading=false,ready=false,attempt=0
function sizeGallery(full){
 expanded=full
 sheet.style.height=full?'94%':'50%'
 grip.setAttribute('aria-expanded',String(full))
 grip.setAttribute('aria-label',full?'Collapse gallery':'Expand gallery')
}
function fetchProfile(){
 if(ready||loading)return
 loading=true
 const id=++attempt
 notice.hidden=false
 notice.querySelector('p').textContent='Loading Instagram…'
 const actions=notice.querySelectorAll('button,a')
 actions.forEach(el=>el.hidden=true)
 const block=document.createElement('blockquote')
 block.className='instagram-media'
 block.dataset.instgrmPermalink='https://www.instagram.com/teamhairpro/'
 block.dataset.instgrmVersion='14'
 block.style.cssText='margin:0 auto;width:100%;max-width:540px;min-width:0;border:0;padding:0'
 mount.replaceChildren(block)
 let timeout
 function finish(ok){
  if(id!==attempt||!loading)return
  clearTimeout(timeout)
  observer.disconnect()
  ready=ok;loading=false;notice.hidden=ok
  if(!ok){
   mount.replaceChildren()
   notice.querySelector('p').textContent='Instagram preview unavailable. You can still visit @teamhairpro.'
   actions.forEach(el=>el.hidden=false)
  }
 }
 const observer=new MutationObserver(()=>{
  const iframe=mount.querySelector('iframe')
  if(!iframe)return
  iframe.title='Team Hair Pro on Instagram'
  if(iframe.getBoundingClientRect().height>230)finish(true)
 })
 observer.observe(mount,{subtree:true,childList:true,attributes:true,attributeFilter:['height','style']})
 timeout=setTimeout(()=>finish(false),12500)
 function processProfile(){
  try{window.instgrm?.Embeds?.process()}catch{finish(false)}
 }
 if(window.instgrm?.Embeds)processProfile()
 else{
  document.getElementById('profileLoader')?.remove()
  const script=document.createElement('script')
  script.id='profileLoader';script.async=true
  script.src='https://www.instagram.com/embed.js'
  script.onload=processProfile;script.onerror=()=>finish(false)
  document.body.appendChild(script)
 }
}
// Page through the salon's own media when connected. Keep the public
// Instagram preview available if the account has not yet been linked.
const feedScroll=sheet.querySelector('.gallery-scroll')
const more=document.createElement('button')
more.id='morePosts'
more.hidden=true
feedScroll.append(more)
let cursor='',pending=false,finished=false,preview=false
const seenPosts=new Set()
function postCard(post){
 const card=document.createElement('article')
 const row=document.createElement('div')
 row.className='post-media'
 for(const asset of post.assets){
  const media=document.createElement(asset.video?'video':'img')
  if(asset.video){
   media.controls=true
   media.playsInline=true
   media.preload='none'
   if(asset.poster)media.poster=asset.poster
   media.setAttribute('aria-label',post.caption||'Team Hair Pro video')
  }else{
   media.loading='lazy'
   media.alt=post.caption||'Team Hair Pro'
  }
  media.src=asset.src
  row.append(media)
 }
 const link=document.createElement('a')
 link.href=post.href
 link.rel='noopener noreferrer'
 link.target='_blank'
 link.textContent='@teamhairpro ↗'
 card.append(row,link)
 if(post.caption){
  const caption=document.createElement('p')
  caption.textContent=post.caption
  card.append(caption)
 }
 return card
}
const endWatch=new IntersectionObserver(entries=>{
 if(sheet.open&&entries.some(entry=>entry.isIntersecting))loadPosts()
},{root:feedScroll,rootMargin:'0px 0px 400px'})
async function loadPosts(){
 if(preview){fetchProfile();return}
 if(pending||finished)return
 pending=true
 endWatch.disconnect()
 more.hidden=true
 try{
  const response=await fetch('/api/salon-gallery?after='+encodeURIComponent(cursor),{signal:AbortSignal.timeout(9500)})
  if(response.status!==200)throw new Error()
  const {posts,next}=await response.json()
  if(!posts.length&&!seenPosts.size)throw new Error()
  notice.hidden=true
  for(const post of posts){
   if(seenPosts.has(post.id))continue
   seenPosts.add(post.id)
   mount.append(postCard(post))
  }
  finished=!next||next===cursor
  if(!finished){
   cursor=next
   more.textContent='Load more'
   more.hidden=false
   endWatch.observe(more)
  }
 }catch{
  if(!seenPosts.size){preview=true;fetchProfile()}
  else{more.textContent='Try again';more.hidden=false}
 }finally{pending=false}
}
more.onclick=loadPosts
sheet.addEventListener('close',()=>mount.querySelectorAll('video').forEach(video=>video.pause()))

gallery.onclick=()=>{
 if(busy()||index!==0)return
 contact=null
 sizeGallery(false)
 sheet.showModal()
 gallery.setAttribute('aria-expanded','true')
 sheet.querySelector('.gallery-scroll').scrollTop=0
 loadPosts()
}
$('#retryGallery').onclick=fetchProfile
$('#closeGallery').onclick=()=>sheet.close()
sheet.addEventListener('close',()=>{
 drag=null;contact=null;ignoreTap=false
 gallery.setAttribute('aria-expanded','false')
 gallery.focus({preventScroll:true})
})
sheet.addEventListener('click',e=>{
 if(e.target!==sheet)return
 const box=sheet.getBoundingClientRect()
 if(e.clientY<box.top||e.clientX<box.left||e.clientX>box.right)sheet.close()
})
grip.onclick=e=>{if(!ignoreTap||!e.detail)sizeGallery(!expanded);ignoreTap=false}
sheetHead.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('a,#closeGallery'))return
 ignoreTap=false
 drag={id:e.pointerId,y:e.clientY,height:sheet.getBoundingClientRect().height}
 e.target.setPointerCapture(e.pointerId)
})
sheetHead.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const dy=drag.y-e.clientY
 if(Math.abs(dy)<5&&!ignoreTap)return
 ignoreTap=true
 sheet.style.transition='none'
 sheet.style.height=Math.max(innerHeight*.36,Math.min(innerHeight*.94,drag.height+dy))+'px'
})
function finishDrag(e){
 if(!drag||drag.id!==e.pointerId)return
 const dy=e.type==='pointercancel'?0:drag.y-e.clientY
 drag=null;sheet.style.transition=''
 if(!expanded&&dy< -90){sheet.close();return}
 sizeGallery(Math.abs(dy)>30?dy>0:expanded)
}
sheetHead.addEventListener('pointerup',finishDrag)
sheetHead.addEventListener('pointercancel',finishDrag)

