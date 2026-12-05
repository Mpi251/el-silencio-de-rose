(function(){"use strict";var R=window.ROSE,C=window.CONFIG,B=document.body,$=function(i){return document.getElementById(i)},K="rose_prefs",P={esc:1,vel:28,mov:false},base=C.reducirMovimiento,E=[1,1.15,1.3,1.5],sure=0;
try{Object.assign(P,JSON.parse(localStorage.getItem(K))||{})}catch(e){}
function apl(){document.documentElement.style.setProperty("--esc",P.esc);C.velocidadEscritura=P.vel;C.reducirMovimiento=base||P.mov;try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}
 $("m-esc").textContent=Math.round(P.esc*100)+"%";if(R.sonido){sw("m-snd","Sonido",R.sonido.activo());sw("m-mus","Música",R.sonido.musica());sw("m-amb","Ambiente",R.sonido.ambiente());$("m-vol").value=Math.round(R.sonido.vol()*100);$("m-volv").textContent=Math.round(R.sonido.vol()*100)+"%"}sw("m-vel","Texto letra a letra",!!P.vel);sw("m-mov","Reducir movimiento",P.mov);var sn=R.estado.snaps||[];$("m-dec").innerHTML=sn.slice(-5).reverse().map(function(x,j){return '<button data-d="'+(sn.length-1-j)+'">'+x.t+"</button>"}).join("")||'<p class="peq">Todavía no tomaste decisiones.</p>';var ac=R.estado.actos||{},cu=(R.nodos[R.estado.ultimo]||{}).acto,LB={1:"Acto 1 · La viuda",1.5:"Interludio · La casona",2:"Acto 2 · El sótano",3:"Acto 3 · La traición",4:"Acto 4 · El primero que cruza",5:"Acto 5 · Noviembre"},h="";if(R.estado.ultimo&&!ac[1])ac=Object.assign({1:1},ac);[1,1.5,2,3,4,5].forEach(function(a){if(!ac[a])return;var nm=LB[a].split(" · ")[0],num=a===1.5?"al interludio":"al "+nm.toLowerCase();h+=(a===cu?'<button disabled class="act-aqui">'+LB[a]+" · estás aquí</button>":'<button data-g="'+a+'">'+(cu!=null&&a<cu?"Volver":"Ir")+" "+num+" · "+LB[a].split(" · ")[1]+"</button>")});$("m-act").innerHTML=h||'<p class="peq">Todavía no empezaste.</p>';$("m-fin").textContent=R.estado.finales.length+"/10";R.reajustar()}
var p=$("panel-menu");
p.innerHTML='<header class="m-cab"><h2>Menú</h2><button class="m-x" data-a="cerrar" aria-label="Cerrar menú">Cerrar ✕</button></header>'
 +'<div class="m-cuerpo"><h3>Ajustes</h3>'
 +'<div class="m-tam"><span>Tamaño del texto</span><div><button data-a="menos" aria-label="Texto más chico">A−</button><b id="m-esc"></b><button data-a="mas" aria-label="Texto más grande">A+</button></div></div>'
 +'<button class="m-sw" role="switch" data-a="vel" id="m-vel"></button><button class="m-sw" role="switch" data-a="mov" id="m-mov"></button>'
 +'<button class="m-sw" role="switch" data-a="snd" id="m-snd"></button><button class="m-sw" role="switch" data-a="mus" id="m-mus"></button><button class="m-sw" role="switch" data-a="amb" id="m-amb"></button>'
 +'<label class="m-vol"><span>Volumen</span><input type="range" id="m-vol" min="0" max="100" step="5" aria-label="Volumen"><b id="m-volv"></b></label>'
 +'<h3>Historia</h3>'
 +'<div class="m-g"><button class="m-b" data-ir="finales">Ver finales <small id="m-fin"></small></button><button class="m-b" data-ir="creditos">Créditos</button><button class="m-b" data-a="inicio">Volver a la portada</button></div>'
 +sec("acto","Ir a un acto",'<div id="m-act" class="col"></div><p class="peq">Al volver a un acto se pierden las decisiones posteriores.</p>')
 +sec("dec","Volver a decidir",'<div id="m-dec" class="col"></div>')
 +'<h3>Partida</h3><button class="m-b m-peli" id="m-borrar" data-a="borrar">Borrar progreso</button>'
 +'<p class="peq">Teclas: 1 a 9 opciones · Espacio o Enter avanzar · Esc abre o cierra el menú</p></div>';
function sw(id,l,on){var b=$(id);b.setAttribute("aria-checked",on?"true":"false");b.innerHTML="<span>"+l+"</span><b>"+(on?"Sí":"No")+"</b>"}
function sec(id,t,c){return '<section class="sec" data-s="'+id+'"><button class="sec-t" aria-expanded="false"><span>'+t+'</span><i></i></button><div class="sec-c">'+c+'</div></section>'}
function tab(b){var s=b.parentNode,ab=s.classList.contains("abierta");[].forEach.call(p.querySelectorAll(".sec"),function(x){x.classList.remove("abierta");x.firstChild.setAttribute("aria-expanded","false")});if(!ab){s.classList.add("abierta");b.setAttribute("aria-expanded","true")}}
function abrir(x){B.classList.toggle("menu-abierto",x);$("solapa").setAttribute("aria-expanded",x);if(x)apl()}
$("solapa").onclick=function(){abrir(!B.classList.contains("menu-abierto"))};
$("menu").addEventListener("click",function(e){e.stopPropagation();var b=e.target.closest("button");if(!b||b.id==="solapa")return;if(b.classList.contains("sec-t")){tab(b);return}var a=b.dataset.a;if(b.dataset.d){abrir(false);R.volver(+b.dataset.d);return}if(b.dataset.ir){abrir(false);R.ir(b.dataset.ir);return}if(b.dataset.g){abrir(false);R.irActo(+b.dataset.g);return}
 if(a==="vel")P.vel=P.vel?0:28;else if(a==="mas")P.esc=E[Math.min(3,E.indexOf(P.esc)+1)]||1.15;else if(a==="menos")P.esc=E[Math.max(0,E.indexOf(P.esc)-1)];else if(a==="mov")P.mov=!P.mov;
 else if(a==="snd"){R.sonido&&R.sonido.alternar()}else if(a==="mus"){R.sonido&&R.sonido.alternarMusica()}else if(a==="amb"){R.sonido&&R.sonido.alternarAmbiente()}else if(a==="vm"||a==="vp"){R.sonido&&R.sonido.volumen(R.sonido.vol()+(a==="vp"?.1:-.1))}
 else if(a==="cerrar"){abrir(false);return}else if(a==="inicio"){abrir(false);R.ir("portada")}
 else if(a==="borrar"){if(sure){R.reiniciar();return}sure=1;b.textContent="¿Seguro? Tocá otra vez";setTimeout(function(){sure=0;b.textContent="Borrar progreso"},4000)}
 apl()});
window.addEventListener("click",function(e){if(B.classList.contains("menu-abierto")&&!e.target.closest("#menu")){e.stopPropagation();e.preventDefault();abrir(false)}},true);
window.addEventListener("keydown",function(e){if(e.key==="Escape"){abrir(!B.classList.contains("menu-abierto"));return}if(B.classList.contains("menu-abierto"))e.stopPropagation()},true);
$("m-vol").addEventListener("input",function(e){R.sonido&&R.sonido.volumen(+e.target.value/100);$("m-volv").textContent=e.target.value+"%"});
apl();})();
