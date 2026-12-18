// La ranura de trabajo está entre F y R. Solo importan estas dos piezas.
const Guide=(()=>{
 const corner='1,-1,1',edge='1,0,1'
 const pair=s=>s.filter(t=>t.home===corner||t.home===edge)
 const dir=v=>['R','U','F'][v.indexOf(1)]||['L','D','B'][v.indexOf(-1)]
 const key=s=>pair(s).map(t=>[t.p.join(''),dir(t.n)].join(':')).join('/')
 const at=(p,a,b,c)=>p[0]===a&&p[1]===b&&p[2]===c
 function data(s){
  const w=s.find(t=>t.home===corner&&t.c==='D')
  const e=s.find(t=>t.home===edge)
  const above=w.p[1]===1,free=e.p[1]===1
  const face=dir(w.n)
  const top=pair(s).find(t=>t.home===edge&&t.n[1]===1)?.c
  const ct=pair(s).find(t=>t.home===corner&&t.n[1]===1)?.c
  const location=free?e.p[2]===1?'frente':e.p[2]===-1?'fondo':e.p[0]===1?'derecha':'izquierda':'ranura'
  const color=free?top:pair(s).find(t=>t.home===edge&&t.n[2]===1).c
  return {w,e,above,free,face,top,ct,location,color}
 }
 // Busca inserciones con bloques que dejan intactos la cruz y los otros tres pares.
 // Las rotaciones de U se normalizan cuando la esquina está arriba.
 function generate(){
  const blocks=['U',"U'",'U2']
  for(const turn of ['R',"F'"])for(const u of blocks.slice(0,3))blocks.push([turn,u,Cube.invert(turn)].join(' '))
  const start=pair(Cube.solved()), queue=[{s:start,m:[]}], seen=new Set([key(start)])
  const cases=new Map()
  for(let i=0;i<queue.length;i++){
   const {s,m}=queue[i]
   for(const block of blocks){
    const next=Cube.apply(s,Cube.inverse(block)),id=key(next)
    if(seen.has(id))continue
    const moves=[...Cube.tokens(block),...m]
    queue.push({s:next,m:moves});seen.add(id)
    const {w,e,above,free}=data(next)
    if(above?at(w.p,1,1,1):!free||at(e.p,0,1,1))cases.set(id,moves)
   }
  }
  // Conserva los ejemplos que ya forman parte de la explicación de Cuby.
  for(const l of lessons.filter(l=>l.stage===1)){
   const id=key(l.start)
   if(cases.has(id))cases.set(id,l.moves)
  }
  return Array.from(cases.values()).map(moves=>{
   const start=Cube.setup(moves),d=data(start)
   const {above,free,face,location,top,ct,color}=d
   const white={F:'al frente',R:'a la derecha',U:'arriba',D:'abajo'}[face]
   const where={frente:'al frente',fondo:'al fondo',derecha:'a la derecha',izquierda:'a la izquierda',ranura:'en la ranura'}[location]
   const group=!above?free?4:5:!free?3:face==='U'?2:top===ct?1:0
   const label=['Colores distintos','Colores iguales','Blanco arriba','Arista en la ranura','Esquina abajo','Ambas en la ranura'][group]
   const look=(above?'Esquina arriba a la derecha, sobre su destino.':'Esquina en la base, entre F y R.')+' Blanco '+white+'. Arista '+where+', con el color del centro '+color+(free?' mirando arriba.':' mirando al frente.')
   const tip=group===0?'Compara los dos colores de arriba. Son diferentes.':group===1?'Los colores superiores coinciden. Fíjate si la pareja ya está unida.':group===2?'El blanco mira hacia arriba. Usa el color superior de la arista para distinguir las variantes.':'La pareja ocupa parte de la ranura. Compara también las dos caras laterales.'
   return {stage:1,moves,start,group,label,d,time:[380,699,862,157,157,157][group],title:'Blanco '+white,sub:'Arista '+where+' · '+color+(free?' arriba':' al frente'),look,tip}
  }).sort((a,b)=>a.group-b.group||a.moves.length-b.moves.length).map((l,i)=>({...l,id:'par'+(i+1),number:i+1}))
 }
 function cross(id,title,sub,alg,look,tip,home='0,-1,1',extract=false){
  return {id,stage:0,title,sub,moves:Cube.tokens(alg),start:Cube.setup(alg),time:122,look,tip,home,extract}
 }
 const first=[
  cross('up','Blanco arriba','Arista sobre su centro','F2','Gira U hasta alinear el otro color de la arista con su centro. Pon ese centro al frente.','La media vuelta baja el blanco a la base y conserva el color frontal.'),
  {...lessons[1],title:'Blanco a la derecha',sub:'Arista arriba, de lado',home:'0,-1,1',look:'Pon al frente el centro del otro color. Con U lleva la arista arriba a la derecha. El blanco mira a la derecha.',tip:'El último giro recupera la arista de la base derecha.'},
  {...lessons[2],title:'En medio, a la derecha',sub:'El frente ya coincide',home:'0,-1,1',look:'La arista está entre el frente y la derecha. El color frontal coincide con su centro y el blanco mira a la derecha.'},
  cross('left','En medio, a la izquierda','El frente ya coincide',"F'",'La arista está entre la izquierda y el frente. El blanco apunta a la izquierda y el otro color coincide con el centro frontal.','Gira el frente en sentido antihorario.'),
  cross('lift','En medio, desalineada','Saca la arista primero',"R U R'",'Gira todo el cubo para colocar la arista entre F y R. El color no coincide con su centro. El blanco puede mirar a cualquiera de los dos lados.','Saca la arista sin alterar la cruz. Vuelve a comparar con los dos casos de arriba.','lift',true),
  cross('bottom','Abajo, mal colocada','Súbela para corregirla','F2','Coloca al frente la arista que está abajo invertida o bajo el centro equivocado.','Al subirla vuelve a revisar hacia dónde apunta el blanco. Las otras tres posiciones de la cruz se conservan.','bottom',true),
  {...lessons[0],title:'Dos aristas arriba',sub:'Ejemplo de dos inserciones',home:'double',look:'Las dos aristas muestran blanco arriba. A la derecha está el color del frente y a la izquierda el de la derecha.',tip:'Con U y F2 baja la primera. Repite con U y R2 para la segunda.'}
 ]
 // En las extracciones se resalta la posición inicial, independientemente del color.
 first[4].start=Cube.setup("F D")
 first[5].start=Cube.setup('D')
 const last=lessons.filter(l=>l.stage>=2).map(l=>{
  const [title,sub]=({
   11:['Punto','Sin aristas amarillas'],12:['Ángulo en L','Izquierda y fondo'],13:['Línea','De izquierda a derecha'],
   14:['Pez hacia arriba','Cabeza al fondo'],15:['Pez hacia abajo','Cabeza al frente'],
   16:['Cruz · opuestos','Dos pares enfrentados'],17:['Cruz · contiguos','Un par al fondo'],
   18:['Pajarita','Dos en diagonal'],19:['Lego · lados','Amarillos a los lados'],20:['Lego · frente','Amarillos hacia ti'],
   21:['Sin pareja','Ningún lado coincide'],22:['Una pareja','Ponla al frente'],
   23:['Horario','La de atrás va a la derecha'],24:['Antihorario','La de atrás va a la izquierda'],
   25:['Intercambio Z','Lados vecinos'],26:['Intercambio H','Lados opuestos']
  })[l.id]
  return {...l,title,sub,group:l.id<14||l.id===21||l.id===22?0:1,tip:l.tip.replace('el azul al frente','el mismo frente')}
 })
 const pairs=generate()
 return {lists:[first,pairs,last.filter(l=>l.stage===2),last.filter(l=>l.stage===3)],key,corner,edge}
})()
if(typeof module!=='undefined')module.exports=Guide
