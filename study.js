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
 function start(ids){
  session={stage,ids,index:0,answers:[],questions:[]}
  screen='cards'
  render()
 }
 function menu(){
  return '<span class="eyebrow">FRIDRICH REDUCIDO</span><h1>Estudio</h1><p>Elige una etapa. Intenta recordar cada secuencia antes de verla y termina con un examen.</p>'+
   (session?'<div class="resume card"><b>'+names[session.stage]+' · '+progress()+'</b>'+button('resume','Continuar','primary')+'</div>':'')+
   '<div class="studyGrid">'+sections.map((list,i)=>button('stage'+i,
    Diagrams.diagram(list[[6,0,2,4][i]])+'<span><strong>'+names[i]+'</strong>'+goals[i]+'<small>'+list.length+' casos</small></span>'+icon('right'),'card tone'+i)).join('')+'</div>'
 }
 function choose(list){
  const groups=stage===1?[...new Set(list.map(l=>l.label))]:[]
  return '<h1>'+names[stage]+'</h1><p>Elige qué estudiar. El examen solo incluirá los casos de tu selección.</p>'+
   '<div class="card studyPanel"><label for="scope">Contenido de la sesión</label><select id="scope">'+
   '<option value="all">Etapa completa · '+list.length+' casos</option>'+
   (groups.length?'<optgroup label="Familias de F2L">'+groups.map((g,i)=>'<option value="g'+i+'">'+g+' ('+list.filter(l=>l.group===i).length+')</option>').join('')+'</optgroup>':'')+
   '<optgroup label="Caso individual">'+list.map((l,i)=>'<option value="'+i+'">'+label(l)+'</option>').join('')+'</optgroup></select>'+
   (session?'<p>Al empezar, se reemplazará tu sesión pendiente de '+names[session.stage]+'.</p>':'')+button('start','Empezar a estudiar','primary')+'</div>'
 }
 function progress(){
  const {index,ids,questions,answers}=session
  return questions.length?'Examen · '+answers.length+' de '+questions.length+' respuestas':'Ficha '+(index+1)+' de '+ids.length
 }
 function card(l){
  const {index,ids}=session
  return '<h1>'+label(l)+'</h1><p>'+l.look+'</p><details id="solution"><summary>Ver algoritmo y probar los giros</summary>'+
   '<code>'+formula(l)+'</code><p>'+l.tip+'</p><canvas aria-label="Cubo en tres dimensiones"></canvas>'+
   '<div id="turnText" aria-live="polite"></div><div class="studyRow">'+button('prevTurn','Giro anterior')+button('nextTurn','Hacer giro','primary')+'</div></details>'+
   '<div class="studyRow">'+(index?button('prev','Ficha anterior'):'')+button('next',index+1===ids.length?'Iniciar examen':'Siguiente ficha','primary')+'</div>'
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
  const canvas=host.querySelector('canvas')
  const prev=host.querySelector('[data-study="prevTurn"]'),next=host.querySelector('[data-study="nextTurn"]')
  let pos=0
  viewer=new Viewer(canvas)
  function turn(delta){
   cancelAnimationFrame(frame)
   pos+=delta
   const m=l.moves[pos-1]
   prev.disabled=!pos
   next.disabled=pos===l.moves.length
   $('turnText').textContent=pos?pos+'/'+l.moves.length+' · '+showMove(m)+' · '+desc(m):'Posición inicial'
   const state=Cube.apply(l.start,l.moves.slice(0,pos))
   if(delta!==1)return viewer.show(state)
   const before=Cube.apply(l.start,l.moves.slice(0,pos-1)),start=performance.now()
   function draw(now){
    const t=Math.min(1,(now-start)/(m.endsWith('2')?1100:750))
    if(t>=1)return viewer.show(state)
    viewer.show(before,m,t*t*(3-2*t))
    frame=requestAnimationFrame(draw)
   }
   frame=requestAnimationFrame(draw)
  }
  prev.onclick=()=>turn(-1)
  next.onclick=()=>turn(1)
  turn(0)
 }
 function render(){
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
  if(screen==='cards')setupTurns(list[session.ids[session.index]])
  save(key,screen==='result'?null:session)
  host.focus({preventScroll:true})
  if(screen==='quiz'&&session.answers.length>session.index){
   host.querySelector('[role=status]').scrollIntoView({block:'nearest'})
  }else if(host.getBoundingClientRect().top<0)host.scrollIntoView()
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
  }else if(action==='start'){
   const scope=$('scope').value
   return start(sections[stage].flatMap((l,i)=>scope==='all'||scope==='g'+l.group||scope===String(i)?[i]:[]))
  }else if(action==='prev')session.index--
  else if(action==='next'&&session.index+1<session.ids.length)session.index++
  else if(action==='retry')return start(misses())
  else if(action==='next'||action==='exam'){exam();session.index=0}
  else if(action.startsWith('pick'))session.answers.push(session.questions[session.index].choices[Number(action.slice(4))])
  else if(action==='continue'&&++session.index===session.questions.length)screen='result'
  render()
 }
 return {render,stop}
})()
