const Study=(()=>{
 const host=$('estudio'), sections=Guide.lists
 const names=['Cruz blanca','F2L','OLL','PLL']
 const goals=['Alinea las aristas blancas','Forma e inserta los pares','Orienta la última capa','Permuta la última capa']
 const label=l=>(l.number?'#'+l.number+' · ':'')+l.title+' · '+l.sub
 const formula=l=>l.moves.map(showMove).join(' ')
 const shuffle=items=>{
  const copy=items.slice()
  for(let i=copy.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
 }
 const button=(action,text,cls='outline')=>'<button class="'+cls+'" data-study="'+action+'">'+text+'</button>'
 const key='study.v1'
 let session=read(key,null), screen='home', stage=0, viewer, frame
 function start(ids,testing=false){
  session={stage,ids,index:0,answers:[],questions:[]}
  screen='cards'
  if(testing)exam()
  render()
 }
 function menu(){
  return '<span class="eyebrow">FRIDRICH REDUCIDO</span><h1>Estudio</h1><p>Elige un bloque y practica con tu cubo físico. Tú decides cuándo hacer el examen.</p>'+
   (session?'<div class="resume card"><b>'+names[session.stage]+' · '+progress()+'</b>'+button('resume','Continuar','primary')+'</div>':'')+
   '<div class="studyGrid">'+sections.map((list,i)=>button('stage'+i,
    Diagrams.diagram(list[[6,0,2,4][i]])+'<span><strong>'+names[i]+'</strong>'+goals[i]+'<small>'+list.length+' casos</small></span>'+icon('right'),'card tone'+i)).join('')+'</div>'
 }
 function choose(list){
  const groups=[[],[...new Set(list.map(l=>l.label))],['Cruz amarilla','Esquinas amarillas'],['Permutar esquinas','Permutar aristas']][stage]
  return '<h1>'+names[stage]+'</h1><p>Elige qué estudiar. El examen solo incluirá los casos de tu selección.</p>'+
   '<div class="card studyPanel"><label for="scope">Contenido de la sesión</label><select id="scope">'+
   '<option value="all">Etapa completa · '+list.length+' casos</option>'+
   (groups.length?'<optgroup label="Bloques">'+groups.map((g,i)=>'<option value="g'+i+'">'+g+' ('+list.filter(l=>l.group===i).length+')</option>').join('')+'</optgroup>':'')+
   '<optgroup label="Caso individual">'+list.map((l,i)=>'<option value="'+i+'">'+label(l)+'</option>').join('')+'</optgroup></select>'+
   (session?'<p>Al empezar, se reemplazará tu sesión pendiente de '+names[session.stage]+'.</p>':'')+'<div class="studyRow">'+button('start','Practicar con mi cubo','primary')+button('test','Realizar examen')+'</div></div>'
 }
 function progress(){
  const {index,ids,questions,answers}=session
  return questions.length?'Examen · '+answers.length+' de '+questions.length+' respuestas':'Ficha '+(index+1)+' de '+ids.length
 }
 // La preparación se construye desde la meta del ejercicio. El remate
 // devuelve las piezas restantes a su sitio para poder repetir desde cero.
 function drill(l,v){
  const finish=l.id==='lift'?Cube.tokens('F D'):l.id==='bottom'?['D']:
   l.id===21?[...l.moves,'U',...l.moves]:l.moves
  const tail=l.extract?[...Cube.inverse(l.moves),...finish]:finish.slice(l.moves.length)
  const extra=l.stage===3?[[],['U'],['U2'],["U'"]][v]:
   [[],sections[3][5].moves,sections[3][4].moves,sections[3][2].moves][v]
  const mix=Cube.inverse([...finish,...extra])
  return [mix,l.moves,[...tail,...extra]]
 }
 function card(l){
  const {index,ids,variant=0,phase=0}=session
  const seq=drill(l,variant)
  const goal=l.extract?'La arista blanca salió a la capa superior.':l.id===21?'Ya hay una pareja de esquinas.':
   ['La cruz blanca coincide con los centros.','El par quedó insertado a la derecha.','Comprueba la cara amarilla.',variant?'Las piezas están en orden. Falta alinear la capa superior.':'Las seis caras están resueltas.'][stage]
  return '<h1>'+label(l)+'</h1><p>'+l.look+'</p>'+
   '<div class="studyRow">'+button('again','Repetir mezcla')+button('mix','Otra mezcla · '+(variant+1)+'/4')+'</div>'+
   '<h2>'+['1 · Prepara tu cubo','2 · Resuelve el caso','3 · Vuelve al cubo resuelto'][phase]+'</h2>'+
   '<p>'+['Empieza con el cubo resuelto, amarillo arriba y azul al frente. Mantén ese frente y copia cada giro.',l.tip,'Haz estos giros adicionales solo si quieres dejar el cubo listo para otra mezcla.'][phase]+'</p>'+
   '<code id="studyMoves">'+seq[phase].map(m=>'<span>'+showMove(m)+'</span>').join(' ')+'</code>'+
   '<canvas aria-label="Cubo 3D paso a paso"></canvas><div id="turnText" aria-live="polite"></div>'+
   '<div class="studyRow">'+button('prevTurn','Deshacer giro')+button('replayTurn','Repetir giro')+button('nextTurn','Hacer giro','primary')+'</div>'+
   '<div id="studyDone" hidden><p>'+(phase===0?'Compara tu cubo con el modelo e intenta resolverlo de memoria.':phase===1?goal:'Cubo resuelto. Ya puedes repetir.')+'</p>'+
   (phase===0?button('phase','Ver solución paso a paso','primary'):phase===1&&seq[2].length?button('phase','Completar el cubo','primary'):button('mix','Probar otra mezcla','primary'))+'</div>'+
   (!phase?'<details><summary>Consultar algoritmo</summary><code>'+formula(l)+'</code><p>'+l.tip+'</p></details>':'')+
   '<div class="studyRow">'+(ids.length>1?button('prev','Anterior')+button('next',index+1===ids.length?'Volver al primero':'Siguiente caso'):'')+button('exam','Realizar examen')+'</div>'
 }
 function exam(){
  const {ids}=session
  // En sesiones breves se practican ambos tipos de pregunta para cada caso.
  const order=shuffle(ids)
  const tasks=ids.length<=3?[...order,...order]:order
  session.questions=tasks.map((id,i)=>{
   const l=sections[stage][id]
   const visual=ids.length<=3?i<ids.length:i%2===0
   if(visual){
    const describe=item=>stage===1?item.look:item.title
    const correct=describe(l)
    const others=shuffle(sections[stage].filter(item=>item!==l)).slice(0,2)
    return {id,correct,choices:shuffle([correct,...others.map(describe)])}
   }
   const gap=Math.floor(Math.random()*l.moves.length), correct=showMove(l.moves[gap])
   const choices=shuffle(['','′','2'].map(s=>l.moves[gap][0]+s))
   return {id,gap,correct,choices}
  })
  session.answers=[]
  screen='quiz'
 }
 function quiz(l,q){
  const {answers,index,questions}=session
  const answered=answers.length>index, chosen=answers[index]
  const prompt=q.gap==null?'<h1>¿Qué caso muestra el dibujo?</h1>':
   '<h1>¿Qué giro falta?</h1><p>'+label(l)+'</p><code>'+l.moves.map((m,i)=>i===q.gap?'[ ? ]':showMove(m)).join(' ')+'</code>'
  return prompt+'<div class="choices">'+q.choices.map((c,i)=>answered?
   '<div class="'+(c===q.correct?'right':c===chosen?'wrong':'')+'">'+(c===q.correct?'Correcta · ':c===chosen?'Tu respuesta · ':'')+c+'</div>':button('pick'+i,c)).join('')+'</div>'+
   (answered?'<div role="status"><b>'+(chosen===q.correct?'¡Correcto!':'Repasa este caso')+'</b><p>'+l.look+'</p><code>'+formula(l)+'</code></div>'+
    button('continue',index+1===questions.length?'Ver resultado':'Siguiente pregunta','primary'):'')
 }
 function misses(){
  return [...new Set(session.questions.filter((q,i)=>q.correct!==session.answers[i]).map(q=>q.id))]
 }
 function result(list){
  const {questions,answers}=session
  const score=questions.filter((q,i)=>answers[i]===q.correct).length
  const errors=misses()
  return '<div class="studyPanel card"><span class="eyebrow">'+names[stage]+' · RESULTADO</span><h1>'+score+' de '+questions.length+' aciertos</h1>'+
   (errors.length?'<p>Vuelve a practicar estos casos.</p>'+errors.map(id=>'<div class="mistake">'+Diagrams.diagram(list[id])+'<div>'+label(list[id])+'<code>'+formula(list[id])+'</code></div></div>').join(''):'<p>¡Dominaste todos los casos de esta sesión!</p>')+
   '<div class="studyRow">'+(errors.length?button('retry','Estudiar mis errores','primary'):'')+button('exam','Repetir examen')+button('home','Terminar')+'</div></div>'
 }
 function stop(){
  cancelAnimationFrame(frame)
  viewer?.resize.disconnect()
  viewer=null
 }
 function setupTurns(l){
  const {variant=0,phase=0}=session
  const seq=drill(l,variant), moves=seq[phase]
  const initial=Cube.apply(Cube.solved(),seq.slice(0,phase).flat())
  const control=name=>host.querySelector('[data-study="'+name+'Turn"]')
  const prev=control('prev'),next=control('next'),replay=control('replay')
  viewer=new Viewer(host.querySelector('canvas'))
  function turn(delta=0,animate=false){
   cancelAnimationFrame(frame)
   const pos=session.pos=(session.pos||0)+delta
   save(key,session)
   const m=moves[pos-1], complete=pos===moves.length
   prev.disabled=replay.disabled=!pos
   next.disabled=complete
   $('studyDone').hidden=!complete
   $('studyMoves').querySelectorAll('span').forEach((el,i)=>el.classList.toggle('activeMove',i===pos-1))
   const state=Cube.apply(initial,moves.slice(0,pos))
   const undo=delta<0?Cube.invert(moves[pos]):null
   $('turnText').textContent=pos+'/'+moves.length+' · '+(undo?'Deshaz con '+showMove(undo):m?showMove(m)+' · '+desc(m):'Primer giro · '+showMove(moves[0]))
   if(!animate)return viewer.show(state)
   const before=Cube.apply(initial,moves.slice(0,pos-1)),start=performance.now()
   function draw(now){
    const t=Math.min(1,(now-start)/(m.endsWith('2')?1100:750))
    if(t>=1)return viewer.show(state)
    viewer.show(before,m,t*t*(3-2*t))
    frame=requestAnimationFrame(draw)
   }
   frame=requestAnimationFrame(draw)
  }
  prev.onclick=()=>turn(-1)
  replay.onclick=()=>turn(0,true)
  next.onclick=()=>turn(1,true)
  turn()
 }
 function render(lastAction){
  stop()
  const list=sections[stage]
  let html=''
  if(screen!=='home'&&screen!=='result')html=button('home',icon('left')+'Etapas','')
  if(screen==='home')html+=menu()
  else if(screen==='choose')html+=choose(list)
  else if(screen==='result')html+=result(list)
  else{
   const {index,ids,questions}=session
   const q=questions[index], l=list[q?q.id:ids[index]]
   html+='<div class="studyPanel card tone'+stage+'"><b>'+names[stage]+' · '+progress()+'</b>'+
    '<progress value="'+(q?session.answers.length:index+1)+'" max="'+(q?questions.length:ids.length)+'"></progress>'+
    '<div class="studyBody"><div class="studyPicture">'+Diagrams.diagram(l)+'<small>Amarillo arriba · F al frente<br>Gris = cualquier color</small></div>'+
    '<div>'+(q?quiz(l,q):card(l))+'</div></div></div>'
  }
  host.innerHTML=html
  if(screen==='cards'){
   setupTurns(list[session.ids[session.index]])
   if(['mix','again','phase'].includes(lastAction))host.querySelector('h2').scrollIntoView({block:'center'})
  }
  save(key,screen==='result'?null:session)
  host.focus({preventScroll:true})
  if(screen==='quiz'&&session.answers.length>session.index){
   host.querySelector('[role=status]').scrollIntoView({block:'nearest'})
  }else if(!['mix','again','phase'].includes(lastAction)&&host.getBoundingClientRect().top<0)host.scrollIntoView()
 }
 host.onclick=e=>{
  const action=e.target.closest('button')?.dataset.study
  if(!action||action.endsWith('Turn'))return
  if(action==='home'){
   if(screen==='result')session=null
   screen='home'
  }else if(action.startsWith('stage')){
   stage=Number(action.slice(5))
   screen='choose'
  }else if(action==='resume'){
   stage=session.stage
   screen=session.questions.length?'quiz':'cards'
  }else if(action==='start'||action==='test'){
   const scope=$('scope').value
   return start(sections[stage].flatMap((l,i)=>scope==='all'||scope==='g'+l.group||scope===String(i)?[i]:[]),action==='test')
  }else if(['next','prev','again','mix','phase'].includes(action)){
   const n=session.ids.length
   if(action==='next'||action==='prev'){
    session.index=(session.index+(action==='next'?1:n-1))%n
    session.variant=0
   }
   if(action==='mix')session.variant=((session.variant||0)+1)%4
   session.phase=action==='phase'?(session.phase||0)+1:0
   session.pos=0
  }
  else if(action==='retry')return start(misses())
  else if(action==='exam'){exam();session.index=0}
  else if(action.startsWith('pick'))session.answers.push(session.questions[session.index].choices[Number(action.slice(4))])
  else if(action==='continue'&&++session.index===session.questions.length)screen='result'
  render(action)
 }
 return {render,stop}
})()
