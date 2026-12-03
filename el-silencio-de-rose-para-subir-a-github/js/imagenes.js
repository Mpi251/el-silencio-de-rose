/* Dónde cae el texto sobre cada imagen (en % del cuadro 16:9: x, y, ancho, alto).
   Se eligió el lado que menos tapa a los personajes. Si cambiás una imagen, ajustá acá su zona.
   Los finales F1 y F4 llevan imagen propia: se la asignamos acá. */
window.IMG_ZONAS={
 "img_01_cocina.webp":{x:57,y:14,w:40,h:72},
 "img_02_aviso.webp":{x:2,y:14,w:33,h:72},
 "img_03_casona.webp":{x:60,y:14,w:38,h:68},
 "img_04_te.webp":{x:64,y:10,w:34,h:78},
 "img_05_puerta.webp":{x:64,y:10,w:34,h:78},
 "img_06_fuga.webp":{x:2,y:12,w:34,h:76},
 "img_07_adam.webp":{x:1,y:12,w:33,h:76},
 "img_08_pacto.webp":{x:1,y:10,w:30,h:80},
 "img_09_led.webp":{x:72,y:8,w:27,h:82},
 "img_10_plan.webp":{x:66,y:8,w:33,h:82},
 "img_11_orilla.webp":{x:1,y:10,w:27,h:80},
 "img_12_zlatko.webp":{x:49,y:8,w:29,h:82},
 "img_13_lavado.webp":{x:64,y:14,w:34,h:60},
 "img_14_invernadero.webp":{x:64,y:14,w:34,h:60},
 "img_15_encuentro.webp":{x:1,y:6,w:34,h:86},
 "img_16_carta.webp":{x:57,y:6,w:41,h:86}};
(function(N){
 function im(id,a,c){if(N[id])N[id].img={archivo:a,color:c,disposicion:"A",zonaTexto:window.IMG_ZONAS[a]}}
 im("F1","img_15_encuentro.webp","#1B2A44");
 im("F4","img_16_carta.webp","#08121F");
 /* el aviso del almacén cae sobre la hoja amarilla de la foto */
 if(N["1.2"]&&N["1.2"].objetoTexto)Object.assign(N["1.2"].objetoTexto,{x:71.5,y:13,w:17.5,h:54,rot:0});
})(window.NODES);

/* Escenas al aire libre: el resto de los nodos transcurre dentro de una casa (fondo de madera). */
window.EXTERIOR=["1.1c","1.2a","1.2e","1.2g","B2","B5","3.1c","4.4a","4.4a2","4.4a3","4.4b","4.4c","4.4d","4.4e","5.1","F7"];
