// Las marcas se miden con un reloj monotónico. Los registros antiguos eran
// números de milisegundos, sin fecha ni mezcla.
const Timer=(()=>{
 const old=read('times',[])
 const records=read('history.v1',old.map(ms=>({ms,date:null,sequence:''})))
 let phase='ready',start=0,frame,last=null,deleted=null,sequence=''
 const active=()=>phase==='inspect'||phase==='solve'
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 function scramble(){
  let lastAxis='',seq=[]
  for(let i=0;i<20;i++){
   const axis=pick(['UD','RL','FB'].filter(x=>x!==lastAxis))
   seq.push(pick(axis)+pick(['','′','2']));lastAxis=axis
  }
  sequence=seq.join(' ');$('scramble').textContent=sequence
 }
 function format(ms){
  if(ms==null)return '—'
  const cs=Math.round(ms/10)
  const min=Math.floor(cs/6000),s=Math.floor(cs/100)%60
  return (min?min+':':'')+String(s).padStart(min?2:1,'0')+'.'+String(cs%100).padStart(2,'0')
 }
 function stats(){
  const recent=records.slice(-5).map(x=>x.ms).sort((a,b)=>a-b)
  const avg=recent.length===5?(recent[1]+recent[2]+recent[3])/3:null
  const best=records.reduce((v,r)=>v==null?r.ms:Math.min(r.ms,v),null)
  $('attempts').textContent=records.length+(records.length===1?' intento':' intentos')
  $('metrics').innerHTML=[['Último',records.at(-1)?.ms],['Mejor',best],['Promedio de 5',avg]].map(([label,ms])=>'<div><small>'+label+'</small><b>'+format(ms)+'</b></div>').join('')
  const rows=document.createDocumentFragment()
  for(let i=records.length-1;i>=0;i--){
   const rec=records[i],item=document.createElement('div')
   item.className='result'
   item.innerHTML='<span>#'+(i+1)+'</span><b>'+format(rec.ms)+'</b><small></small><button data-delete="'+i+'" aria-label="Eliminar intento '+(i+1)+'">Eliminar</button>'
   item.querySelector('small').textContent=rec.date?new Date(rec.date).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'}):'Registro anterior'
   if(rec.sequence){
    const info=document.createElement('details')
    info.innerHTML='<summary>Ver mezcla</summary><p></p>'
    info.querySelector('p').textContent=rec.sequence
    item.append(info)
   }
   rows.append(item)
  }
  $('timeLog').replaceChildren(rows)
  if(!records.length)$('timeLog').textContent='Aquí aparecerán tus tiempos cuando termines una resolución.'
  $('undoBar').hidden=!deleted
 }
 function commit(){
  save('history.v1',records);stats()
 }
 function display(){
  $('reloj').dataset.phase=phase
  $('shuffle').disabled=active()
  $('cancelTime').hidden=phase==='ready'
  $('cancelTime').textContent=phase==='finished'?'Eliminar tiempo':'Cancelar intento'
  $('phase').textContent={ready:'Listo para inspeccionar',inspect:'Inspección · 15 segundos',solve:'Resolviendo',finished:'Tiempo guardado'}[phase]
  $('go').textContent={ready:'Iniciar inspección',inspect:'Iniciar resolución',solve:'Detener',finished:'Iniciar inspección'}[phase]
  $('timerNote').textContent={
   ready:'Pulsa Espacio para inspeccionar, de nuevo para resolver y una vez más para detener.',
   inspect:'Pulsa Espacio cuando estés listo para resolver.',
   solve:'Pulsa Espacio al terminar. Esc cancela el intento sin guardarlo.',
   finished:'La siguiente mezcla está lista. Pulsa Espacio para iniciar otra inspección.'
  }[phase]
  if(!active())$('time').textContent=phase==='finished'?format(last.ms):'0.00'
 }
 function tick(){
  const elapsed=performance.now()-start
  if(phase==='inspect'){
   $('time').textContent=format(Math.max(0,15000-elapsed))
   if(elapsed>=15000){
    $('phase').textContent='Fin de la inspección'
    $('timerNote').textContent='Pulsa Espacio para iniciar la resolución.'
    return
   }
  }else if(phase==='solve')$('time').textContent=format(elapsed)
  else return
  frame=requestAnimationFrame(tick)
 }
 function advanceTimer(){
  const now=performance.now()
  cancelAnimationFrame(frame)
  if(phase==='solve'){
   last={ms:now-start,date:Date.now(),sequence}
   records.push(last);phase='finished';commit();scramble()
  }else{
   phase=phase==='inspect'?'solve':'inspect'
   start=now;last=null
  }
  display();if(active())tick()
 }
 function cancel(){
  cancelAnimationFrame(frame);phase='ready';last=null;display()
 }
 function remove(i){
  if(i<0||i>=records.length)return
  deleted={i,rec:records.splice(i,1)[0]}
  if(last===deleted.rec)cancel()
  commit()
 }
 $('go').onclick=advanceTimer
 $('shuffle').onclick=()=>{if(!active()){cancel();scramble()}}
 $('cancelTime').onclick=()=>{if(active())cancel();else if(last)remove(records.indexOf(last))}
 $('timeLog').onclick=e=>{
  if(e.target.dataset.delete!=null)remove(+e.target.dataset.delete)
 }
 $('undoDelete').onclick=()=>{
  if(!deleted)return
  records.splice(deleted.i,0,deleted.rec);deleted=null;commit()
 }
 scramble();stats();display()
 return {active,cancel,advance:advanceTimer}
})()

function switchPage(name){
 if(page==='reloj'&&Timer.active()&&name!=='reloj'){
  if(!confirm('Si sales, se cancelará el intento actual. ¿Salir del cronómetro?')){
   history.replaceState(null,'','#reloj')
   return
  }
  Timer.cancel()
 }
 if($('detail').open)$('detail').close()
 if($('zoom').open)$('zoom').close()
 const basic=name==='algoritmos-principiantes'
 if(basic)name='algoritmos'
 $('basicAtlas').hidden=!basic&&name!=='principiantes'
 $('basicAtlas').href=basic?'#principiantes':'#algoritmos-principiantes'
 $('basicAtlas').textContent=basic?'Volver a la guía':'Algoritmos'
 if(name==='algoritmos')Atlas.open(basic)
 page=name
 const advanced=!basic&&['algoritmos','guia','estudio','practica','reloj'].includes(name)
 document.querySelector('nav').hidden=!advanced
 $('notation').hidden=!advanced
 $('levelActions').hidden=name==='inicio'
 $('inicio').hidden=name!=='inicio'
 $('principiantes').hidden=name!=='principiantes'
 document.body.dataset.level=advanced?'avanzado':name
 Beginner.enter(name)
 for(const b of document.querySelectorAll('nav button')){
  const selected=b.dataset.page===page
  $(b.dataset.page).hidden=!selected;b.classList.toggle('active',selected)
 }
 if(page==='estudio')Study.render()
 else Study.stop()
 if(page==='practica')renderCourse()
 else courseDemo.stop()
 window.scrollTo(0,0)
}
function route(){
 const hash=location.hash.slice(1)
 switchPage(hash==='avanzado'?'guia':['guia','estudio','practica','reloj','principiantes','algoritmos','algoritmos-principiantes'].includes(hash)?hash:'inicio')
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{location.hash=b.dataset.page==='guia'?'avanzado':b.dataset.page})
window.addEventListener('hashchange',route)
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches?.('input,select,textarea'))return
 if(document.querySelector('dialog[open]')&&!$('detail').open)return
 if(page==='reloj'){
  if(e.code==='Space'||e.key===' '){
   e.preventDefault();if(!e.repeat)Timer.advance()
  }else if(e.key==='Escape'&&Timer.active())Timer.cancel()
  return
 }
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
 const back=e.key==='ArrowLeft'
 if(page==='principiantes'&&!$('drill').hidden){
  e.preventDefault();if(!e.repeat)$(back?'basicPrev':'basicNext').click()
  return
 }
 const id=$('detail').open?(back?'prev':'next'):page==='practica'?(back?'prior':$('moveDone')?'moveDone':'confirmStep'):null
 if(id){e.preventDefault();if(!e.repeat)$(id).click()}
})
changeStage(stage);route()
if(location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
