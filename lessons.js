const stages=[
 ['Cross','Cruz blanca','Alinea las cuatro aristas blancas con sus centros.'],
 ['F2L','Primeras dos capas','Forma las cuatro parejas de esquina y arista, una por una.'],
 ['OLL','Orientación final','Orienta primero las aristas y después las esquinas amarillas.'],
 ['PLL','Permutación final','Coloca las esquinas y luego intercambia las aristas.']
]
const lessons=(()=>{
 const fish="R U R' U R U2 R'", corners="L' B L' F2 L B' L' F2 L2"
 const line="F R U R' U' F'", elbow="F U R U' R' F'"
 const rows=[
 [0,'La cruz blanca',122,"U F2 U R2",'Deja el centro blanco abajo y el azul al frente. Busca las dos aristas con blanco arriba. La azul está a la derecha y la roja a la izquierda.','Con U, alinea la azul y bájala con F2. Repite con la roja. Mira la base y comprueba que cada color lateral coincida con su centro.'],
 [0,'Arista de lado',122,"R' F R",'La arista blanca y azul está arriba a la derecha, con el blanco hacia la derecha. Las otras tres ya están en la base.','Abre espacio con R′, coloca la arista con F y recupera la cara derecha. Revisa la cruz desde abajo.'],
 [0,'Arista en medio',122,"F",'Busca la arista blanca y azul entre los centros azul y rojo. El blanco apunta a la derecha.','Un cuarto de vuelta frontal baja el blanco y alinea el azul. Si las cuatro aristas coinciden con sus centros, pasa a F2L.'],
 [1,'Subir la esquina',157,"R U R' U' R U R'",'La esquina blanca, azul y roja está abajo, pero torcida. Su arista está arriba a la derecha.','Usa los primeros tres giros para sacar la esquina. Separa las piezas con U′ y vuelve a insertarlas juntas.'],
 [1,'Subir la arista',157,"R U R' U' F' U F",'La arista azul y roja está invertida entre sus centros. La esquina está arriba, en la parte de atrás.','Abre el hueco con R y saca la arista con U. Cierra con R′, prepara con U′ e inserta desde el frente.'],
 [1,'Colores distintos',380,"R U R'",'Mira las dos piezas desde arriba. La esquina muestra rojo y la arista del fondo muestra azul. El blanco apunta a la derecha.','Sube la cara derecha, acerca la arista con U y baja el par con R′. La cruz debe seguir intacta.'],
 [1,'Colores distintos · espejo',380,"F' U' F",'La esquina muestra azul arriba y blanco al frente. La arista está a la izquierda con el rojo arriba.','Abre desde el frente con F′ y trae la arista con U′. Al cerrar, el par queda entre el azul y el rojo.'],
 [1,'Arista descolocada',466,"U' R U R' U R U R'",'La esquina muestra rojo y la arista azul. La arista está a la izquierda en vez de estar atrás.','Aparta la esquina y usa la cara derecha para recolocar la arista. Los últimos tres giros son la inserción de colores distintos.'],
 [1,'Colores iguales',699,"U' R U2 R' U2 R U' R'",'Tanto la esquina como la arista muestran azul arriba. El blanco queda al frente y la arista está a la izquierda.','Aparta la esquina, ocúltala al abrir la derecha y mueve la arista con U2. Recupera la esquina y coloca la pareja.'],
 [1,'Pareja ya unida',699,"U R U' R'",'Las dos piezas se tocan arriba a la derecha. Comparten una franja azul arriba y una roja en el costado.','Aleja el bloque con U para abrir su hueco sin romperlo. Regresa con U′ y baja la derecha.'],
 [1,'Blanco hacia arriba',862,"R U2 R' U' R U R'",'La esquina tiene el blanco arriba y está justo sobre su destino. La arista azul y roja queda a su derecha.','Usa R U2 R′ para cambiar la orientación de la esquina. Recoloca la pareja con U′ y termina la inserción. Repite F2L en los cuatro huecos.'],
 [2,'Cruz amarilla · punto',1003,line+' U2 '+elbow,'Ninguna de las cuatro aristas de arriba muestra amarillo. Ignora por ahora las esquinas.','Forma una L con los seis primeros giros. En este ejemplo U2 la coloca al fondo y a la izquierda. Aplica el caso de la L.'],
 [2,'Cruz amarilla · L',1003,elbow,'Dos aristas amarillas forman un ángulo. Sitúalas a la izquierda y al fondo del centro superior.','Abre el frente, ejecuta U R U′ R′ y cierra con F′. Deben quedar cuatro aristas amarillas arriba.'],
 [2,'Cruz amarilla · línea',1003,line,'Las dos aristas amarillas están en lados opuestos. Coloca la línea horizontal de izquierda a derecha.','Abre el frente y haz R U R′ U′ antes de cerrarlo. Si ya ves la cruz, pasa directamente a las esquinas.'],
 [2,'Pez hacia arriba',1110,"R U2 R' U' R U' R'",'Solo una esquina muestra amarillo arriba. Colócala al fondo a la derecha. La esquina frontal izquierda muestra amarillo hacia ti.','Empieza con R U2. Mantén el azul al frente durante toda la secuencia y comprueba el amarillo superior al terminar.'],
 [2,'Pez hacia abajo',1157,fish,'La única esquina amarilla de arriba está al frente a la izquierda. La esquina frontal derecha muestra amarillo hacia ti.','Fíjate en el doble giro de arriba casi al final. Si el pez apunta al otro lado, revisa el caso anterior.'],
 [2,'Cruz · pares opuestos',1205,fish+' '+fish,'La cruz está completa y ninguna esquina tiene amarillo arriba. Hay dos amarillos a la izquierda y dos a la derecha.','Haz el pez hacia abajo dos veces. Haz una pausa tras el séptimo giro para reconocer el pez.'],
 [2,'Cruz · pares contiguos',1205,fish+' U '+fish,'No hay esquinas orientadas. Las dos esquinas del fondo muestran amarillo hacia atrás y las delanteras hacia los lados.','Aplica el pez hacia abajo, gira U para alinear el nuevo pez y repite. Usa la vista superior para comprobar los costados.'],
 [2,'Pajarita',1245,"L' U' L U' B U' L' U' L U B'",'Dos esquinas amarillas quedan en diagonal. Una está al fondo a la izquierda y otra al frente a la derecha. Busca amarillo al frente a la izquierda.','En B imagina que miras directamente la cara trasera. Sigue con la izquierda y cierra con B′ sin cambiar el frente.'],
 [2,'Lego · lados',1310,"L F R' F' L' F R F'",'El rectángulo amarillo ocupa las dos columnas de la derecha. Las dos esquinas restantes miran hacia lados opuestos.','Coloca el saliente a la izquierda. Alterna los giros de la cara frontal mientras mueves los laterales.'],
 [2,'Lego · frente',1367,"R U2 R' B' U R U R' U' B",'El rectángulo amarillo queda al fondo y las dos esquinas delanteras tienen amarillo hacia ti.','Empieza con R U2 R′. Abre la cara trasera con B′ y ciérrala al final. Si arriba ya está todo amarillo, sigue con PLL.'],
 [3,'Conseguir una pareja',1413,corners,'Ningún lateral tiene dos esquinas superiores del mismo color. Ignora la arista entre ellas.','Aplica la secuencia una vez desde cualquier lateral. Busca la nueva pareja y colócala frente a ti antes de repetir.'],
 [3,'Completar las parejas',1479,corners,'Las dos esquinas superiores del frente tienen el mismo color. No importa si la arista central es distinta.','Mantén la pareja al frente. Al terminar, gira U si hace falta para alinear las cuatro parejas con sus centros.'],
 [3,'Permutación horaria',1562,"R' U R' U' R' U' R' U R U R2",'Coloca el lado completo al frente. Vista desde arriba, la arista del fondo debe ir a la derecha y la derecha a la izquierda.','Mantén el frente fijo como referencia. Las tres aristas rotan en sentido horario. Comprueba los cuatro laterales.'],
 [3,'Permutación antihoraria',1623,"R2 U' R' U' R U R U R U' R",'Con el lado completo al frente, la arista del fondo debe ir a la izquierda. Es el ciclo inverso al caso anterior.','Empieza por la media vuelta de la derecha. Las tres aristas cambian de posición sin alterar las esquinas.'],
 [3,'Intercambio en Z',1665,"M2 U' M2 U' M' U2 M2 U2 M' U2",'Hay dos intercambios entre lados vecinos. El frente se intercambia con la izquierda y el fondo con la derecha.','M mueve solo el corte vertical central. El último U2 ajusta la capa superior para alinearla con los centros.'],
 [3,'Intercambio en cruz',1746,"M2 U M2 U2 M2 U M2",'Las cuatro aristas deben ir al lado opuesto. La del frente va al fondo y la derecha va a la izquierda.','Puedes empezar desde cualquier lateral. Alterna M2 con U, U2 y U. Comprueba que cada cara tenga un solo color.']
 ]
 return rows.map(([stage,title,time,alg,look,tip],id)=>{
  // Construir el ejemplo desde la meta de cada fase, conservando las etapas anteriores.
  const end=stage===0?"R U2 R' F' U F L' U2 L B U B'":stage===1?"F R U R' U' F' U R U R' U R U2 R'":stage===2||title==='Conseguir una pareja'?"M2 U M2 U2 M2 U M2":''
  const moves=Cube.tokens(alg), goal=Cube.setup(end)
  const start=Cube.apply(goal,Cube.inverse(title==='Conseguir una pareja'?alg+' U '+alg:alg))
  return {id,stage,title,time,moves,look,tip,start}
 })
})()
if(typeof module!=='undefined')module.exports=lessons
