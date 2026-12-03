/* Acto 2 · Un año antes. Marco: clínico. Audios: a03 (2.2) y a04 (2.2b, solo con vínculo medio o alto). F2 = primer final (versión mínima; la secuencia completa va en la Etapa 4) */
(function(N){var A="ACTO 2 · EL SÓTANO",Z={x:6,y:20,w:46,h:66},M=function(s){return s.vinculo>=1},B0=function(s){return s.vinculo<=0};
function n(id,t,o){o.id=id;o.titulo=t;o.acto=2;o.actoTitulo=A;o.origen=o.origen||"ficcion";N[id]=o}
n("2.1","Misha se detiene",{origen:"mixto",sep:{sub:"Han pasado muchos años. Adam ya es un hombre. La mansión sigue igual de grande y yo, un poco más cansada."},
 texto:"Es martes. Misha trae el té y, de pronto, se queda quieto con la bandeja en las manos. No es una falla: me mira. Por primera vez no dice «señora Chapman». —Rose. ¿Usted también tiene miedo?",
 opciones:[{t:"—Aquí estoy, Misha.",ir:"2.1a",efectos:{vinculo:1}},{t:"—Sigamos con el té.",ir:"2.2",efectos:{cautela:1,vinculo:-1}},{t:"Miro hacia el pasillo, por si alguien escuchó",ir:"2.1b",efectos:{cautela:1,set:{escucho:true}}}]});
n("2.1a","Una conversación en voz baja",{siguiente:"2.2",texto:"Dejo la taza. Misha baja la voz, como si las paredes escucharan. —No sé qué me está pasando, Rose. Antes sabía qué quería la casa de mí. Ahora quiero cosas que no están en ninguna tarea."});
n("2.1b","La puerta entornada",{siguiente:"2.2",texto:"En el pasillo no hay nadie. Pero la puerta del estudio de Zlatko, siempre cerrada, tiene una rendija de luz. Una silla cruje y se queda quieta."});
n("2.2","Zlatko lo nota",{origen:"mixto",audio:{archivo:"a03.mp3",rotulo:"REGISTRO DOMÉSTICO · COCINA · 22:40",dur:20},
 texto:"Esa noche Zlatko me pide que me quede. Revisó el registro del té: un retraso de once segundos. —Misha se está volviendo interesante. Mañana lo reviso. Usted no baje al sótano, ¿entendido? Es solo trabajo.",cierre:"Pienso en la puerta de siempre.",
 textoPantalla:"Esa noche Zlatko me pide que me quede. Revisó el registro del té y encontró un retraso de once segundos. Mañana va a revisar a Misha, y me prohíbe, otra vez, bajar al sótano.",
 variantes:[{si:function(s){return s.escucho},texto:"Y agrega: —Y escuché lo que le dijo, Rose."}],
 opciones:[{t:"—¿Qué piensa hacerle?",ir:"2.2a",efectos:{cautela:-1}},{t:"—Sí, señor.",ir:"2.2b",efectos:{cautela:1,afecto:-1}},{t:"Asiento y callo",ir:"2.2b",efectos:{cautela:1}}]});
n("2.2a","Una respuesta amable",{siguiente:"2.2b",texto:"—Lo voy a abrir con cuidado, no se preocupe —dice Zlatko, con la ternura con que habla de las plantas del jardín—. Hay que entender qué se rompió, o qué despertó. Es lo más interesante que me pasó en años. Lo dice como quien habla de un invitado. Eso es lo que me asusta."});
n("2.2b","La noche en vela",{origen:"mixto",audio:{archivo:"a04.mp3",rotulo:"REGISTRO DOMÉSTICO · COCINA · 03:07",dur:8,si:M},
 texto:"No duermo. A las tres de la mañana vuelvo a la cocina por un vaso de agua y Misha está de pie junto a la ventana, con la bandeja vacía. No me mira. —Rose. Si me llevan abajo… ¿usted me va a buscar?",
 textoPantalla:"No duermo. A las tres de la mañana vuelvo a la cocina por un vaso de agua y Misha está de pie junto a la ventana, con la bandeja vacía. No me mira. Me habla bajito.",
 reemplazos:[{si:B0,texto:"No duermo. A las tres de la mañana vuelvo a la cocina por un vaso de agua y Misha está de pie junto a la ventana. Cuando me ve, vuelve a ordenar la bandeja como si nada hubiera pasado: todavía no confía en mí."}],
 opciones:[{t:"—Sí, Misha. Te lo prometo.",ir:"2.3",efectos:{vinculo:1,set:{promesa:true}},si:M},{t:"—No sé qué puedo hacer.",ir:"2.3",si:M,efectos:{cautela:1}},{t:"No contesto",ir:"2.3",si:M,efectos:{cautela:1}},
  {t:"—Estoy de tu lado.",ir:"2.3",efectos:{vinculo:1},si:B0},{t:"Me voy a dormir",ir:"2.3",si:B0,efectos:{cautela:1}}]});
n("2.3","La puerta abierta",{origen:"mixto",momentoClave:true,choque:true,img:{archivo:"img_05_puerta.webp",color:"#0E1F2E",disposicion:"A",zonaTexto:Z},
 texto:"A la mañana siguiente la llave está puesta en la puerta. Zlatko salió temprano. Abajo huele a metal y desinfectante. Hay mesas limpias, herramientas ordenadas como en un quirófano y, en una camilla, Misha, con la luz apagada y sujeto con correas. No hay sangre, y eso es lo peor: todo está demasiado prolijo.",
 opciones:[{t:"Lo desato y me lo llevo",ir:"2.4"},{t:"Subo y vuelvo a cerrar la puerta",ir:"2.4b"},{t:"Me quedo un momento mirándolo",ir:"2.3a",efectos:{cautela:-1,vinculo:1}}]});
n("2.3a","La mirada",{siguiente:"2.4",texto:"Me quedo quieta. Misha enciende los ojos apenas, como quien despierta sin querer. Me reconoce. —Rose. Vino. Eso lo decide todo."});
n("2.4","La fuga",{origen:"mixto",momentoClave:true,img:{archivo:"img_06_fuga.webp",color:"#0E1F2E",disposicion:"A",zonaTexto:Z},
 texto:"No hay tiempo de pensar. Lo desato, le pongo mi abrigo sobre los hombros y salimos por la cocina.",cierre:"En la camioneta, Misha mira por la ventana como si el mundo fuera nuevo. Yo tengo las manos heladas. Zlatko me dio trabajo cuando nadie más quería. Me conoce. Y acabo de robarle lo único que parecía importarle.",
 variantes:[{si:function(s){return s.danado},texto:"Está dañado: casi no se sostiene solo."},{si:function(s){return s.vinculo>=4},texto:"Misha conoce los pasillos mejor que yo y me guía por el lado donde la casa no registra las puertas."},{si:B0,texto:"Misha no confía en mí y tengo que sostenerlo hasta la camioneta."}],
 opciones:[{t:"Dejo una nota en la cocina",ir:"2.4e",efectos:{cautela:-1,set:{nota:true}}},{t:"No dejo nada y arranco",ir:"3.1",efectos:{cautela:1}},{t:"Miro la mansión por el espejo",ir:"3.1",efectos:{vinculo:1}}]});
n("2.4e","La nota",{siguiente:"3.1",texto:"Escribo en el reverso de un recibo, con el lápiz de las cuentas: «Perdóneme. No pude dejarlo abajo.» La dejo sobre la mesa de la cocina, junto a la taza de Zlatko."});
n("2.4b","La puerta cerrada",{siguiente:"2.4c",texto:"Subo. Cierro. Dejo la llave donde estaba. Me lavo las manos tres veces y sigo sacando el polvo de los estantes. Esa tarde Zlatko vuelve con las compras y me pregunta cómo estuvo el día. —Todo tranquilo. Nada que contar. Misha no vuelve a traer el té."});
n("2.4c","La semana siguiente",{texto:"Misha no aparece. El té lo trae Zlatko, que tararea una música que no le conozco. —Lo estoy estudiando. Pronto estará de vuelta, aunque distinto. Abajo, alguien sube el volumen de la música.",
 opciones:[{t:"Pregunto por Misha y acepto la respuesta",ir:"F2"},{t:"Vuelvo a bajar de noche",ir:"2.4d"}]});
n("2.4d","La segunda oportunidad",{alEntrar:{set:{danado:true}},siguiente:"2.4",texto:"A las tres de la madrugada uso la llave que le vi guardar en el frutero. Misha sigue en la camilla. Ya casi no habla. —Perdón por llegar tarde —le susurro. Lo desato."});
n("F2","Final 2 · La casa en silencio",{final:true,decision:"2.3",origen:"ficcion",
 texto:"Los años pasan igual. Zlatko sigue siendo amable conmigo, y yo sigo subiendo el volumen de la música cuando él baja al sótano. Nunca vuelvo a hablar de Misha. Una noche de noviembre, el cartel de miel y calabazas sigue donde estaba, pero nadie viene. Universo alternativo: Rose nunca llega a ser la mujer que el juego conoce.",
 nota:"Lo que no miro sigue ocurriendo. Solo deja de tener testigos."});
})(window.NODES);
