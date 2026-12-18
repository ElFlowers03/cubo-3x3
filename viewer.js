// Visor ortográfico. Las capas se dibujan en orden de profundidad para poder
// ver el interior durante un giro, incluso cuando se mueve el corte medio.
class Viewer {
 constructor(canvas){
  this.canvas=canvas
  this.ctx=canvas.getContext('2d')
  this.yaw=-.60
  this.pitch=.52
  this.resize=new ResizeObserver(()=>this.draw())
  this.resize.observe(canvas)
 }
 show(state,move=null,t=0,offset=0){
  Object.assign(this,{state,move,t,yaw:-.60+offset}); this.draw()
 }
 draw(){
  if(!this.state)return
  const {canvas,ctx,state,move,t,pitch,yaw}=this
  const W=canvas.clientWidth,H=canvas.clientHeight
  if(!W||!H)return
  const ratio=Math.min(devicePixelRatio||1,2)
  if(canvas.width!==Math.round(W*ratio)||canvas.height!==Math.round(H*ratio)){
   canvas.width=Math.round(W*ratio); canvas.height=Math.round(H*ratio)
  }
  ctx.setTransform(ratio,0,0,ratio,W*ratio/2,H*ratio/2)
  ctx.clearRect(-W/2,-H/2,W,H)
  const {rotate,palette}=Cube
  const anim=move&&Cube.info(move)
  const scale=Math.min(W*.181,H*.178)
  const view=v=>rotate(rotate(v,1,yaw),0,pitch)
  const vec=(axis,sign=1)=>[0,1,2].map(i=>i===axis?sign:0)
  const depth=anim?view(vec(anim.axis))[2]:0
  const cubies=[]
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
   const p=[x,y,z], moving=anim&&anim.affects(p)
   const proj=v=>view(moving?rotate(v,anim.axis,t*anim.angle):v)
   const center=proj(p)
   const stickers=state.filter(s=>s.p[0]===x&&s.p[1]===y&&s.p[2]===z)
   cubies.push({center,stickers,proj,moving,order:center[2]+(anim?Math.sign(depth)*p[anim.axis]*5:0)})
  }
  const blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
  function tile(c,u,v,r,bend,paint,stroke){
   const pts=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([a,b])=>[0,1].map(i=>(c[i]+r*(u[i]*a+v[i]*b))*scale*(i?-1:1)))
   ctx.beginPath()
   ctx.moveTo(...blend(pts[3],pts[0],.5))
   for(let j=0;j<4;j++){
    ctx.lineTo(...blend(pts[j],pts[(j+3)%4],bend))
    ctx.quadraticCurveTo(...pts[j],...blend(pts[j],pts[(j+1)%4],bend))
   }
   ctx.closePath()
   ctx.fillStyle=paint;ctx.fill()
   if(stroke){ctx.lineWidth=Math.max(1,scale*.022);ctx.strokeStyle=stroke;ctx.stroke()}
  }
  for(const {center,stickers,proj,moving} of cubies.sort((a,b)=>a.order-b.order)){
   for(let a=0;a<3;a++)for(const d of [-1,1]){
    const n=proj(vec(a,d))
    if(n[2]<.001) continue
    const u=proj(vec((a+1)%3)),v=proj(vec((a+2)%3))
    const c=center.map((x,i)=>x+n[i]*.496)
    tile(c,u,v,.497,.084,'#121a2b','#0b1221')
    const sticker=stickers.find(s=>s.n[a]===d)
    if(!sticker)continue
    tile(c,u,v,.446,.135,palette[sticker.c],moving?'#fff':null)
    const g=ctx.createLinearGradient(0,(-c[1]-.65)*scale,0,(-c[1]+.65)*scale)
    g.addColorStop(0,'rgba(255,255,255,'+(.14+n[1]*.085)+')')
    g.addColorStop(.45,'rgba(255,255,255,.015)')
    g.addColorStop(1,'rgba(11,25,62,'+(.09+n[0]*.065)+')')
    tile(c,u,v,.445,.14,g)
    if(anim&&!moving)tile(c,u,v,.445,.14,'rgba(16,26,54,.24)')
   }
  }
 }
}
