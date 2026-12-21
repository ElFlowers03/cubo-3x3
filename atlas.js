const Atlas=(()=>{
 const [cross,pairs,oll,pll]=Guide.lists
 const right="U R U' R' U' F' U F"
 function piece(title,alg,look,piece=Guide.corner,start=Cube.setup(alg)){
  return {stage:1,title,moves:Cube.tokens(alg),look,piece,start}
 }
 const corners=[
  piece('Blanco a la derecha',"R U R'",'Pon la esquina sobre su lugar, al frente a la derecha. El blanco mira a la derecha.'),
  piece('Blanco al frente',"F' U' F",'Pon la esquina sobre su lugar, al frente a la derecha. El blanco mira hacia ti.'),
  piece('Blanco arriba',"R U2 R' U' R U R'",'Pon la esquina sobre su lugar, al frente a la derecha. El blanco apunta al techo.'),
  piece('Sacar esquina',"R U R'",'Si está torcida o en el lugar equivocado, colócala abajo a la derecha del frente. Sácala, busca sus centros y vuelve a elegir un caso.',Guide.corner,lessons[3].start)
 ]
 const edges=[
  piece('Insertar a la derecha',right,'Busca arriba una arista sin amarillo. Alinea su color frontal con el centro. El color de arriba coincide con el centro derecho.',Guide.edge),
  piece('Insertar a la izquierda',"U' L' U L U F U' F'",'Alinea la arista con su centro frontal. El color de arriba coincide con el centro izquierdo.','-1,0,1'),
  piece('Sacar arista',right,'Coloca la arista invertida o incorrecta entre el frente y la derecha. Tras sacarla, alinéala con su centro y elige una inserción.',Guide.edge,Cube.apply(Cube.solved(),right+' U2 '+right))
 ]
 const groups=[
  [['Cruz blanca',cross],['Esquinas blancas',corners],['Segunda capa',edges],['Cruz amarilla',oll.slice(0,3)],['Cara amarilla',oll.slice(3)],['Ordenar esquinas',pll.slice(0,2)],['Ordenar aristas',pll.slice(2)]],
  [['Cruz blanca',cross],['F2L · Primeras dos capas',pairs],['OLL · Orientación',oll],['PLL · Permutación',pll]]
 ]
 groups[2]=groups[0]
 groups[0]=Beginner.lessons.slice(1).map(({title,cases},index)=>{
  const basic=index+1,white=basic<3
  return [title+(white?' · Blanco arriba':' · Amarillo arriba'),cases.map(([title,alg,look],j)=>{
   const home=[null,'0,1,1','1,1,1',j?'-1,0,1':'1,0,1'][basic]
   const start=Cube.apply(white?Beginner.white:Cube.solved(),Cube.inverse(alg))
   return {title,look,home,start,basic,stage:white?0:basic===3?1:2,moves:Cube.tokens(alg)}
  })]
 })
 let level=1,filter=-1
 const moves=l=>'<code>'+l.moves.map(showMove).join(' ')+'</code>'
 const title=l=>l.number?'#'+l.number+' · '+l.title:l.title
 const count=items=>items.reduce((n,[,list])=>n+list.length,0)
 function draw(){
  const sections=groups[level]
  $('variants').hidden=level===1
  $('variants').textContent=level===0?'Ver 30 variantes con amarillo arriba':'Volver a los 16 ejemplos del tutorial'
  document.querySelector('.atlasNote').textContent=(level===0?'Blanco arriba en las dos primeras etapas. Después, amarillo arriba.':'Amarillo arriba.')+' F al frente · Gris = cualquier color. Toca un caso para ampliarlo.'
  Array.from($('levels').children).forEach((b,i)=>b.setAttribute('aria-pressed',(level%2)===i))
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
 $('levels').onclick=e=>{
  if(!e.target.matches('button'))return
  location.hash=e.target===e.currentTarget.children[0]?'algoritmos-principiantes':'algoritmos'
 }
 $('filters').onclick=e=>{
  if(!e.target.matches('button'))return
  filter=Array.from(e.currentTarget.children).indexOf(e.target)-1
  draw()
  $('filters').children[filter+1].focus({preventScroll:true})
 }
 $('sheet').onclick=e=>{
  const b=e.target.closest('.formula')
  if(!b)return
  const l=groups[level][b.dataset.group][1][b.dataset.index]
  $('zoomTitle').textContent=title(l)
  $('zoomBody').innerHTML=Diagrams.diagram(l)+moves(l)+'<p>'+(l.number?caseText(l):l.look)+'</p>'+(l.tip?'<p>'+l.tip+'</p>':'')
  $('zoom').showModal()
 }
 $('zoom').querySelector('button').onclick=()=>$('zoom').close()
 $('zoom').onclick=e=>{if(e.target===$('zoom')&&!e.target.matches(':hover'))$('zoom').close()}
 $('variants').onclick=()=>{level=level===0?2:0;filter=-1;draw()}
 return {open(basic){level=basic?0:1;filter=-1;draw()}}
})()
