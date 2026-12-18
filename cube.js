// Ejes positivos hacia la derecha, arriba y al frente. Cada pegatina conserva su identidad.
const Cube = (() => {
 const faces={R:[0,1],L:[0,-1],U:[1,1],D:[1,-1],F:[2,1],B:[2,-1],M:[0,0]}
 const palette={U:'#ffda24',D:'#fafcff',F:'#2574ef',B:'#0cc781',R:'#f44446',L:'#ff8624'}
 function solved(){
  const stickers=[]
  for(const [name,[axis,sign]] of Object.entries(faces)){
   if(!sign) continue
   for(let a=-1;a<=1;a++) for(let b=-1;b<=1;b++){
    const p=[a,b], n=[0,0,0]
    p.splice(axis,0,sign); n[axis]=sign
    stickers.push({p,n,c:name,home:p.join(',')})
   }
  }
  return stickers
 }
 function rotate(v,i,t){
  const j=(i+1)%3,k=(i+2)%3, a=Math.cos(t), b=Math.sin(t), w=v.slice()
  w[j]=v[j]*a-v[k]*b; w[k]=v[j]*b+v[k]*a
  return w
 }
 function info(move){
  if(!/^[RLUDFBMrf](2|')?$/.test(move)) throw Error(move)
  const [axis,layer]=faces[move[0].toUpperCase()]
  const angle=-(layer||-1)*(move.endsWith("'")?-1:move.endsWith('2')?2:1)*Math.PI/2
  const affects=p=>p[axis]===layer || ('rf'.includes(move[0]) && p[axis]===0)
  return {axis,angle,affects}
 }
 const tokens=s=>Array.isArray(s)?s:s.trim().split(/\s+/).filter(Boolean)
 const invert=m=>m.endsWith("2")?m:m.endsWith("'")?m[0]:m+"'"
 const inverse=s=>tokens(s).slice().reverse().map(invert)
 function apply(state,moves){
  for(const move of tokens(moves)){
   const {axis,angle,affects}=info(move), turn=v=>rotate(v,axis,angle).map(Math.round)
   state=state.map(s=>affects(s.p)?{...s,p:turn(s.p),n:turn(s.n)}:s)
  }
  return state
 }
 const setup=s=>apply(solved(),inverse(s))
 function face(state,f){
  const [a,d]=faces[f], right={U:[0,1],D:[0,1],R:[2,-1],L:[2,1],F:[0,1],B:[0,-1]}[f]
  const grid=[]
  for(const {p,n,c} of state) if(n[a]===d) grid[(1+(a===1?p[2]*d:-p[1]))*3+1+p[right[0]]*right[1]]=c
  return grid.join('')
 }
 return {apply,setup,face,solved,rotate,palette,info,inverse,invert,tokens}
})()
if(typeof module!=='undefined') module.exports=Cube
