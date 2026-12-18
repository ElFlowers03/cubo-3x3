// Cada mezcla es la inversa de una ruta completa. Los pasos locales se
// expresan respecto del frente que se le pide al alumno en ese momento.
const Course=(()=>{
 const sides='FRBL',colors=['azul','rojo','verde','naranja']
 function globalMove(move,front){
  const i=sides.indexOf(move[0])
  if(i<0)return move
  return sides[(i+front)%4]+move.slice(1)
 }
 // Mezclas compactas verificadas contra cada solución.
 const mixes=[
 "B2 F2 R2 D' L2 U R2 F2 U' F2 L2 U' L' D2 R D' U R' U2 R'",
 "U' F2 U' L2 D F2 U' B2 U L2 F2 R2 U' F' D2 R B' R2 U R F' D2 U2",
 "D2 L2 U F2 U' B2 U B2 L2 R2 U' R2 U' R' D F D R2 B R' D L2",
 "B2 D' B2 D' F2 R2 D' F2 L2 U R2 F2 U2 L' F' L U F L' D2 F2 U",
 "F2 R2 U' L2 D2 L2 B2 U' B2 D F2 R2 U L2 U R' B' R2 D2 U L' D2 B2 R",
 "L2 R2 U2 F2 D' B2 L2 D' B2 D' R2 B2 D2 R2 U' B' D U L' R' D' R B' F U'",
 "D' B2 D' F2 L2 U' F2 L2 D' B2 U F2 R2 U L' B R B L R' B' D2 F'",
 "D2 F2 D B2 D R2 B2 L2 B2 R2 U' R2 U R2 L' U L2 R2 F2 U' B' L2 D2",
 "B2 D' B2 D R2 D B2 L2 F2 U' L2 D' L2 U' L' F L' R' D2 B2 F' U L' U",
 "R2 D2 F2 D L2 U R2 U' L2 R2 B2 D' F2 U2 R2 U' R' U2 B R' B2 D2 R' U2",
 "R2 U F2 R2 U' F2 R2 B2 R2 D2 F2 U' B2 U2 L' B R B2 D' R' D' U L' D'",
 "D2 F2 R2 U R2 U2 R2 F2 D F2 D2 F2 R2 D' F' L F L B2 D B' U R U'",
 "U B2 F2 R2 D' L2 F2 U2 B2 U' R2 D' R2 F2 U' R' F2 U L D B' L D2 F' U",
 "B2 D2 B2 U L2 B2 U2 F2 U' B2 U L2 U R' D U' F' R D L R' D U",
 "F2 U R2 D2 F2 U L2 U2 R2 U' B2 U' B2 U B' D' U2 L' F R2 U F L' U'"
]
 function make(round){
  round=round%mixes.length
  const [cross,pairs,oll,pll]=Guide.lists
  const blocks=[]
  const push=(lesson,title,goal,front=0)=>blocks.push({lesson,title,goal,front,moves:lesson.moves})
  // La primera vuelta es corta. Las siguientes incluyen cruces, parejas de
  // esquinas y las distintas variantes de la última capa.
  const first=round===0
  const arista=first?cross[6]:cross[[1,2,3,6][round%4]]
  push(arista,'Completa la cruz blanca','Las cuatro aristas blancas quedan abajo y sus colores laterales coinciden con los centros.')
  const groups=Array.from({length:6},(_,i)=>pairs.filter(l=>l.group===i))
  for(let i=0;i<4;i++){
   const pool=groups[(round+i)%groups.length]
   const lesson=first?pairs[[0,1,8,9][i]]:pool[(round*3+i)%pool.length]
   push(lesson,'Inserta el par '+(i+1)+' de 4','La esquina y la arista quedan juntas entre el '+colors[i]+' y el '+colors[(i+1)%4]+'.',i)
  }
  if(!first)push(oll[round%3],'Forma la cruz amarilla','Las cuatro aristas de arriba muestran amarillo.')
  push(oll[3+round%7],'Orienta las esquinas','Toda la cara superior queda amarilla.')
  if(!first){
   if(round%3===2){
    push(pll[0],'Consigue una pareja','Busca dos esquinas iguales en un lateral.')
    push({stage:3,moves:['U'],look:'Gira solo la capa superior para llevar la pareja al frente.'},'Acerca la pareja','Las dos esquinas del frente muestran el mismo color.')
   }
   push(pll[1],'Alinea las esquinas','Las dos esquinas de cada lateral coinciden con su centro.')
  }
  push(pll[[5,2,3,4][round%4]],'Permuta las aristas','Las seis caras quedan resueltas.')
  const setup=Cube.tokens(mixes[round])
  blocks.unshift({title:'Prepara la mezcla',moves:setup,front:0,goal:'El dibujo debe coincidir con tu cubo.',lesson:{stage:-1,look:'Empieza con el cubo resuelto. Deja el amarillo arriba y el azul al frente. Haz estos giros en orden.'}})
  let state=Cube.solved()
  for(const b of blocks){
   b.states=[state]
   for(const m of b.moves){
    state=Cube.apply(state,globalMove(m,b.front))
    b.states.push(state)
   }
  }
  return blocks
 }
 function local(state,front){
  if(!front)return state
  const rot=v=>Cube.rotate(v,1,-front*Math.PI/2).map(Math.round)
  return state.map(s=>({...s,n:rot(s.n),p:rot(s.p)}))
 }
 return {make,local,colors,sides}
})()
if(typeof module!=='undefined')module.exports=Course
