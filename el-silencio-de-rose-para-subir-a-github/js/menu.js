(function(){"use strict";var R=window.ROSE,C=window.CONFIG,B=document.body,$=function(i){return document.getElementById(i)},K="rose_prefs",P={esc:1,vel:28,mov:false},base=C.reducirMovimiento,E=[1,1.15,1.3,1.5],sure=0;
try{Object.assign(P,JSON.parse(localStorage.getItem(K))||{})}catch(e){}
function apl(){document.documentElement.style.setProperty("--esc",P.esc);C.velocidadEscritura=P.vel;C.reducirMovimiento=base||P.mov;try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}
 $("m-esc").textContent=Math.round(P.esc*100)+"%";if(R.sonido){$("m-snd").textContent=R.sonido.activo()?"Sonido: sí":"Sonido: no";$("m-mus").textContent=R.sonido.musica()?"Música: sí":"Música: no";$("m-vol").textContent=Math.round(R.sonido.vol()*100)+"%"}$("m-mov").textContent=P.mov?"Movimiento reducido: sí":"Movimiento reducido: no";var sn=R.estado.snaps||[];$("m-dec").innerHTML=sn.slice(-5).reverse().map(function(x,j){return '<button data-d="'+(sn.length-1-j)+'">'+x.t+"</button>"}).join("")||'<p class="peq">Todavía no tomaste decisiones.</p>';var ac=R.estado.actos||{},cu=(R.nodos[R.estado.ultimo]||{}).acto,LB={1:"Acto 1 · La viuda",1.5:"Interludio · La casona",2:"Acto 2 · El sótano",3:"Acto 3 · La traición",4:"Acto 4 · El primero que cruza",5:"Acto 5 · Noviembre"},h="";if(R.estado.ultimo&&!ac[1])ac=Object.assign({1:1},ac);[1,1.5,2,3,4,5].forEach(function(a){if(!ac[a])return;var nm=LB[a].split(" · ")[0],num=a===1.5?"al interludio":"al "+nm.toLowerCase();h+=(a===cu?'<button disabled class="act-aqui">'+LB[a]+" · estás aquí</button>":'<button data-g="'+a+'">'+(cu!=null&&a<cu?"Volver":"Ir")+" "+num+" · "+LB[a].split(" · ")[1]+"</button>")});$("m-act").innerHTML=h||'<p class="peq">Todavía no empezaste.</p>';$("m-fin").textContent="Finales descubiertos: "+R.estado.finales.length+"/10";R.reajustar()}
var p=$("panel-menu");
p.innerHTML='<h2>Menú</h2>'
 +sec("texto","Texto y pantalla",'<div class="fila"><button data-a="menos">A−</button><span id="m-esc"></span><button data-a="mas">A+</button></div><div class="fila"><button data-v="60">Lento</button><button data-v="28">Normal</button><button data-v="12">Rápido</button></div><div class="fila"><button id="m-mov" data-a="mov"></button></div>')
 +sec("sonido","Sonido",'<div class="fila"><button data-a="snd" id="m-snd"></button><button data-a="mus" id="m-mus"></button></div><div class="fila"><button data-a="vm">Vol −</button><span id="m-vol"></span><button data-a="vp">Vol +</button></div>')
 +sec("acto","Ir a un acto",'<div id="m-act" class="col"></div><p class="peq">Al volver a un acto se pierden las decisiones posteriores.</p>')
 +sec("dec","Volver a decidir",'<div id="m-dec" class="col"></div>')
 +sec("fin","Finales y créditos",'<p id="m-fin"></p><div class="fila"><button data-ir="finales">Ver finales</button><button data-ir="creditos">Créditos</button></div>')
 +sec("mem","Partida",'<div class="fila"><button data-a="inicio">Volver a la portada</button><button id="m-borrar" data-a="borrar">Borrar progreso</button></div>')
 +'<p class="peq">Teclas: 1 a 9 opciones · Espacio o Enter avanzar · Esc menú</p>';
function sec(id,t,c){return '<section class="sec" data-s="'+id+'"><button class="sec-t" aria-expanded="false"><span>'+t+'</span><i></i></button><div class="sec-c">'+c+'</div></section>'}
function tab(b){var s=b.parentNode,ab=s.classList.contains("abierta");[].forEach.call(p.querySelectorAll(".sec"),function(x){x.classList.remove("abierta");x.firstChild.setAttribute("aria-expanded","false")});if(!ab){s.classList.add("abierta");b.setAttribute("aria-expanded","true")}}
function abrir(x){B.classList.toggle("menu-abierto",x);$("solapa").setAttribute("aria-expanded",x);if(x)apl()}
$("solapa").onclick=function(){abrir(!B.classList.contains("menu-abierto"))};
$("menu").addEventListener("click",function(e){e.stopPropagation();var b=e.target.closest("button");if(!b||b.id==="solapa")return;if(b.classList.contains("sec-t")){tab(b);return}var a=b.dataset.a;if(b.dataset.d){abrir(false);R.volver(+b.dataset.d);return}if(b.dataset.ir){abrir(false);R.ir(b.dataset.ir);return}if(b.dataset.g){abrir(false);R.irActo(+b.dataset.g);return}
 if(b.dataset.v)P.vel=+b.dataset.v;else if(a==="mas")P.esc=E[Math.min(3,E.indexOf(P.esc)+1)]||1.15;else if(a==="menos")P.esc=E[Math.max(0,E.indexOf(P.esc)-1)];else if(a==="mov")P.mov=!P.mov;
 else if(a==="snd"){R.sonido&&R.sonido.alternar()}else if(a==="mus"){R.sonido&&R.sonido.alternarMusica()}else if(a==="vm"||a==="vp"){R.sonido&&R.sonido.volumen(R.sonido.vol()+(a==="vp"?.1:-.1))}
 else if(a==="inicio"){abrir(false);R.ir("portada")}
 else if(a==="borrar"){if(sure){R.reiniciar();return}sure=1;b.textContent="¿Seguro? Tocá otra vez";setTimeout(function(){sure=0;b.textContent="Borrar progreso"},4000)}
 apl()});
window.addEventListener("click",function(e){if(B.classList.contains("menu-abierto")&&!e.target.closest("#menu")){e.stopPropagation();e.preventDefault();abrir(false)}},true);
window.addEventListener("keydown",function(e){if(e.key==="Escape"){abrir(!B.classList.contains("menu-abierto"));return}if(B.classList.contains("menu-abierto"))e.stopPropagation()},true);
apl();})();
