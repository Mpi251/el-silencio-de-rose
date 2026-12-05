/* Galería de finales, créditos y enlaces de la portada. Las partes entre [corchetes] en los créditos son datos que completa la autora. */
(function(){var R=window.ROSE,C=window.CONFIG,B=document.body,N=R.nodos;
function el(id){var e=document.getElementById(id);if(!e){e=document.createElement("div");e.id=id;B.appendChild(e)}return e}
var pie=el("pie");pie.innerHTML='<button data-ir="finales"><span id="pie-n"></span></button><i></i><button data-ir="creditos">Créditos</button>';
pie.addEventListener("click",function(e){var b=e.target.closest("button");if(b)R.ir(b.dataset.ir)});
function cuenta(){var k=0;C.finales.forEach(function(i){if(R.estado.finales.indexOf(i)>-1)k++});return k}
var vistos=[];try{vistos=JSON.parse(localStorage.getItem("rose_gal"))||[]}catch(e){}
function galeria(){var k=cuenta(),nuevas=[],h='<header><div class="gal-tit"><h2>Finales</h2><p class="gal-ayuda">Tocá un final desbloqueado para volver a verlo.</p></div><div class="gal-prog"><b>'+k+" / "+C.finales.length+'</b><span><i style="width:'+k/C.finales.length*100+'%"></i></span></div></header><div class="gal-g">';
 C.finales.forEach(function(id,j){var m=C.FIN_META[id]||{},on=R.estado.finales.indexOf(id)>-1,n=N[id];
  h+='<article'+(on?' role="button" tabindex="0" data-f="'+id+'" aria-label="Volver a ver: '+(n?n.titulo.replace(/^Final \d+ · /,""):id)+'"':'')+' class="fc t-'+(m.tipo||"")+(on?" on":"")+(on&&vistos.indexOf(id)<0?" nueva":"")+'" style="--d:'+j+'"><div class="fc-top"><span class="fc-n">'+(j+1<10?"0":"")+(j+1)+'</span><span class="fc-t">'+(on?m.tipo:"sin descubrir")+'</span></div>'
  +'<h3>'+(on&&n?n.titulo.replace(/^Final \d+ · /,""):"· · ·")+'</h3><p>'+(on&&n?n.nota:"Un final que se decide hacia el acto "+m.acto+". Probá otros caminos.")+'</p><footer>Acto '+m.acto+(on?"":" · bloqueado")+'</footer></article>'});
 el("galeria").innerHTML=h+"</div>";C.finales.forEach(function(id){if(R.estado.finales.indexOf(id)>-1&&vistos.indexOf(id)<0)vistos.push(id)});try{localStorage.setItem("rose_gal",JSON.stringify(vistos))}catch(e){}}
var LBA={1:"Acto 1 · La viuda",1.5:"Interludio · La casona",2:"Acto 2 · El sótano",3:"Acto 3 · La traición",4:"Acto 4 · El primero que cruza",5:"Acto 5 · Noviembre"};
function momentos(){var ac=R.estado.actos||{},sn=R.estado.snaps||[],cu=(N[R.estado.ultimo]||{}).acto,h='<header><h2>Elegir otro momento</h2></header><p class="mo-p">Volvé a un punto de la historia y tomá otro camino. Lo que decidiste después de ese punto se pierde.</p><h3 class="mo-h">Actos</h3><div class="mo-g">';
 if(R.estado.ultimo&&!ac[1])ac=Object.assign({1:1},ac);var k=0;
 [1,1.5,2,3,4,5].forEach(function(a){if(!ac[a])return;var pt=LBA[a].split(" · ");h+='<button class="mo" style="--d:'+(k++)+'" data-g="'+a+'"><small>'+pt[0]+'</small><b>'+pt[1]+'</b></button>'});
 h+='</div><h3 class="mo-h">Decisiones que tomaste</h3><div class="mo-g">';var m=0;
 sn.slice().map(function(x,i){return{x:x,i:i}}).reverse().slice(0,12).forEach(function(o){var nd=N[o.x.id]||{};h+='<button class="mo" style="--d:'+(m++)+'" data-d="'+o.i+'"><small>'+(nd.acto?"Acto "+(nd.acto===1.5?"· interludio":nd.acto):"")+'</small><b>'+o.x.t+'</b></button>'});
 if(!m)h+='<p class="mo-p">Todavía no tomaste decisiones.</p>';
 el("galeria").innerHTML=h+"</div>"}
function verFinal(e){var f=e.target.closest(".fc[data-f]");if(!f)return false;if(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" ")return false;e.preventDefault();R.ir(f.dataset.f);return true}
el("galeria").addEventListener("keydown",verFinal);
el("galeria").addEventListener("click",function(e){if(verFinal(e))return;var b=e.target.closest(".mo");if(!b)return;if(b.dataset.d)R.volver(+b.dataset.d);else if(b.dataset.g)R.irActo(+b.dataset.g)});
var CR=[["Obra","<b>El silencio de Rose</b><br>Expansión transmedia interactiva de <i>Detroit: Become Human</i>.<br>Universidad Nacional de Villa María (UNVM) · Narrativas audiovisuales interactivas · 2026"],
["Historia, guion y diseño","Pilar Cabrera<br>Trabajo final individual"],
["Programación, imágenes y sonido","Programación de Pilar Cabrera, con asistencia de Claude (Anthropic).<br>Imágenes generadas con Nano Banana. Música y ambiente sintetizados por código en el navegador (Web Audio)."],
["Licencia y obra original","Contenido original bajo <b>CC BY-SA 4.0</b> · creativecommons.org/licenses/by-sa/4.0<br><i>Detroit: Become Human</i> © Quantic Dream / Sony Interactive Entertainment. Obra de fans, sin fines de lucro y sin afiliación con sus autores."],
["Agradecimientos","A las amigas y familiares que acompañaron este proyecto."]];
function tk(){var u=C.tiktokUsuario||"@tu_usuario",ok=!!C.tiktokUrl,t='<span class="tk-i"><svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M16.6 3c.3 2.4 1.7 3.9 4 4.1v3c-1.4.1-2.7-.3-4-1.100V15c0 3.600-2.800 6-6 6-3.200 0-5.800-2.500-5.800-5.700 0-3.400 2.900-5.900 6.300-5.500v3.200c-1.700-.5-3.200.6-3.200 2.200 0 1.300 1 2.300 2.300 2.300 1.500 0 2.500-1 2.500-2.600V3z"/></svg></span><div><b>Miranos en TikTok</b><small>'+u+' · fragmentos breves de la historia</small></div>';
 return ok?'<a class="tk" target="_blank" rel="noopener" href="'+C.tiktokUrl+'">'+t+'<em>Abrir ›</em></a>':'<div class="tk off">'+t+'<em>Próximamente</em></div>'}
function creditos(){el("creditos-v").innerHTML='<h2>Créditos</h2><div class="cr-g">'+CR.map(function(x,i){return '<section style="--d:'+i+'"><h4>'+x[0]+"</h4><p>"+x[1].replace(/\[([^\]]+)\]/g,'<em>[$1]</em>')+"</p></section>"}).join("")+'</div>'+tk()}
R.alRender=function(n){document.getElementById("pie-n").textContent="Finales "+cuenta()+"/"+C.finales.length;if(n.galeria)galeria();if(n.momentos)momentos();if(n.creditos)creditos()};
})();
