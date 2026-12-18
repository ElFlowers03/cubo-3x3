// Las vistas previas tienen su propio reloj. Solo «Hecho» cambia el progreso.
class Demonstration {
 constructor(host,sequence=false){
  this.host=host
  this.sequence=sequence
  host.innerHTML='<div class="demoScene"><div class="demoHeader"><span class="demoBadge"></span><span class="demoStatus"></span></div>'+
   '<canvas role="img" aria-label="Demostración del giro en tres dimensiones"></canvas>'+
   '<div class="demoCaption"></div></div>'+
   '<div class="demoControls"><button class="before" title="Ver el cubo antes del giro">'+icon('prev')+'Antes</button>'+
   '<button class="replay">'+icon('restart')+'Repetir giro</button>'+
   '<select aria-label="Velocidad de animación"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></div>'+
   (sequence?'<div class="sequenceActions"><button class="sequence"></button><button class="return" hidden>Volver a mi giro</button></div>':'')
  const el=q=>host.querySelector(q)
  this.viewer=new Viewer(el('canvas'))
  this.status=el('.demoStatus')
  this.badge=el('.demoBadge')
  this.caption=el('.demoCaption')
  this.before=el('.before')
  this.replay=el('.replay')
  this.speed=el('select')
  this.speed.value=String(read('demoSpeed',1))
  this.speed.onchange=()=>{
   save('demoSpeed',Number(this.speed.value))
   if(!this.full)this.single()
  }
  this.before.onclick=()=>this.single(false)
  this.replay.onclick=()=>this.single()
  if(sequence){
   this.all=el('.sequence')
   this.back=el('.return')
   this.back.onclick=()=>this.single(false)
   this.all.onclick=()=>{
    if(!this.full||this.finished){this.play(0,true);return}
    this.paused=!this.paused
    if(this.paused)cancelAnimationFrame(this.frame)
    else this.schedule()
    this.sequenceControls()
   }
  }
 }
 stop(){
  cancelAnimationFrame(this.frame)
  this.paused=false
  this.full=false
  this.finished=false
  this.host.removeAttribute('data-phase')
  if(this.sequence)this.sequenceControls()
 }
 sequenceControls(){
  const playing=this.full&&!this.finished
  this.back.hidden=!this.full
  this.all.innerHTML=icon(playing&&!this.paused?'pause':'play')+(playing?(this.paused?'Continuar':'Pausar'):'Ver secuencia')
  this.host.classList.toggle('playingAll',this.full)
  // Se separa la secuencia de muestra del giro pendiente en el cubo físico.
  $('next').disabled=this.full
  $('prev').disabled=this.full||!this.confirmed
  $('restart').disabled=this.full||!this.confirmed
  $('hint').hidden=this.full
  $('counter').textContent=this.full?'Demostración':(this.confirmed||0)+' de '+(this.moves?.length||0)+' giros'
  document.querySelectorAll('#alg button').forEach((b,i)=>b.classList.toggle('watching',playing&&i===this.index))
 }
 load(states,moves,index,{reorient=false,autoplay=true}={}){
  this.states=states
  this.moves=moves
  this.confirmed=index
  this.speed.value=String(read('demoSpeed',1))
  this.single(autoplay,reorient)
 }
 single(autoplay=true,reorient=false){
  this.stop()
  const i=this.confirmed
  this.before.disabled=this.replay.disabled=i===this.moves.length
  if(!this.moves[i]){
   this.viewer.show(this.states[i])
   this.label('✓','Secuencia completa','Comprueba el resultado en tu cubo.','complete')
   return
  }
  if(autoplay)this.play(i,false,reorient)
  else{
   this.viewer.show(this.states[i])
   this.label(showMove(this.moves[i]),'Antes del giro','Pulsa «Repetir giro» para verlo de nuevo.','before')
  }
 }
 label(badge,status,caption,phase){
  if(this.host.dataset.phase===phase&&this.badge.textContent===badge&&this.status.textContent===status)return
  this.host.dataset.phase=phase
  this.badge.textContent=badge
  this.status.textContent=status
  this.caption.textContent=caption
  this.viewer.canvas.setAttribute('aria-label',[badge,status,caption].join('. '))
 }
 play(i,full,reorient=false){
  cancelAnimationFrame(this.frame)
  this.index=i
  this.full=full
  this.finished=this.paused=false
  this.reorient=reorient
  this.elapsed=0
  if(this.sequence)this.sequenceControls()
  this.draw()
  this.schedule()
 }
 schedule(){
  this.last=performance.now()
  const tick=now=>{
   if(this.paused)return
   this.elapsed+=Math.min(100,Math.max(0,now-this.last))*Number(this.speed.value)
   this.last=now
   if(this.draw())this.frame=requestAnimationFrame(tick)
  }
  this.frame=requestAnimationFrame(tick)
 }
 draw(){
  const i=this.index,m=this.moves[i],state=this.states[i],v=this.viewer
  const ease=t=>t*t*(3-2*t)
  let t=this.elapsed
  // El nuevo frente es el lado derecho anterior. Se parte de la vista
  // anterior y se gira el conjunto sin modificar ninguna pegatina.
  if(this.reorient){
   if(t<1500){
    const s=ease(Math.min(1,Math.max(0,(t-300)/1050)))
    v.show(state,null,0,(1-s)*Math.PI/2)
    this.label('↶','Cambia el frente','Trae el lado derecho hacia ti. Mantén el amarillo arriba.','orient')
    return true
   }
   t-=1500
  }
  const hold=this.full?300:580
  const duration=m.endsWith('2')?1450:1050
  const status=this.full?'Secuencia · '+(i+1)+' de '+this.moves.length:'Giro '+(i+1)+' de '+this.moves.length
  const move=showMove(m)
  if(t<hold){
   v.show(state,m,0)
   this.label(move,status,'Observa la capa resaltada.','ready')
  }else if(t<hold+duration){
   v.show(state,m,ease((t-hold)/duration))
   this.label(move,status,desc(m),'turn')
  }else{
   v.show(this.states[i+1])
   if(!this.full){
    this.label(move,'Después de '+move,'Haz el giro en tu cubo y pulsa «Hecho».','after')
    return false
   }
   if(i+1===this.moves.length){
    this.finished=true
    this.label('✓','Fin de la demostración','Tu avance se conserva.','end')
    this.sequenceControls()
    return false
   }
   if(t>=hold+duration+450){
    this.index++
    this.elapsed=0
    this.sequenceControls()
   }
  }
  return true
 }
}
