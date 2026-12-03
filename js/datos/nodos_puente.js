/* Acto 1 (resto) y puente. Los (+M)/(+A) del título de un nodo solo cuentan si ninguna opción los suma. B5 = pieza H5P (desactivada) */
(function(N){var A="ACTO 1 · LA VIUDA",P="INTERLUDIO · LOS AÑOS EN LA CASONA",Z={x:6,y:20,w:46,h:66};
function a(id,t,o){o.id=id;o.titulo=t;o.acto=1;o.actoTitulo=A;o.origen=o.origen||"ficcion";N[id]=o}
function p(id,t,o){o.id=id;o.titulo=t;o.acto=1.5;o.actoTitulo=P;o.origen=o.origen||"ficcion";N[id]=o}
a("1.2a","El camino a la casona",{siguiente:"1.3a",texto:"Camino con el cartel arrugado en el bolsillo. Ensayo lo que voy a decir: que sé limpiar, que sé callar, que una casa grande no me asusta. A cada paso el discurso suena más firme y a mí me tiemblan más las manos."});
a("1.2b","La ventanilla",{siguiente:"1.3a",texto:"El empleado del banco no levanta la vista: —No se puede, señora. Sin ingresos, no hay adelanto. Salgo con el papel del rechazo en la mano. Camino a la casona sin orgullo y con prisa."});
a("1.2d","El embargo",{siguiente:"1.2e",texto:"Dejo el aviso donde está. Tres semanas después, una camioneta del banco se lleva el tractor. Adam, que ya habla de corrido, pregunta adónde se lo llevan. No tengo respuesta. A la mañana siguiente me levanto y salgo hacia la casona."});
a("1.2e","Frente a la casona",{texto:"Estoy frente al portón con las manos vacías. Nadie me llamó. Si me quedo parada mucho tiempo, alguien va a preguntar qué hago.",
 opciones:[{t:"Toco el timbre",ir:"1.3a"},{t:"Entro por la puerta de la cocina",ir:"1.2f"},{t:"Me siento a esperar en la entrada",ir:"1.2g"}]});
a("1.2f","La cocina de servicio",{alEntrar:{vinculo:1},siguiente:"B1",texto:"La puerta de la cocina está sin llave. Adentro, un androide viejo prepara té, como si esperara a alguien. Me mira sin sorpresa y me alcanza una taza. —Buenos días. Soy Misha. El señor no está. Zlatko llega esa tarde, mira la taza en mi mano y dice: —Si Misha le sirvió té, ya está contratada."});
a("1.2g","La noche afuera",{alEntrar:{vinculo:1},siguiente:"1.3b",texto:"Me siento en el escalón de la entrada, con el abrigo hasta la barbilla. Al amanecer, un androide viejo abre la puerta y me trae una taza de té sin que se la pida. —Hace frío para esperar, señora. Detrás de él aparece un joven con las manos manchadas de grasa."});
a("1.3a","La casona",{origen:"mixto",momentoClave:true,img:{archivo:"img_03_casona.webp",color:"#2A1F14",disposicion:"A",zonaTexto:Z},
 texto:"La casa es enorme, ordenada y demasiado silenciosa, como la de alguien que vive solo. Antes de que toque el timbre, la puerta se abre sola. Un androide viejo, de movimientos pausados, inclina la cabeza. —Bienvenida, señora Chapman. Me llamo Misha. En el almacén avisaron que vendría.",
 opciones:[{t:"—Gracias, Misha.",ir:"1.3b",efectos:{vinculo:1}},{t:"Paso sin mirarlo",ir:"1.3b"},{t:"—¿Hace mucho que está en esta casa?",ir:"1.3a2",efectos:{vinculo:1}}]});
a("1.3a2","La casona",{siguiente:"1.3b",texto:"—Desde antes de que el señor naciera —contesta Misha, sin dejar de sostener la puerta."});
a("1.3b","El patrón",{origen:"mixto",momentoClave:true,img:{archivo:"img_03_casona.webp",color:"#2A1F14",disposicion:"A",zonaTexto:Z},
 audio:{archivo:"a01.mp3",rotulo:"REGISTRO DE PORTERO · CASONA ANDRONIKOV · 09:12",dur:12},
 texto:"Un joven viene por el pasillo secándose las manos con un trapo. Tiene grasa hasta los codos y una sonrisa cortés, demasiado cuidadosa. —Zlatko. No me diga «señor»: solo me llama así el banco. Dígame, Rose, ¿qué cultiva usted?",
 textoPantalla:"Un joven viene por el pasillo secándose las manos con un trapo. Tiene grasa hasta los codos y una sonrisa cortés, demasiado cuidadosa. Se presenta como Zlatko y me pregunta qué cultivo.",
 opciones:[{t:"Le hablo de la huerta con calidez",ir:"B1",efectos:{cautela:-1,afecto:1}},{t:"—Sé limpiar, señor. Dígame por dónde empiezo.",ir:"B1",efectos:{cautela:1,afecto:-1}},{t:"Le pregunto qué hace con tantas herramientas",ir:"1.3b2",efectos:{cautela:-1,afecto:1}}]});
a("1.3b2","El patrón",{siguiente:"B1",texto:"—Arreglo cosas rotas —dice, y se encoge de hombros—. Es lo único que se me da bien."});
p("B1","El té de las cuatro",{sep:{sub:"Adam deja de gatear, corre entre las calabazas y empieza a ayudarme con la leña."},origen:"mixto",momentoClave:true,img:{archivo:"img_04_te.webp",color:"#2A1F14",disposicion:"B",zonaTexto:Z},
 texto:"A las cuatro, Misha trae el té a la cocina. Zlatko casi nunca come en el comedor: dice que es demasiado grande para un solo comensal. Al principio me incomoda sentarme con el dueño de la casa. Ya no.",
 opciones:[{t:"Me siento con él",ir:"B2",efectos:{cautela:-1,afecto:1}},{t:"Tomo el té de pie",ir:"B2",efectos:{cautela:1,afecto:-1}},{t:"Le agradezco a Misha",ir:"B2",efectos:{vinculo:1}}]});
p("B2","La bomba de riego",{sep:{t:"PASAN LOS AÑOS",sub:"Las estaciones avanzan."},texto:"En agosto se rompe la bomba de riego de la finca. Esa tarde, Zlatko aparece con la caja de herramientas. —Déjeme ver. En dos horas funciona. —Me debe una tarta de calabaza —dice. A la semana siguiente me pide que me quede hasta tarde: —Estamos a mano, ¿no? Nunca sé si es amigo o patrón.",
 opciones:[{t:"Acepto con humor y le llevo la tarta",ir:"B2b",efectos:{cautela:-1,afecto:1}},{t:"Le recuerdo que soy su empleada",ir:"B2b",efectos:{cautela:1,afecto:-1,set:{recordo:true}}},{t:"Le pago con un frasco de miel",ir:"B2b"}]});
p("B2b","La tarta",{siguiente:"B3",texto:"La tarta de calabaza sale algo quemada. Zlatko la come entera, sin decir nada, y me pide la receta. Esa noche vuelvo a casa pensando que no sé cómo se llama lo que somos.",
 reemplazos:[{si:function(s){return s.recordo},texto:"Zlatko guarda la caja de herramientas sin decir nada. Esa semana el té de las cuatro llega en silencio."}]});
p("B3","La puerta cerrada",{texto:"Bajo la escalera hay una puerta que siempre está con llave. —Mi trabajo con androides —dice Zlatko cuando me ve mirarla—. Uno aprende mucho de ellos. Misha, a mis espaldas, también la mira, y por primera vez me parece que quiere decir algo.",
 opciones:[{t:"No pregunto",ir:"B4",efectos:{cautela:1}},{t:"Pregunto qué hay detrás",ir:"B3a",efectos:{cautela:-1}},{t:"Miro a Misha",ir:"B3b",efectos:{vinculo:1}}]});
p("B3a","La puerta cerrada",{siguiente:"B4",texto:"—Arreglos —dice Zlatko, sin mirarme."});
p("B3b","Lo que dice Misha",{siguiente:"B4",audio:{archivo:"a02.mp3",rotulo:"REGISTRO DOMÉSTICO · PASILLO · 17:48",dur:15},
 texto:"Cuando Zlatko sube, Misha se acerca. —Señora Chapman, ¿puedo decirle algo que no está en mis tareas? A veces escucho ruidos abajo. No sé qué son. Pero cuando él baja, me pide que suba la música.",
 textoPantalla:"Cuando Zlatko sube, Misha se acerca y me habla en voz baja. Me confiesa que oye ruidos abajo y que, cuando Zlatko baja, le pide que suba la música."});
var al="2.1";
p("B4","La visita de Adam",{sep:{t:"2022",sub:"Adam ya tiene ocho años."},destinos:["B5","2.1"],texto:"Un sábado no tengo con quién dejar a Adam, que ya tiene ocho años, y lo llevo a la mansión. Zlatko, que nunca sabe qué hacer con los chicos, le muestra una radio desarmada y lo deja armarla. Adam se ríe por primera vez en mucho tiempo. Misha trae chocolate caliente sin que nadie se lo pida.",
 opciones:[{t:"Los dejo en el taller un rato más",ir:al,efectos:{cautela:-1,afecto:1}},{t:"Me llevo a Adam enseguida",ir:al,efectos:{cautela:1,afecto:-1}},{t:"Le agradezco con un frasco de miel",ir:function(){return window.CONFIG.h5pActivo&&window.CONFIG.h5pUrl?"B5":"2.1"}}]});
p("B5","Una tarde en el puesto",{origen:"ficcion",aparte:true,destinos:["2.1"],texto:"Un verano cualquiera, en el puesto del camino. Adam, ya adolescente, me ayuda con las calabazas. Es un recuerdo aparte: no cambia nada de lo que decidiste.",
 opciones:[{t:"Volver al relato",ir:"2.1"}]});
})(window.NODES);
