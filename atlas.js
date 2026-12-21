const Atlas=(()=>{
 const [cross,pairs,oll,pll]=Guide.lists
 const advanced=[['Cruz blanca',cross],['F2L · Primeras dos capas',pairs],['OLL · Orientación',oll],['PLL · Permutación',pll]]
 const beginners=Beginner.lessons.slice(1).map(({title,cases},index)=>{
  const basic=index+1,white=basic<3
  return [title+(white?' · Blanco arriba':' · Amarillo arriba'),cases.map(([title,alg,look],j)=>{
   const home=[null,'0,1,1','1,1,1',j?'-1,0,1':'1,0,1'][basic]
   const start=Cube.apply(white?Beginner.white:Cube.solved(),Cube.inverse(alg))
   return {title,look,home,start,basic,stage:white?0:basic===3?1:2,moves:Cube.tokens(alg)}
  })]
 })
 let sections,filter=-1
 const moves=l=>'<code>'+l.moves.map(showMove).join(' ')+'</code>'
 const title=l=>l.number?'#'+l.number+' · '+l.title:l.title
 const count=items=>items.reduce((n,[,list])=>n+list.length,0)
 function draw(){
  $('filters').innerHTML=['Todos ('+count(sections)+')',...sections.map(([name])=>name.split(' · ')[0])].map((name,i)=>
   '<button aria-pressed="'+(filter===i-1)+'">'+name+'</button>').join('')
  $('sheet').innerHTML=sections.map(([name,list],i)=>{
   if(filter!==-1&&filter!==i)return ''
   let previous
   const rows=list.map((l,j)=>{
    let divider=''
    if(l.label&&previous!==l.label){
     previous=l.label
     divider='<h3>'+previous+'</h3>'
    }
    return divider+'<button class="formula" data-group="'+i+'" data-index="'+j+'">'+Diagrams.diagram(l)+
     '<span><b>'+title(l)+'</b>'+moves(l)+'</span></button>'
   }).join('')
   return '<section class="batch tone'+lStage(list)+'"><h2>'+name+' <small>'+list.length+'</small></h2><div class="formulas">'+rows+'</div></section>'
  }).join('')
 }
 function lStage(list){return list[0].stage}
 $('filters').onclick=e=>{
  if(!e.target.matches('button'))return
  filter=Array.from(e.currentTarget.children).indexOf(e.target)-1
  draw()
  $('filters').children[filter+1].focus({preventScroll:true})
 }
 $('sheet').onclick=e=>{
  const b=e.target.closest('.formula')
  if(!b)return
  const l=sections[b.dataset.group][1][b.dataset.index]
  $('zoomTitle').textContent=title(l)
  $('zoomBody').innerHTML=Diagrams.diagram(l)+moves(l)+'<p>'+(l.number?caseText(l):l.look)+'</p>'+(l.tip?'<p>'+l.tip+'</p>':'')
  $('zoom').showModal()
 }
 $('zoom').querySelector('button').onclick=()=>$('zoom').close()
 $('zoom').onclick=e=>{if(e.target===$('zoom')&&!e.target.matches(':hover'))$('zoom').close()}
 function open(basic){
  sections=basic?beginners:advanced
  filter=-1
  $('atlasTitle').textContent=basic?'Algoritmos para principiantes':'Algoritmos de Fridrich reducido'
  document.querySelector('.atlasNote').textContent=(basic?'Blanco arriba en las dos primeras etapas. Después, amarillo arriba.':'Amarillo arriba.')+' F al frente · Gris = cualquier color. Toca un caso para ampliarlo.'
  draw()
 }
 return {open}
})()
