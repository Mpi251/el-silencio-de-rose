/* Guía rápida visual ("¿No jugaste?"): se arma una sola vez y se muestra con body.guia */
(function(){var g=document.getElementById("guia");if(!g)return;
var led=function(c,t,d){return '<li><i class="gl-led" style="--c:'+c+'"></i><b>'+t+'</b><span>'+d+'</span></li>'};
var fila=function(ico,t,d){return '<li><span class="gl-ico">'+ico+'</span><div><b>'+t+'</b><span>'+d+'</span></div></li>'};
var mapa='<svg class="gl-mapa" viewBox="0 0 340 230" role="img" aria-label="Relaciones entre los personajes">'
+'<g stroke-width="1.5" fill="none"><line x1="170" y1="108" x2="60" y2="50" stroke="#C8B070"/><line x1="170" y1="108" x2="280" y2="50" stroke="#E8A33D" stroke-dasharray="4 4"/><line x1="170" y1="108" x2="60" y2="180" stroke="#7FD3FF"/><line x1="170" y1="108" x2="280" y2="180" stroke="#9FB0C0" stroke-dasharray="2 5"/><line x1="280" y1="50" x2="60" y2="180" stroke="#E8A33D" stroke-opacity=".35" stroke-dasharray="1 6"/></g>'
+'<g class="gl-et"><text x="98" y="76" text-anchor="middle">madre</text><text x="242" y="76" text-anchor="middle">patrón y amigo</text><text x="104" y="160" text-anchor="middle">lo rescata</text><text x="240" y="160" text-anchor="middle">aún no está</text></g>'
+'<g class="gl-n"><circle cx="170" cy="108" r="26" fill="#E8A33D"/><text x="170" y="112" class="c" text-anchor="middle">ROSE</text>'
+'<circle cx="60" cy="50" r="22" fill="#27384a" stroke="#C8B070"/><text x="60" y="54" text-anchor="middle">ADAM</text>'
+'<circle cx="280" cy="50" r="22" fill="#27384a" stroke="#E8A33D"/><text x="280" y="54" text-anchor="middle">ZLATKO</text>'
+'<circle cx="60" cy="180" r="22" fill="#27384a" stroke="#7FD3FF"/><text x="60" y="184" text-anchor="middle">MISHA</text>'
+'<circle cx="280" cy="180" r="22" fill="#171f2b" stroke="#9FB0C0" stroke-dasharray="3 3"/><text x="280" y="184" text-anchor="middle">KARA</text></g></svg>';
g.innerHTML=
'<section class="gl-c" style="--d:0"><h3><i>01</i> El mundo</h3>'
+'<p>Detroit, en un futuro cercano. Los androides cosechan, limpian y sirven en casas, granjas y fábricas: parecen personas, pero obedecen. Una luz en la sien dice qué son y cómo están:</p>'
+'<ul class="gl-led-l">'+led("#2EA8FF","Azul","calma, obedece")+led("#FFD23F","Amarillo","duda")+led("#E5484D","Rojo","peligro")+'</ul>'
+'<p>Un <b>androide</b> trabaja sin quejarse. Un <b>desviado</b> es un androide que empieza a sentir y a elegir por su cuenta, y la ley lo persigue: esconderlo es un delito. Rose, viuda y dueña de una granja de miel y calabazas, vive de espaldas a todo eso. Hasta que algo la obliga a mirar.</p>'
+'<p>La historia avanza durante años, hasta noviembre de 2038, que es cuando ocurre el juego. Entre los 10 finales hay uno <b>canónico</b>, el que coincide con lo que pasa en el juego. Los otros nueve son universos alternativos.</p></section>'
+'<section class="gl-c" style="--d:1"><h3><i>02</i> Los personajes</h3>'+mapa
+'<div class="gl-leyenda"><span><i style="background:#E8A33D"></i>juego original</span><span><i style="background:#7FD3FF"></i>inventado para esta historia</span></div>'
+'<p><b>Rose</b> cuenta todo en primera persona: una viuda con un hijo, <b>Adam</b>, y una granja que apenas alcanza. Empieza a trabajar en la casona de <b>Zlatko</b>, un hombre rico y solitario que nunca sabe si es su patrón o su amigo, y que guarda algo bajo llave. Allí conoce a <b>Misha</b>, el androide que sirve el té, inventado para esta historia. Todo lo demás viene del juego. <b>Kara</b> aún no está en escena: el relato termina un instante antes.</p></section>'
+'<section class="gl-c" style="--d:2"><h3><i>03</i> Cómo se juega</h3><ul class="gl-fn">'
+fila('<svg viewBox="0 0 40 24"><rect x="1" y="6" width="38" height="12" rx="2" fill="none" stroke="#7FD3FF"/><circle cx="8" cy="12" r="2.5" fill="#7FD3FF"/></svg>',"Elegí","Cada opción cambia algo en quienes rodean a Rose.")
+fila('<svg viewBox="0 0 40 24"><rect x="1" y="9" width="38" height="6" rx="3" fill="none" stroke="#9FB0C0"/><rect x="2" y="10" width="17" height="4" rx="2" fill="#2EA8FF"/></svg>',"Medidor","Arriba a la derecha: el vínculo con Misha y cómo se acerca o se aleja.")
+fila('<svg viewBox="0 0 40 24"><line x1="2" y1="12" x2="38" y2="12" stroke="#9FB0C0" stroke-dasharray="3 3"/><circle cx="6" cy="12" r="3" fill="#2EA8FF"/><circle cx="20" cy="12" r="3" fill="#2EA8FF"/><circle cx="34" cy="12" r="3" fill="none" stroke="#9FB0C0"/></svg>',"Línea de tiempo","Abajo: en qué acto estás y cuánto falta.")
+fila('<svg viewBox="0 0 40 24"><rect x="1" y="3" width="9" height="18" rx="2" fill="#0F1722" stroke="#7FD3FF"/><circle cx="5.5" cy="8" r="1.8" fill="#2EA8FF"/><line x1="16" y1="8" x2="38" y2="8" stroke="#5E6E7E"/><line x1="16" y1="14" x2="32" y2="14" stroke="#5E6E7E"/></svg>',"Menú","Solapa a la izquierda: tamaño de letra, sonido y volver a decidir.")
+fila('<svg viewBox="0 0 40 24"><path d="M8 12a8 8 0 1 1 3 6" fill="none" stroke="#E8A33D" stroke-width="2"/><polygon points="3,9 12,9 8,16" fill="#E8A33D"/></svg>',"Volver a decidir","Podés rebobinar a un momento clave y probar otro camino.")
+fila('<svg viewBox="0 0 40 24"><text x="20" y="17" text-anchor="middle" font-size="14" fill="#F2C14E" font-family="monospace">3/10</text></svg>',"10 finales","Casi ninguno termina igual: probá más de uno.")
+'</ul></section>';
})();
