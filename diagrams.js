// Diagramas planos. El borde inferior de U toca al frente. Las bandas
// exteriores son la fila superior de cada una de las cuatro caras laterales.
const Diagrams=(()=>{
 const make=(w,h,content)=>'<svg class="diagram" aria-hidden="true" viewBox="0 0 '+w+' '+h+'">'+content+'</svg>'
 const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="9" font-weight="700" fill="#536483">'+s+'</text>'
 const neutral='#d7dfed'
 function cell(x,y,c,w=15,h=15){
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(2.8,w/3,h/3)+'" fill="'+(c||neutral)+'" stroke="'+(c==='#fafcff'?'#8191ab':c==='#ffda24'?'#edbf18':'#22305414')+'" stroke-width=".8"/>'
 }
 function paint(l,s,rotation,tracking){
  const order='FRBL'
  const col=c=>Cube.palette[order.includes(c)?order[(order.indexOf(c)+rotation)%4]:c]
  const show=new Set()
  if(l.stage===0){
   if(l.extract){
    const pos=l.id==='lift'?'1,0,1':'0,-1,1'
    show.add(l.start.find(t=>t.p.join()===pos).home)
   }else if(l.home==='double'){show.add('0,-1,1');show.add('1,-1,0')}
   else show.add(l.home)
  }
  const mask=s.map(t=>{
   const center=t.home.split(',').filter(x=>x!=='0').length===1
   let keep=false
   if(l.basic)keep=center||(l.home?t.home===l.home:t.home.split(',')[1]==='1'&&(l.basic===6||l.basic===7||t.home.split(',').includes('0'))&&(l.basic!==4||t.c==='U'))
   else if(l.stage===0)keep=show.has(t.home)||center
   if(!l.basic&&l.stage===1)keep=l.piece?center||t.home===l.piece:t.home===Guide.corner||t.home===Guide.edge||center
   if(!l.basic&&l.stage===2)keep=t.c==='U'&&(l.group===1||t.home.split(',').includes('0'))
   if(l.stage===3)keep=(tracking&&center)||(t.home.split(',')[1]==='1'&&(l.group===1||t.c==='U'||!t.home.split(',').includes('0')))
   return {...t,c:keep?t.c:'-'}
  })
  return f=>Array.from(Cube.face(mask,f),col)
 }
 function square(a,x,y,sz){
  return a.map((c,i)=>cell(x+(i%3)*sz,y+Math.floor(i/3)*sz,c,sz-1.6,sz-1.6)).join('')
 }
 function top(face,withSides=true){
  let svg=square(face('U'),16,16,19)
  for(let i=0;i<3&&withSides;i++){
   const p=16+i*19
   svg+=cell(p,5,face('B')[2-i],17.4,7)+cell(p,76,face('F')[i],17.4,7)
   svg+=cell(5,p,face('L')[i],7,17.4)+cell(76,p,face('R')[2-i],7,17.4)
  }
  return svg
 }
 function diagram(l,rotation=0,s=l.start,tracking=false,highlight=''){
  const face=paint(l,s,rotation,tracking)
  if(tracking){
   let out=''
   for(const [i,f] of [...'UFRBLD'].entries()){
    const x=4+i%3*66,y=4+Math.floor(i/3)*75
    if(f===highlight)out+='<rect x="'+(x-3)+'" y="'+(y-3)+'" width="58" height="58" rx="5" fill="none" stroke="#3459eb" stroke-width="2"/>'
    out+=square(face(f),x,y,18)+label(x+26,y+65,f)
   }
   return make(194,150,out)
  }
  if(l.basic>=4)return make(88,95,top(face)+label(44,93,"F"))
  if(l.stage>=2){
   let out=top(face,!(l.stage===2&&l.group===0))
   if(l.stage===3&&l.group===1){
    const pos={B:[44,25],F:[44,63],R:[63,44],L:[25,44]}
    for(const f of 'FRBL'){
     const target=Cube.face(s,f)[1]
     if(f===target)continue
     const [x,y]=pos[f],[a,b]=pos[target]
     const angle=Math.atan2(b-y,a-x)*180/Math.PI
     const len=Math.hypot(a-x,b-y)-6
     out+='<g transform="translate('+x+' '+y+') rotate('+angle+')"><path d="M3 0H'+len+'m-4 -3 4 3-4 3" fill="none" stroke="#1b2e53" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>'
    }
   }
   return make(88,95,out+label(44,93,'F'))
  }
  if(l.stage===1){
   return make(171,97,top(face)+label(44,94,'U')+square(face('F'),92,27,12)+square(face('R'),134,27,12)+label(109,75,'F')+label(151,75,'R'))
  }
  let out=''
  for(const [f,x,y] of [['U',43,2],['L',4,41],['F',43,41],['R',82,41],['D',43,80]]){
   out+=square(face(f),x,y,12)
  }
  return make(120,117,out)
 }
 return {diagram}
})()
