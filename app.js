const $=id=>document.getElementById(id)
const paths={
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 target:'M21 12A9 9 0 1 1 12 3M17 12A5 5 0 1 1 12 7M12 12L21 3M17 7V3L20 1V4H23L20 7Z',
 timer:'M20 14A8 8 0 1 1 4 14A8 8 0 1 1 20 14M10 2H14M12 6V2M18 8L20 6M12 14L15 10',
 notation:'M4 3H20V21H4Q2 21 2 19V5Q2 3 4 3M3 17H20M7 8H15M7 12H12',
 box:'M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22',
 center:'M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M2 12H7M17 12H22M12 2V7M12 17V22',
 expand:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',
 drag:'M9 7L12 4L15 7M12 4V20M9 17L12 20L15 17M7 9L4 12L7 15M4 12H20M17 9L20 12L17 15',
 restart:'M3 11A9 9 0 1 1 5 18M3 4V11H10',
 prev:'M5 5V19M19 5L9 12L19 19Z',next:'M19 5V19M5 5L15 12L5 19Z',
 play:'M6 4L20 12L6 20Z',pause:'M6 5H9V19H6ZM15 5H18V19H15Z',
 eye:'M1 12Q12 -4 23 12Q12 28 1 12ZM15.5 12A3.5 3.5 0 1 1 8.5 12A3.5 3.5 0 1 1 15.5 12',
 layers:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17',
 bulb:'M9 17C9 14 5 13 5 9A7 7 0 1 1 19 9C19 13 15 14 15 17ZM10 21H14',
 external:'M14 3H21V10M21 3L11 13M10 5H4V20H19V14',
 left:'M14 5L7 12L14 19',right:'M10 5L17 12L10 19',down:'M5 9L12 16L19 9',up:'M5 15L12 8L19 15',
 check:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M8 12L11 15L16 9',
 sound:'M4 10V14M8 6V18M12 3V21M16 7V17M20 10V14'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="'+(['prev','next','play','pause'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('ca3.'+key))??fallback}catch{return fallback}}
const save=(key,value)=>{try{localStorage.setItem('ca3.'+key,JSON.stringify(value))}catch{}}
const done=new Set(read('learned',[]))
const dialog=$('notationHelp')
const names={U:'Superior',F:'Frontal',R:'Derecha',L:'Izquierda',B:'Trasera',D:'Inferior',M:'Central vertical'}
const desc=m=>names[m[0]]+' · '+(m.endsWith('2')?'media vuelta (180°)':m.endsWith("'")?'90° en sentido antihorario':'90° en sentido horario')
const minute=n=>[Math.floor(n/60),Math.floor(n%60)].map(x=>String(x).padStart(2,'0')).join(':')
const showMove=m=>m.replace("'","′")
const fill=e=>e.style.setProperty('--fill',100*e.value/e.max+'%')
const guideDemo=new Demonstration($('guideDemo'),true)
const courseDemo=new Demonstration($('courseDemo'))
$('letters').innerHTML=Object.entries(names).map(([m,n])=>'<span><b>'+m+'</b>'+n+'</span>').join('')
$('notation').onclick=()=>dialog.showModal()
$('close').onclick=()=>dialog.close()
function mini(i){
 let out='<svg class="mini" viewBox="0 0 48 50" aria-hidden="true">'
 const gray='#d6ddeb'
 for(let face=0;face<3;face++){
  const tr=['matrix(1 .5 -1 .5 24 2)','matrix(1 .5 0 1 3 14)','matrix(1 -.5 0 1 24 24.5)'][face]
  out+='<g transform="'+tr+'">'
  for(let j=0;j<9;j++){
   let col=face===0?'#ffcf29':face===1?'#4975f5':'#ff6057'
   if(i===0)col=face===0&&[1,3,4,5,7].includes(j)?'#fff':face===0?'#a2afc5':j===1||j===4?col:gray
   if(i===1&&(face===0||j<3))col=gray
   if(i===2&&face!==0)col=gray
   out+='<rect x="'+(j%3*7)+'" y="'+Math.floor(j/3)*7+'" width="6.35" height="6.35" rx="1" fill="'+col+'" stroke="#71809f" stroke-width=".45"/>'
  }
  out+='</g>'
 }
 return out+'</svg>'
}
function selectCase(l,pos=0){
 current=l;step=Math.min(pos,l.moves.length)
 $('detail').scrollTop=0
 states=[l.start]
 for(const m of l.moves)states.push(Cube.apply(states.at(-1),m))
 
 
 $('stamp').textContent='Cuby · Desde '+minute(l.time)
 $('video').href='https://www.youtube.com/watch?v=-kx3VYHEiGg&t='+l.time+'s'
 
 $('caseNo').textContent=stages[stage][0]+' · Caso '+(lists[stage].indexOf(l)+1)+' de '+lists[stage].length
 $('caseTitle').textContent=l.title
 $('tip').textContent=l.tip
 $('alg').innerHTML=l.moves.map((m,i)=>'<button data-move="'+i+'" title="'+desc(m)+'">'+showMove(m)+'</button>').join('')
 refresh();markCurrent()
}
function nextInstruction(){
 if(stage===0)return current.extract?'Busca otra vez la arista, ahora en la capa superior.':'Comprueba el blanco abajo y el color lateral con su centro. Busca otra arista o pasa a F2L si tienes las cuatro.'
 if(stage===1)return 'Comprueba la pareja entre F y R. Si coincide, busca el siguiente hueco y elige su caso.'
 if(stage===2)return current.group===0?'¿Ya ves la cruz? Compara las esquinas amarillas. Si falta una arista, revisa el patrón otra vez.':'Comprueba que toda la cara superior sea amarilla. Si lo es, continúa con PLL.'
 if(current.id===21)return 'Localiza la pareja recién creada y ponla al frente. Ahora elige «Una pareja».'
 if(current.id===22)return 'Alinea las esquinas con los centros usando U. Si faltan aristas, compara las flechas de los cuatro casos.'
 return 'Verifica las seis caras. Si la capa superior solo está desfasada, gira U hasta alinear los lados.'
}
function refresh(animate=true){
 const l=current,m=l.moves[step],n=l.moves.length
 remember()
 $('done').innerHTML=icon('check')+(done.has(l.id)?'Aprendido':'Marcar aprendido')
 $('done').setAttribute('aria-pressed',done.has(l.id))
 $('figure').innerHTML=diagram(l,rotation)+'<small>Inicio</small>'
 guideDemo.load(states,l.moves,step,{autoplay:animate})
 $('look').textContent=!m?nextInstruction():step===0?caseText(l):'El dibujo muestra el inicio. Sigue la capa iluminada en el cubo 3D. Para retroceder, haz '+showMove(Cube.invert(l.moves[step-1]))+' en tu cubo.'
 $('counter').textContent=step+' de '+n+' giros'
 Array.from($('alg').children).forEach((b,i)=>{b.className=i===step?'now':i<step?'past':'';b.setAttribute('aria-current',i===step?'step':'false')})
 $('hint').innerHTML=m?'<b>'+showMove(m)+'</b><span>'+desc(m)+(m[0]==='M'?'<small>Por el frente, '+(m==="M'"?'hacia arriba':m==='M2'?'media vuelta':'hacia abajo')+'</small>':'<small>Mira la cara indicada para leer el giro.</small>')+'</span>':icon('check')+'Secuencia completa'
 $('prev').disabled=step===0
 $('restart').disabled=step===0
 $('next').innerHTML=m?'Hecho '+showMove(m)+icon('right'):stage===1?'Otro par':stage===2&&l.group===1?'Ver PLL':stage===3&&l.id>=23?'Listo':'Ver casos'
}

// Guía de consulta. Los colores representan posiciones relativas.
const {diagram}=Diagrams, lists=Guide.lists
const progress=read('physical',{stage:0,ids:[],steps:[],slots:[]})
let page='guia',stage=progress.stage,current,step,states=[],family=null
const rotation=0
const titles=['Cruz blanca','Primeras dos capas','Orientación de la última capa','Permutación de la última capa']
const explanations=[
 'Deja el centro blanco abajo. Busca una arista blanca y elige el dibujo que más se parezca. Repite con las cuatro.',
 'Busca la esquina blanca y la arista de los mismos colores. Coloca su hueco entre el frente y la derecha.',
 'Deja el amarillo arriba. Gira el cubo entero hasta que el patrón coincida. El borde marcado con F mira hacia ti.',
 'Con el amarillo arriba, compara los laterales. Las flechas indican adónde va cada arista.'
]
const families=[
 ['Colores distintos','Blanco de lado. Las dos piezas muestran colores distintos arriba.'],
 ['Colores iguales','Blanco de lado. Las dos piezas muestran el mismo color arriba.'],
 ['Blanco arriba','Ambas piezas arriba. El blanco de la esquina mira hacia arriba.'],
 ['Arista en el hueco','La esquina está arriba y la arista está entre los dos centros.'],
 ['Esquina en la base','La esquina ya está abajo y la arista sigue arriba.'],
 ['Las dos en el hueco','La pareja está en su sitio, pero alguna pieza está girada.']
]
const headings=[
 [['¿Dónde está tu arista?','El azul representa el color del frente. Ignora los cuadros grises.']],
 [],
 [['1. Forma la cruz amarilla','Solo importan las aristas. Si ya ves la cruz, pasa al segundo paso.'],['2. Orienta las esquinas','Fíjate también en los amarillos de los costados.']],
 [['1. Coloca las esquinas','Dos esquinas del mismo color en un lado forman una pareja. Si tienes cuatro parejas, sigue abajo.'],['2. Permuta las aristas','Gira la capa de arriba hasta alinear las esquinas con sus centros. Compara las flechas.']]
]
function caseText(l){
 if(l.stage!==1)return l.look
 const face={F:'al frente',R:'a la derecha',U:'arriba',D:'abajo'}[l.d.face]
 const where={frente:'al frente',fondo:'al fondo',izquierda:'a la izquierda',derecha:'a la derecha',ranura:'en el hueco'}[l.d.location]
 return 'Blanco '+face+'. La arista está '+where+'. Su color '+(l.d.free?'superior':'frontal')+' coincide con el centro '+(l.d.color==='F'?'del frente.':'de la derecha.')
}
function remember(){
 progress.stage=stage;progress.ids[stage]=current.id;progress.steps[stage]=step
 save('physical',progress)
}
function tile(l,group=false){
 const title=group?families[l.group][0]:l.title
 const sub=group?families[l.group][1]:l.stage===1?l.sub.replace('· F ','· Azul ').replace('· R ','· Rojo '):l.sub
 return '<button class="case" '+(group?'data-family="'+l.group+'"':'data-case="'+l.id+'"')+'>'+
  '<div class="picture">'+diagram(l)+'</div><strong>'+title+'</strong><small>'+sub+'</small></button>'
}
function markCurrent(){
 for(const b of $('cases').querySelectorAll('[data-case]')){
  const l=lists[stage].find(t=>String(t.id)===b.dataset.case)
  b.querySelector('.learned')?.remove()
  if(done.has(l.id))b.insertAdjacentHTML('afterbegin','<span class="learned">'+icon('check')+'</span>')
  b.classList.toggle('inProgress',progress.ids[stage]===l.id&&progress.steps[stage]>0&&progress.steps[stage]<l.moves.length)
 }
}
function section(title,sub,cards){
 return '<div class="grouphead"><h2>'+title+'</h2></div><p class="groupnote">'+sub+'</p><div class="tiles">'+cards+'</div>'
}
function gallery(){
 $('cases').dataset.stage=stage
 if(stage===1){
  if(family===null){
   $('cases').innerHTML=section('¿Cómo están las dos piezas?','El azul indica el frente y el rojo la derecha. Compara las posiciones aunque tu par sea de otros colores.',families.map((f,i)=>tile(lists[1].find(l=>l.group===i),true)).join(''))+
   '<details class="otherSlot"><summary>¿Una pieza está en otro hueco?</summary><p>Coloca ese hueco delante a la derecha. Si la otra pieza está arriba, apártala de la cara derecha con U. Haz R U R′ y vuelve a buscar la pareja.</p></details>'
  }else{
   const how=family===4?'Gira la capa superior hasta que la arista quede arriba al frente.':family===5?'Compara la orientación de cada color con los dos centros.':'Gira la capa superior hasta que la esquina quede justo encima del hueco.'
   $('cases').innerHTML='<button class="familyBack" id="allPairs">'+icon('left')+'Ver los seis grupos</button>'+section(families[family][0],how+' El azul representa el frente y el rojo la derecha.',lists[1].filter(l=>l.group===family).map(l=>tile(l)).join(''))
  }
 }else{
  $('cases').innerHTML=headings[stage].map(([title,note],i)=>section(title,note,lists[stage].filter(l=>(l.group||0)===i).map(l=>tile(l)).join(''))).join('')
 }
 markCurrent()
 const last=lists[stage].find(l=>l.id===progress.ids[stage])
 const n=progress.steps[stage]
 $('prep').hidden=!last||!n||n>=last.moves.length
 if(!$('prep').hidden)$('prep').innerHTML='<button id="resume">'+icon('play')+'Continuar con '+last.title+' · '+n+' de '+last.moves.length+' giros</button>'
}
function changeStage(i){
 stage=i;family=null;progress.stage=i;save('physical',progress)
 $('stages').innerHTML=stages.map(([key,name],n)=>'<button data-stage="'+n+'" aria-pressed="'+(n===stage)+'">'+mini(n)+'<span><small>0'+(n+1)+' · '+key+'</small><b>'+name+'</b></span></button>').join('')
 $('title').textContent=titles[stage];$('intro').textContent=explanations[stage]
 $('advance').innerHTML=['Seguir con F2L','Seguir con OLL','Seguir con PLL','Volver a la cruz blanca'][stage]+icon('right')
 gallery();window.scrollTo(0,0)
}
function openCase(l){
 selectCase(l,progress.ids[stage]===l.id&&progress.steps[stage]<l.moves.length?progress.steps[stage]:0)
 $('detail').querySelector('details').open=false
 $('detail').showModal();$('detail').scrollTop=0
 guideDemo.viewer.draw()
}
$('detail').onclose=()=>{if($('detail').open)return;guideDemo.stop();if(page==='guia')gallery()}
$('detail').onclick=e=>{if(e.target===$('detail')&&!e.target.matches(':hover'))$('detail').close()}
$('closeCase').onclick=$('compare').onclick=()=>$('detail').close()
$('stages').onclick=e=>{
 const b=e.target.closest('[data-stage]');if(b)changeStage(+b.dataset.stage)
}
$('advance').onclick=()=>changeStage((stage+1)%4)
$('prep').onclick=()=>openCase(lists[stage].find(l=>l.id===progress.ids[stage]))
$('cases').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.case!=null)return openCase(lists[stage].find(l=>String(l.id)===b.dataset.case))
 if(b.dataset.family!=null||b.id==='allPairs'){
  family=b.id==='allPairs'?null:+b.dataset.family
  gallery();$('title').scrollIntoView({block:'start'})
 }
}
$('next').onclick=()=>{
 if(step<current.moves.length){step++;refresh();return}
 if(stage===1)family=null
 $('detail').close()
 if(stage===2&&current.group===1)changeStage(3)
 else if(stage===2||stage===3&&current.id===22)requestAnimationFrame(()=>$('cases').querySelectorAll('.grouphead')[1]?.scrollIntoView())
 else window.scrollTo(0,0)
}
$('prev').onclick=()=>{if(step){step--;refresh(false)}}
$('restart').onclick=()=>{step=0;refresh()}
$('alg').onclick=e=>{if(e.target.dataset.move!=null){step=+e.target.dataset.move;refresh()}}
$('done').onclick=()=>{
 if(done.has(current.id))done.delete(current.id);else done.add(current.id)
 save('learned',[...done]);markCurrent()
 $('done').innerHTML=icon('check')+(done.has(current.id)?'Aprendido':'Marcar aprendido')
 $('done').setAttribute('aria-pressed',done.has(current.id))
}

// El estado se guarda al confirmar cada giro o bloque de la resolución.
const practice=read('course.v1',{round:0,block:0,move:0})
let blocks=Course.make(practice.round)
function renderCourse({advance=false,autoplay=true}={}){
 const {round,block,move}=practice
 const complete=block===blocks.length
 const b=blocks[Math.min(block,blocks.length-1)]
 const at=complete?b.moves.length:move
 const m=b.moves[at],front=Course.colors[b.front]
 const pos=complete?1:(block+at/b.moves.length)/blocks.length
 $('courseProgress').style.width=pos*100+'%'
 $('round').textContent='Práctica '+(round+1)
 $('courseStatus').textContent=complete?'Resolución completa':block===0?'Preparación':stages[b.lesson.stage].slice(0,2).join(' · ')
 $('courseCount').textContent=complete?'100 %':block?'Paso '+block+' de '+(blocks.length-1):'Antes de empezar'
 $('practiceTitle').textContent=complete?'¡Cubo resuelto!':b.title
 $('hold').innerHTML=complete?'':'<i style="background:#ffda24"></i> Amarillo arriba <i style="background:'+Cube.palette[Course.sides[b.front]]+'"></i> '+front[0].toUpperCase()+front.slice(1)+' al frente'
 $('directions').textContent=complete?'Ya practicaste la cruz, los cuatro pares y la última capa. La siguiente mezcla cambia los casos.':
  !m?b.goal:at===0?((block&&blocks[block-1].front!==b.front?'Sin girar las capas, trae el lado derecho al frente. ':'')+(b.lesson.stage===1?caseText(b.lesson):b.lesson.look)):
  'Haz el giro resaltado. Si retrocedes, deshaz '+showMove(b.moves[at-1])+' con '+showMove(Cube.invert(b.moves[at-1]))+'.'
 if(!b.views)b.views=b.states.map(s=>Course.local(s,b.front))
 courseDemo.load(b.views,b.moves,at,{
  autoplay,reorient:advance&&!complete&&block>0&&blocks[block-1].front!==b.front
 })
 $('practiceMoves').innerHTML=complete?'':b.moves.map((x,i)=>'<button data-at="'+i+'" class="'+(i===at?'active':i<at?'made':'')+'" aria-label="Giro '+(i+1)+' '+desc(x)+'">'+showMove(x)+'</button>').join('')
 $('practiceHint').hidden=complete
 $('practiceHint').innerHTML=m?'<strong>'+showMove(m)+'</strong><div>'+desc(m)+'<small>Giro '+(at+1)+' de '+b.moves.length+'</small></div><button class="outline" id="moveDone">Hecho '+icon('right')+'</button>':icon('check')+'Comprueba el resultado en tu cubo.'
 $('confirmStep').innerHTML=(complete?'Siguiente práctica':block===0?'Ya hice la mezcla':'Ya lo hice')+icon('right')
 $('prior').disabled=!block&&!move
 $('practiceNote').textContent=complete?'Tu avance quedó guardado.':'Copia el giro en tu cubo y pulsa «Hecho» para ver el siguiente. Usa «Antes» para comparar la posición inicial o «Repetir giro» para volver a verlo.'
 save('course.v1',practice)
}
function restartCourse(next=false){
 if(next)practice.round++
 practice.block=0;practice.move=0
 blocks=Course.make(practice.round);renderCourse();window.scrollTo(0,0)
}
$('practiceHint').onclick=e=>{
 if(e.target.closest('#moveDone')){practice.move++;renderCourse()}
}
$('practiceMoves').onclick=e=>{
 if(e.target.dataset.at!=null){practice.move=+e.target.dataset.at;renderCourse()}
}
$('confirmStep').onclick=()=>{
 if(practice.block===blocks.length)return restartCourse(true)
 practice.block++;practice.move=0
 renderCourse({advance:true});window.scrollTo(0,0)
}
$('prior').onclick=()=>{
 if(practice.move>0)practice.move--
 else if(practice.block>0){practice.block--;practice.move=blocks[practice.block].moves.length}
 renderCourse({autoplay:false})
}
$('redo').onclick=()=>$('resetCourse').showModal()
$('keepPractice').onclick=()=>$('resetCourse').close()
$('startOver').onclick=()=>{$('resetCourse').close();restartCourse()}
