/* Introducción: dos pantallas con un punto-LED decorativo (azul en calma, amarillo cuando duda: el desvío). */
(function(){var R=window.ROSE,B=document.body;
var d=document.createElement("div");d.id="led-intro";d.setAttribute("aria-hidden","true");d.innerHTML='<i class="r1"></i><i class="r2"></i><i class="core"></i><p><span class="a">LED · azul · en calma</span><span class="b">LED · amarillo · duda</span></p>';B.appendChild(d);
var prev=R.alRender;R.alRender=function(n){if(prev)prev(n);var k=n&&(n.id==="intro1"?"1":n.id==="intro2"?"2":"");B.classList.toggle("intro",!!k);if(k)B.dataset.intro=k;else delete B.dataset.intro}})();
