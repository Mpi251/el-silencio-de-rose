/* ESQUEMA DE NODO (todo en window.NODES, un objeto por id)
 id, acto, actoTitulo, titulo, texto, origen:"canon|ficcion|mixto", momentoClave:bool,
 variantes:[{si:s=>bool, texto}]            texto extra según contadores
 opciones:[{t, ir:"id"|s=>"id", efectos:{afecto:1,vinculo:-1,set:{led:"sacado"}}, si:s=>bool}]
 siguiente:"id"                             avance sin opciones (Enter/Espacio)
 destinos:[ids]                             obligatorio si algún ir es función (lo lee el validador)
 img:{archivo,color,disposicion,zonaTexto:{x,y,w,h}} · objetoTexto:{texto,x,y,w,h,rot} · audio:{archivo,cues}
 final:true  (nodos F1..F10)    Estado s: afecto, vinculo, confianza, led, promesa, nota */
window.NODES=window.NODES||{};
(function(N){var A="ACTO 1 · LA VIUDA";
N["1.1"]={id:"1.1",acto:1,actoTitulo:A,titulo:"La cocina",origen:"mixto",momentoClave:true,
 texto:"Anoche enterramos a mi marido. La casa huele a café frío y a flores que ya no sirven. Adam, que tiene cuatro años, duerme en mi cama hecho un ovillo y todavía no entiende por qué su papá no baja a desayunar. Fue rápido: un diagnóstico y unos meses. Sobre la mesa hay un sobre del banco y la factura del tractor. En el campo de al lado, los androides cosechan a cualquier hora y no cobran. Yo vendo mis calabazas por la mitad de lo que valen.",
 img:{archivo:"img_01_cocina.webp",color:"#2A1F14",disposicion:"A",zonaTexto:{x:6,y:20,w:46,h:66}},
 opciones:[{t:"Abro el sobre",ir:"1.1a"},{t:"Voy a ver a Adam",ir:"1.1b"},{t:"Salgo a la huerta",ir:"1.1c"}]};
N["1.1a"]={id:"1.1a",acto:1,actoTitulo:A,titulo:"La cuenta",origen:"ficcion",siguiente:"1.2",
 texto:"Abro el sobre. El número es más chico de lo que temía y más grande de lo que puedo pagar. Hago la cuenta tres veces con el lápiz, como si el resultado fuera a cambiar."};
N["1.1b"]={id:"1.1b",acto:1,actoTitulo:A,titulo:"Adam despierta",origen:"ficcion",siguiente:"1.2",
 texto:"Adam se despierta y pregunta por su papá con la voz pastosa. Lo abrazo hasta que se vuelve a dormir y entiendo que no puedo seguir vendiendo calabazas a mitad de precio."};
N["1.1c"]={id:"1.1c",acto:1,actoTitulo:A,titulo:"El campo vecino",origen:"ficcion",siguiente:"1.2",
 texto:"En el borde del campo, los androides cosechan sin mirar. El vecino, que alguna vez fue peón, me dice sin sacarse la gorra: —En la casona Andronikov buscan a alguien para limpiar. A nadie le gusta ir."};
N["1.2"]={id:"1.2",acto:1,actoTitulo:A,titulo:"El aviso",origen:"ficcion",momentoClave:true,
 texto:"En el almacén del pueblo, entre un cartel de perro perdido y otro de clases de piano, hay un papel amarillento. Nadie contrata humanos para esto. Si todavía está ahí, es porque nadie más se atreve.",
 img:{archivo:"img_02_aviso.webp",color:"#2A1F14",disposicion:"B",zonaTexto:{x:6,y:20,w:46,h:66}},
 objetoTexto:{texto:"Se busca persona para limpieza y orden. Casona Andronikov. Pago semanal.",x:58,y:20,w:24,h:30,rot:-3},
 opciones:[{t:"Arranco el cartel y voy hoy mismo",ir:"1.2a"},{t:"Primero pido un adelanto al banco",ir:"1.2b"},{t:"Lo ignoro",ir:"1.2d"}]};
})(window.NODES);
