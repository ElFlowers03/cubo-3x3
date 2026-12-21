// Ejemplos del método por capas. El inverso de cada solución prepara el ejercicio.
const Beginner=(()=>{
 const cross="F R U R' U' F' "
 const align="R' U' R U' R' U2 R U' "
 const twist="R' D' R D "
 const lessons=[
  {
   title:'Conoce tu cubo',time:0,
   goal:'Antes del primer giro, aprende a distinguir las piezas. Toma el cubo y busca el centro blanco.',
   steps:[
    'Un centro tiene un solo color. Indica de qué color será esa cara cuando acabes. Pon el centro blanco arriba.',
    'Una arista tiene dos colores. Toca la pieza que está entre dos esquinas y asómate por el borde para ver su otro color.',
    'Una esquina tiene tres colores. Busca una con blanco y fíjate en sus otros dos colores. Esos tres centros te dicen dónde va.'
   ],
   check:'Puedes señalar un centro, una arista y una esquina, y encontrar los colores de una misma pieza.',
   help:'Una cara es lo que ves de frente. Una capa incluye también la fila de los costados que se mueve al girar esa cara. Para cambiar de frente, gira el cubo entero entre tus manos.'
  },
  {
   title:'La cruz blanca',time:265,
   goal:'Une las cuatro aristas blancas al centro blanco. Trabaja con una a la vez y deja las esquinas para después.',
   steps:[
    'Mantén el blanco arriba. Busca una arista con blanco y mira su segundo color. Gira el cubo entero hasta tener el centro de ese color frente a ti.',
    'Si está arriba en un lugar equivocado, gira dos veces esa cara lateral para bajarla. Si está en medio y no encaja con el ejemplo, gira un lateral para bajarla, apártala con la fila inferior y devuelve el lateral a su sitio.',
    'Gira solo la fila de abajo hasta que la arista quede justo debajo del centro que le corresponde. Elige el ejemplo según la dirección en la que apunta el blanco.'
   ],
   cases:[
    ['Blanco abajo','F2','La arista está abajo, al frente. Su color lateral coincide con el centro. Dale media vuelta al frente para subirla.'],
    ['Blanco al frente',"D R F' R'",'La arista está abajo y ves el blanco de frente. Primero llévala a la derecha, luego súbela y recupera el lado derecho.'],
    ['En medio a la derecha',"F'",'La arista está entre el frente y la derecha. El blanco mira a la derecha y el otro color coincide con el centro frontal.'],
    ['En medio a la izquierda','F','El blanco mira a la izquierda y el otro color coincide con el centro frontal. Sube la arista con el frente.']
   ],
   check:'Hay una cruz blanca arriba y en cada costado el cuadro superior del medio coincide con el centro.',
   help:'Si solo ves la cruz pero algún lado no coincide, baja esa arista con media vuelta, alinea el otro color por abajo y vuelve a subirla. Si está al revés en su lugar, bájala igual y usa «Blanco al frente».'
  },
  {
   title:'Las esquinas blancas',time:590,
   goal:'Completa la primera capa sin perder la cruz. Mantén el centro blanco arriba.',
   steps:[
    'Busca abajo una esquina blanca. Sus otros dos colores indican los centros entre los que debe quedar. Por ejemplo, blanco, azul y naranja va entre esos tres centros.',
    'Gira el cubo entero para que ese espacio esté arriba, al frente y a la derecha. Mueve solo la fila de abajo hasta poner la esquina justo debajo del espacio.',
    'Fíjate en la dirección de la pegatina blanca. Haz el ejemplo que corresponda y repite con las otras esquinas.'
   ],
   cases:[
    ['Blanco a la derecha',"R' D' R",'La pegatina blanca mira a la derecha. Baja la columna derecha, aparta la fila inferior y vuelve a subir la columna.'],
    ['Blanco al frente',"F D F'",'Ves el blanco en la esquina inferior derecha de la cara frontal. Abre el espacio con el frente, mueve la base y cierra el espacio.'],
    ['Blanco hacia abajo',"R' D2 R D R' D' R",'Mira por debajo sin cambiar de frente. Los primeros cuatro giros dejan el blanco a la derecha. Termina con los tres giros de ese caso.']
   ],
   check:'Arriba hay nueve cuadros blancos. La fila superior de cada costado coincide con su centro.',
   help:'Si una esquina ya está arriba pero está torcida o en otro lugar, ponla arriba a la derecha del frente. Baja la columna derecha, mueve la fila inferior a la izquierda y sube la columna. Busca la esquina abajo y vuelve a alinearla.'
  },
  {
   title:'La segunda capa',time:960,
   goal:'Voltea el cubo entero. El blanco queda abajo y el amarillo arriba. Mantén esta orientación hasta acabar.',
   steps:[
    'Busca en la capa de arriba una arista sin amarillo. Mira tanto el color de arriba como el del costado.',
    'Gira la fila superior hasta juntar el color del costado con su centro. Coloca esa cara al frente. Verás una T invertida con la base ya resuelta.',
    'Mira el color de arriba de esa arista. ¿Su centro está a la derecha o a la izquierda? Empieza alejando la arista de ese lado. Repite para los cuatro espacios.'
   ],
   cases:[
    ['Va a la derecha',"U R U' R' U' F' U F",'En el ejemplo, ves azul sobre el centro azul y rojo arriba. El centro rojo está a la derecha. Mueve primero la fila superior a la izquierda.'],
    ['Va a la izquierda',"U' L' U L U F U' F'",'Ves azul sobre el centro azul y naranja arriba. El centro naranja está a la izquierda. Mueve primero la fila superior a la derecha.']
   ],
   check:'Los dos niveles inferiores de los cuatro lados coinciden con sus centros y la base sigue blanca.',
   help:'Si arriba solo quedan aristas con amarillo y la segunda capa sigue mal, coloca la arista incorrecta a la derecha del frente. Haz «Va a la derecha» con otra arista para sacarla. Ahora busca la pieza arriba y alinéala de nuevo.'
  },
  {
   title:'La cruz amarilla',time:1420,
   goal:'Observa únicamente las cuatro aristas de arriba y el centro amarillo. Ignora las esquinas, aunque también tengan amarillo.',
   steps:[
    'Mira la cara superior como un reloj. Las 12 quedan al fondo y las 6 cerca de ti. Cuenta cuántas aristas muestran amarillo arriba.',
    'Si son dos, coloca la línea en horizontal o la L con brazos a las 12 y a las 9. Para colocarlas puedes girar el cubo entero sobre la mesa. Si solo ves el punto, sirve cualquier frente.',
    'Haz la secuencia de seis giros y revisa la figura. Del punto pasas a la L, luego a la línea y por último a la cruz. Si ya hay cruz, continúa.'
   ],
   cases:[
    ['Línea',cross,'Las dos aristas amarillas están a las 9 y a las 3. Mantén esa línea de izquierda a derecha.'],
    ['L',cross+'U2 '+cross,'Las aristas amarillas están atrás y a la izquierda. Tras seis giros verás una línea. La media vuelta intermedia del ejemplo la mantiene horizontal.'],
    ['Punto',cross+'U2 '+cross+'U2 '+cross,'Ninguna arista muestra amarillo arriba. Tras el primer bloque gira la capa superior media vuelta para colocar la L.']
   ],
   check:'Las cuatro aristas forman un signo de más amarillo arriba. Todavía pueden faltar colores por alinear en los lados.',
   help:'Si ves una o tres aristas amarillas, revisa que no estés contando esquinas y comprueba las dos capas inferiores. Termina los seis giros del bloque antes de volver a contar.'
  },
  {
   title:'Alinea la cruz',time:1650,
   goal:'Haz que cada arista amarilla coincida también con el centro de su costado.',
   steps:[
    'Compara el cuadro superior del medio con el centro de cada lado. Gira solo la fila de arriba, un cuarto de vuelta cada vez, hasta que coincidan dos o los cuatro.',
    'Si coinciden cuatro, ya terminaste este paso. Si son dos, identifica si están juntas o enfrentadas. Cambia el frente girando el cubo entero, sin mover las capas.',
    'Pon los lados correctos al frente y a la derecha si están juntos, o al frente y atrás si son opuestos. En el segundo caso harás dos bloques.'
   ],
   cases:[
    ['Lados vecinos',align,'El lado frontal y el derecho ya coinciden. Mantén esos dos como referencia durante los ocho giros.'],
    ['Lados opuestos',align+'U2 '+align+"U'",'Haz coincidir frente y fondo. Al terminar el primer bloque, ajusta la fila superior tal como muestra el ejemplo y repite el bloque.']
   ],
   check:'La cruz sigue amarilla y los cuatro brazos coinciden con los centros de sus lados.',
   help:'Si los colores laterales están desplazados, prueba las cuatro posiciones de la capa superior. Si todavía solo tienes dos coincidencias, vuelve a elegir el caso según su posición.'
  },
  {
   title:'Coloca las esquinas',time:1850,
   goal:'Lleva las esquinas amarillas al sitio que les toca. El amarillo puede quedar de lado por ahora.',
   steps:[
    'Elige una esquina superior. Compara sus tres colores con los tres centros que la rodean. Si son los mismos, la pieza está en su lugar aunque esté torcida.',
    'Si encuentras una correcta, gira el cubo entero para ponerla arriba, al frente y a la derecha. Si ninguna coincide, haz la secuencia una vez desde cualquier frente y vuelve a buscar.',
    'La esquina de referencia se queda en su sitio y las otras tres cambian de lugar. Revisa los colores. Si hace falta, repite desde el mismo frente.'
   ],
   cases:[
    ['Una en su sitio',"U R U' L' U R' U' L",'En el ejemplo, la esquina amarilla, azul y roja está entre sus tres centros. Esa es la esquina que vamos a conservar.']
   ],
   check:'Las cuatro esquinas superiores tienen los tres colores de sus centros vecinos. La cruz sigue alineada.',
   help:'Si una esquina tiene los tres colores correctos y su amarillo mira hacia ti, déjala ahí. Se orienta en el último paso. Si la cruz se desalineó, revisa el último giro antes de repetir.'
  },
  {
   title:'Orienta las esquinas',time:2075,
   goal:'Termina el cubo con un bloque de cuatro giros. Conserva el mismo centro al frente durante todo el paso.',
   steps:[
    'Coloca una esquina torcida arriba, al frente y a la derecha. Baja la columna derecha, mueve la fila inferior a la izquierda, sube la columna y devuelve la fila inferior a la derecha.',
    'Repite el bloque completo dos o cuatro veces, hasta que esa esquina tenga amarillo arriba. Haz siempre el cuarto giro. Es normal que se desordene la base mientras trabajas.',
    'Gira solo la capa superior para traer otra esquina torcida al mismo punto. Repite los bloques hasta orientar todas. Al final alinea la fila superior con los centros.'
   ],
   cases:[
    ['Dos esquinas',twist.repeat(2)+'U '+twist.repeat(4)+"U'",'En este ejercicio la primera necesita dos bloques y la segunda, cuatro. Si usas otra mezcla, comprueba el amarillo después de cada bloque y adapta las repeticiones.']
   ],
   check:'Cada cara tiene un solo color y las seis coinciden con sus centros. ¡Resolviste tu cubo!',
   help:'Si el amarillo ya está arriba pero la base está desordenada, comprueba que terminaste el cuarto movimiento y que orientaste todas las esquinas. Deshaz el último giro si moviste el cubo entero por error y recupera tu frente original.'
  }
 ]
 const key='beginner.v1'
 const state=read(key,{lesson:0,example:0,phase:'look',index:0,done:[],quiz:0})
 const persist=()=>save(key,state)
 const white=Cube.solved().map(s=>({...s,c:({U:'D',D:'U',R:'L',L:'R'})[s.c]||s.c}))
 const demo=new Demonstration($('basicDemo'))
 const front=new Viewer($('firstCube')),fast=new Viewer($('speedCube'))
 const gesture=m=>{
  const actions={
   R:'Sube la columna derecha.', "R'":'Baja la columna derecha.',
   L:'Baja la columna izquierda.', "L'":'Sube la columna izquierda.',
   U:'Mueve la fila superior hacia la izquierda.', "U'":'Mueve la fila superior hacia la derecha.',
   D:'Mueve la fila inferior hacia la derecha.', "D'":'Mueve la fila inferior hacia la izquierda.',
   F:'Gira la cara de frente en sentido horario. La fila de arriba baja por la derecha.',
   "F'":'Gira la cara de frente en sentido antihorario. La fila de arriba baja por la izquierda.'
  }
  return m.endsWith('2')?actions[m[0]]+' Hazlo dos veces seguidas para dar media vuelta.':actions[m]
 }
 function cue(i){
  if(state.lesson===7){
   if(i===8)return 'Comprueba el amarillo de la primera esquina. Trae la segunda con la fila de arriba.'
   if(i===25)return 'Ya están orientadas. Alinea la capa de arriba con sus centros.'
   const n=i<8?i:i-9
   return 'Esquina '+(i<8?1:2)+' · Bloque '+(1+Math.floor(n/4))+' de '+(i<8?2:4)+' · Giro '+(n%4+1)+' de 4.'
  }
  if(state.lesson===4){
   if(i%7===6)return i===6&&state.example===2?'Ya apareció la L. Colócala atrás a la izquierda.':'Comprueba que la línea esté horizontal. Conserva el frente.'
   return 'Bloque '+(1+Math.floor(i/7))+' · Giro '+(i%7+1)+' de 6. Revisa la figura al terminar el bloque.'
  }
  if(state.lesson===5&&state.example===1)return i===8||i===17?'Ajusta solo la fila de arriba.':'Bloque '+(i<8?1:2)+' de 2. Conserva el centro que tienes de frente.'
  if(state.lesson===3)return i<4?'Separa la arista y abre su espacio.':'Recupera la esquina blanca junto con la arista.'
  return 'Mantén el mismo frente. Pulsa «Hecho» después de girar tu cubo.'
 }
 function orientation(){
  return (state.lesson<3?'Blanco':'Amarillo')+' arriba · Azul al frente'
 }
 function drawDrill(undo=''){
  const {lesson,example,phase,index:i}=state
  const [label,alg,match]=lessons[lesson].cases[example]
  const solved=lesson<3?white:Cube.solved()
  const prep=phase==='prep', look=phase==='look'
  const moves=prep?Cube.inverse(alg):Cube.tokens(alg)
  const states=[prep?solved:Cube.apply(solved,Cube.inverse(alg))]
  for(const m of moves)states.push(Cube.apply(states.at(-1),m))
  const end=i===moves.length
  const status=$('basicStatus')
  $('basicMatch').textContent=prep?'Empieza con tu cubo resuelto. '+orientation()+'. Sigue la mezcla para imitar el ejemplo.':match
  $('basicPrev').innerHTML=icon('left')+'Atrás'
  $('basicPrev').disabled=i===0
  $('basicReset').innerHTML=icon('restart')+'Reiniciar'
  $('basicReset').hidden=look
  $('basicPractice').textContent=prep?'Volver al ejemplo':'Practicar desde un cubo resuelto'
  $('basicNext').innerHTML=(look?'Ver primer giro':end?(prep?'Resolver ahora':'Ver comprobación'):'Hecho')+icon('right')
  demo.load(states,moves,i,{autoplay:!look&&!undo&&!matchMedia('(prefers-reduced-motion: reduce)').matches})
  if(look){
   demo.label('3D','Posición inicial',orientation(),'start')
   demo.before.disabled=demo.replay.disabled=true
  }
  demo.host.querySelector('.demoControls').hidden=look||end
  let title,body,tag
  if(look){
   tag='Ejemplo · '+moves.length+(moves.length===1?' giro':' giros')
   title='Compara la pieza con tu cubo'
   body='Los demás colores pueden variar. Si ya tienes este caso, sigue los giros. Para copiar todo el ejemplo, practica desde un cubo resuelto.'
  }else if(end){
   tag=prep?'Mezcla lista':'Ejemplo terminado'
   title=prep?'Compara los colores':'Revisa la pieza que moviste'
   body=prep?'Mantén el mismo frente al empezar la solución. Si algo no coincide, retrocede y corrige el giro.':lesson===7?'Si usaste la mezcla de práctica, tu cubo debe estar resuelto.':'En una mezcla propia, busca si queda otra pieza de este paso. Repite con el caso que le corresponda.'
  }else{
   tag=(prep?'Preparación':'Solución')+' · '+(i+1)+' de '+moves.length+' · '+showMove(moves[i])
   title=gesture(moves[i])
   body=undo?'Si hiciste el giro anterior, deshazlo primero. '+gesture(undo)+' Luego repite el giro mostrado.':prep?'Copia el giro. Al acabar la mezcla resolverás este mismo caso.':cue(i)
  }
  status.innerHTML='<span class="eyebrow">'+tag+'</span><h3>'+title+'</h3><p>'+body+'</p>'
  $('basicNext').onclick=()=>{
   if(end&&!prep){$('basicCheck').scrollIntoView({block:'center'});$('basicFinish').focus({preventScroll:true});return}
   if(look||end){state.phase='solve';state.index=0}
   else state.index++
   persist();drawDrill()
  }
  $('basicPrev').onclick=()=>{if(i){state.index--;persist();drawDrill(Cube.invert(moves[i-1]))}}
 }
 function quiz(){
  const q=state.quiz, names=['centro','arista','esquina']
  const cells=[2,1,2,1,0,1,2,1,2]
  const colors=['#ff892d','#2582ef','#39bc8a','#fff','#ffd32a','#f25052','#ff892d','#fff','#2582ef']
  const prompt=['el centro','una arista','una esquina']
  $('pieceQuiz').innerHTML='<div class="miniFace">'+cells.map((n,i)=>'<button aria-label="Fila '+(1+Math.floor(i/3))+', columna '+(1+i%3)+'" data-piece="'+n+'" style="background:'+colors[i]+'">'+(q>n?icon('check'):'')+'</button>').join('')+'</div><div><b>'+(q===3?'¡Ya reconoces las tres piezas!':'Reto '+(q+1)+' de 3 · Toca '+prompt[q])+'</b><p id="quizHint" aria-live="polite">'+['Busca el único cuadro en el medio de la cara.','Busca el centro de cualquiera de los cuatro bordes.','Elige una de las cuatro puntas de la cara.','Los cuadros marcados indican todas las posiciones que aprendiste.'][q]+'</p><button id="redoQuiz">Repetir reto</button></div>'
  $('redoQuiz').onclick=()=>{state.quiz=0;persist();quiz()}
  for(const b of document.querySelectorAll('[data-piece]'))b.onclick=()=>{
   const type=Number(b.dataset.piece)
   if(q===3||type!==q){$('quizHint').textContent='Esa pieza es '+(type?'una ':'un ')+names[type]+'. Tiene '+(type+1)+(type?' colores.':' color.')+(q===3?'':' Prueba otra vez.');return}
   state.quiz++;persist();quiz()
  }
 }
 function setExample(example,phase='look'){
  Object.assign(state,{example,index:0,phase})
  persist();render()
 }
 function go(i){
  if(i!==state.lesson){state.lesson=i;setExample(0)}
  window.scrollTo(0,0)
 }
 function render(){
  demo.stop()
  const {lesson:i,done,example}=state
  const l=lessons[i]
  $('basicCount').textContent=done.length+' de '+lessons.length
  $('basicProgress').value=done.length
  $('basicList').innerHTML=lessons.map((x,n)=>'<button '+(i===n?'aria-current="step"':'')+'><span>'+(done.includes(n)?icon('check'):n||icon('box'))+'</span>'+x.title+'</button>').join('')
  Array.from($('basicList').children).forEach((b,n)=>b.onclick=()=>go(n))
  $('basicSelect').innerHTML=lessons.map((x,n)=>'<option value="'+n+'">'+(done.includes(n)?'✓ ':'')+(n?n+'. ':'')+x.title+'</option>').join('')
  $('basicSelect').value=i
  $('basicTitle').textContent=(i?i+'. ':'')+l.title
  $('basicGoal').textContent=l.goal
  $('basicVideo').href='https://www.youtube.com/watch?v=GyY0OxDk5lI&t='+l.time+'s'
  $('basicVideo').innerHTML=icon('play')+'Cuby · '+minute(l.time)+icon('external')
  $('basicTeach').innerHTML='<ol>'+l.steps.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+(i?'':'<div id="pieceQuiz"></div><p class="introNote">En los ejemplos, cada giro mueve una sola capa. Una letra indica un cuarto de vuelta, el símbolo ′ invierte el sentido y el 2 indica media vuelta. También verás cada movimiento en palabras y en 3D.</p>')
  $('drill').hidden=!i
  if(!i)quiz()
  else{
   $('basicCases').innerHTML=l.cases.map(([name],n)=>'<button aria-pressed="'+(example===n)+'">'+name+'</button>').join('')
   Array.from($('basicCases').children).forEach((b,n)=>b.onclick=()=>{if(n!==example)setExample(n)})
   drawDrill()
  }
  $('basicCheck').innerHTML='<div>'+icon('check')+'<p><strong>Antes de continuar</strong> '+l.check+'</p></div><details><summary>'+(i?'¿Algo no coincide?':'¿Qué es una capa?')+'</summary><p>'+l.help+'</p></details>'
  $('basicBack').innerHTML=icon('left')+(i?'Anterior':'Niveles')
  $('basicFinish').innerHTML=(i===7?'¡Cubo resuelto!':i?'Listo, siguiente paso':'Empezar la cruz')+icon('right')
 }
 $('basicSelect').onchange=e=>go(Number(e.target.value))
 $('basicReset').onclick=()=>setExample(state.example)
 $('basicPractice').onclick=()=>setExample(state.example,state.phase==='prep'?'look':'prep')
 $('basicBack').onclick=()=>{if(state.lesson)go(state.lesson-1);else location.hash='inicio'}
 $('basicFinish').onclick=()=>{
  if(!state.done.includes(state.lesson))state.done.push(state.lesson)
  persist()
  if(state.lesson===7){state.lesson=0;state.phase='look';state.example=state.index=0;persist();location.hash='inicio'}
  else go(state.lesson+1)
 }
 return {lessons,white,enter(name){
  demo.stop()
  if(name==='principiantes')render()
  if(name==='inicio'){
   front.show(Cube.apply(white,"F2 R U' L D F' R2"))
   fast.show(Cube.solved(),'U',.48)
   $('basicStart').textContent=state.lesson?'Continuar · '+lessons[state.lesson].title:state.done.length===8?'Repasar desde el inicio':'Empezar desde cero'
  }
 }}
})()

