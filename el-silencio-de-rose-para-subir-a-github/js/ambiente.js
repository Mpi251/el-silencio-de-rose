/* Parallax suave del fondo con el mouse; se desactiva con "reducir movimiento" */
(function(){var d=document.documentElement,r=0,x=0,y=0;
 var e0={clientX:innerWidth/2,clientY:innerHeight/2};window.addEventListener("mousemove",function(e){e0=e;x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;if(!r)r=requestAnimationFrame(function(){r=0;if(window.CONFIG&&CONFIG.reducirMovimiento)return;d.style.setProperty("--mx",x.toFixed(3));d.style.setProperty("--cx",e0.clientX+"px");d.style.setProperty("--cy",e0.clientY+"px");d.style.setProperty("--my",y.toFixed(3))})});
 var s=document.body;setInterval(function(){s.classList.toggle("sin-mov",!!(window.CONFIG&&CONFIG.reducirMovimiento))},1000)})();
