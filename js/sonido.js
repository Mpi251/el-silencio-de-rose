/* Sonido generado en el navegador con Web Audio: no usa archivos de audio.
   Dos capas: ambiente (viento, zumbidos, agua…) y música instrumental (piano suave + colchón de cuerdas).
   En los momentos tensos (LED rojo, golpes, escenas en negro) queda solo el ambiente o silencio.
   Se activa con el primer toque o tecla (los navegadores no permiten sonido antes). Desde el menú se puede
   apagar todo, apagar solo la música o cambiar el volumen. */
(function(){"use strict";var R=window.ROSE,B=document.body,K="rose_snd2",P={on:true,mus:true,amb:true,vol:.7},AMB=4.2,
 ctx=null,cmp=null,ub=null,master=null,musBus=null,rev=null,an=null,ruido=null,escena=null,clave=null,pend=null,timers=[],mus=null,musClave=null,penN=null;
try{Object.assign(P,JSON.parse(localStorage.getItem(K))||{})}catch(e){}
function guardar(){try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}}
var mf=function(m){return 440*Math.pow(2,(m-69)/12)};
/* ---------- ambiente (n = ruido filtrado, o = tono continuo, e = eventos sueltos) ---------- */
var ESC={
 "0":[{w:["lowpass",420,.5],g:.04,l:[.06,.5]},{w:["bandpass",1100,.7],g:.008,l:[.1,.8]},{e:"grillo",c:[3,6],g:.35},{e:"pajaro",c:[25,45],g:.25}],
 "1":[{n:["lowpass",520,.7],g:.07,l:[.09,.6]},{o:58,g:.025},{e:"tic",c:[1.1,1.1],g:.5}],
 "1.5":[{n:["lowpass",260,.6],g:.05},{o:98,g:.02,l:[.06,.4]},{e:"tic",c:[2,2],g:.7}],
 "2":[{o:120,g:.022},{o:240,g:.008},{o:60,g:.02},{n:["highpass",6500,.5],g:.012},{e:"gota",c:[3,8],g:.6}],
 "3":[{n:["bandpass",650,1.3],g:.1,l:[.11,.7]},{n:["lowpass",220,.6],g:.06,l:[.07,.5]},{e:"crujido",c:[9,18],g:.5}],
 "4":[{n:["bandpass",900,.5],g:.07,l:[.28,.5]},{o:49,g:.05,l:[.05,.3]},{o:73.4,g:.03},{e:"eco",c:[11,22],g:.5}],
 "5":[{n:["lowpass",380,.6],g:.13,l:[.08,.6]},{n:["highpass",3200,.4],g:.01}],

 "fin":[{w:["lowpass",300,.5],g:.04,l:[.05,.5]},{e:"gota",c:[6,12],g:.35}],
 "fuera":[{w:["lowpass",480,.5],g:.05,l:[.07,.55]},{w:["bandpass",1100,.7],g:.012,l:[.11,.8]},{e:"pajaro",c:[5,12],g:.5}],
 "noche":[{w:["lowpass",360,.5],g:.04,l:[.06,.5]},{e:"grillo",c:[1.5,3],g:.5},{e:"pajaro",c:[40,70],g:.2}],
 "rio":[{w:["bandpass",520,.55],g:.06,l:[.13,.35]},{w:["lowpass",240,.5],g:.04},{e:"grillo",c:[3,6],g:.35}],
 "casa":[{w:["lowpass",150,.5],g:.035,l:[.05,.3]},{e:"tic",c:[9,16],g:.3}],
 "galpon":[{w:["lowpass",260,.5],g:.04,l:[.06,.4]},{w:["bandpass",750,2],g:.008,l:[.09,.9]},{e:"gota",c:[6,13],g:.4}],
 "banco":[{o:60,g:.016},{w:["lowpass",170,.5],g:.03},{e:"tic",c:[2,3.2],g:.35}],
 "inver":[{w:["lowpass",300,.5],g:.035,l:[.07,.4]},{e:"gota",c:[4,9],g:.35},{e:"pajaro",c:[14,26],g:.3}]};

/* ---------- música: acordes (notas MIDI) y tempo de cada escena ---------- */
var Am=[57,60,64],F=[53,57,60],C=[48,52,55],G=[55,59,62],Dm=[50,53,57],Bb=[46,50,53],Em=[52,55,59],D=[50,54,57],E=[52,56,59];
var MUS={
 "0":{bpm:56,ch:[Am,F,C,G],v:.9},
 "1":{bpm:58,ch:[Am,Dm,F,E],v:.9},
 "1.5":{bpm:62,ch:[C,Am,F,G],v:.9},
 "2":{bpm:54,ch:[Dm,Bb,F,C],v:.8},
 "3":{bpm:54,ch:[Dm,Bb,F,C],v:.85},
 "4":{bpm:60,ch:[Em,C,G,D],v:.85},
 "5":{bpm:58,ch:[C,G,Am,F],v:.95},
 "F1":{bpm:64,ch:[C,G,Am,F],v:1},
 "fin":{bpm:50,ch:[Am,F,C,G],v:.8}};
var PAT=[0,1,2,1,3,2,1,2];
function impulso(){var L=ctx.sampleRate*3.2,b=ctx.createBuffer(2,L,ctx.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}return b}
function iniciar(){if(ctx||!P.on)return;var A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ctx=new A()}catch(e){return}
 var comp=cmp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;comp.attack.value=.01;comp.release.value=.3;
 master=ctx.createGain();master.gain.value=0;master.connect(comp);comp.connect(ctx.destination);ub=ctx.createGain();ub.gain.value=1;ub.connect(comp);
 an=ctx.createAnalyser();an.fftSize=1024;comp.connect(an);
 var L=ctx.sampleRate*4,b=ctx.createBuffer(1,L,ctx.sampleRate),d=b.getChannelData(0),u=0;for(var i=0;i<L;i++){var w=Math.random()*2-1;u=(u+.02*w)/1.02;d[i]=u*3.2}ruido=b;
 rev=ctx.createConvolver();rev.buffer=impulso();var rg=ctx.createGain();rg.gain.value=.55;rev.connect(rg);rg.connect(master);
 musBus=ctx.createGain();musBus.gain.value=1.25;musBus.connect(master);var send=ctx.createGain();send.gain.value=.6;musBus.connect(send);send.connect(rev);
 master.gain.setTargetAtTime(P.vol*1.15,ctx.currentTime,1.2);if(pend)poner(pend,penN)}
function lfo(v,hz,pr,sal){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=hz;g.gain.value=pr*v;o.connect(g);g.connect(sal);o.start();return o}
function evento(k,g,sal){var t=ctx.currentTime,o,e=ctx.createGain(),f;e.connect(sal);g*=AMB*.8;
 if(k==="tic"){o=ctx.createBufferSource();o.buffer=ruido;f=ctx.createBiquadFilter();f.type="bandpass";f.frequency.value=2200;f.Q.value=3;o.connect(f);f.connect(e);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*.5,t+.004);e.gain.exponentialRampToValueAtTime(.0001,t+.07);o.start(t,Math.random()*2);o.stop(t+.1)}
 else if(k==="gota"){o=ctx.createOscillator();o.frequency.setValueAtTime(1100,t);o.frequency.exponentialRampToValueAtTime(420,t+.12);o.connect(e);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*.05,t+.005);e.gain.exponentialRampToValueAtTime(.0001,t+.25);o.start(t);o.stop(t+.3)}
 else if(k==="crujido"){o=ctx.createOscillator();o.type="sawtooth";o.frequency.setValueAtTime(62,t);o.frequency.linearRampToValueAtTime(88,t+.5);f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=260;o.connect(f);f.connect(e);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*.05,t+.2);e.gain.linearRampToValueAtTime(0,t+.7);o.start(t);o.stop(t+.8)}
 else if(k==="pajaro"){var nb=2+Math.floor(Math.random()*3),fb=2300+Math.random()*1400;for(var q=0;q<nb;q++){var oo=ctx.createOscillator(),ee=ctx.createGain(),tt=t+q*.14;oo.frequency.setValueAtTime(fb,tt);oo.frequency.exponentialRampToValueAtTime(fb*1.35,tt+.07);oo.connect(ee);ee.connect(e);ee.gain.setValueAtTime(0,tt);ee.gain.linearRampToValueAtTime(g*.03,tt+.01);ee.gain.exponentialRampToValueAtTime(.0001,tt+.1);oo.start(tt);oo.stop(tt+.12)}}
 else if(k==="grillo"){for(var q=0;q<4;q++){var oo=ctx.createOscillator(),ee=ctx.createGain(),tt=t+q*.085;oo.frequency.value=4300;oo.connect(ee);ee.connect(e);ee.gain.setValueAtTime(0,tt);ee.gain.linearRampToValueAtTime(g*.018,tt+.015);ee.gain.exponentialRampToValueAtTime(.0001,tt+.06);oo.start(tt);oo.stop(tt+.08)}}
 else if(k==="eco"){o=ctx.createOscillator();o.frequency.value=1318.5;o.connect(e);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*.016,t+.02);e.gain.exponentialRampToValueAtTime(.0001,t+2.6);o.start(t);o.stop(t+2.7)}}
function construir(lista){var s=ctx.createGain(),nodos=[];s.gain.value=0;s.connect(master);
 lista.forEach(function(c){
  if(c.e){var ev=function(){if(!escena||escena.s!==s)return;evento(c.e,c.g,s);timers.push(setTimeout(ev,(c.c[0]+Math.random()*(c.c[1]-c.c[0]||1))*1000))};timers.push(setTimeout(ev,(c.c[0]+Math.random()*2)*1000));return}
  var g=ctx.createGain(),src,v=c.g*AMB;g.gain.value=v;
  if(c.w){src=ctx.createBufferSource();src.buffer=ruido;src.loop=true;var f=ctx.createBiquadFilter();f.type=c.w[0];f.frequency.value=c.w[1];f.Q.value=c.w[2];src.connect(f);f.connect(g);src.start(0,Math.random()*3)}
  else if(c.n){if(c.n[0]==="highpass"){return}var bf=Math.max(55,Math.min(110,c.n[1]/6));src=ctx.createOscillator();src.type="sine";src.frequency.value=bf;src.detune.value=-6;var s2=ctx.createOscillator();s2.type="sine";s2.frequency.value=bf*1.5;s2.detune.value=5;var g3=ctx.createGain();g3.gain.value=.35;src.connect(g);s2.connect(g3);g3.connect(g);src.start();s2.start();nodos.push(s2)}
  else{src=ctx.createOscillator();src.frequency.value=c.o;src.connect(g);src.start()}
  g.connect(s);nodos.push(src);if(c.l)nodos.push(lfo(v,c.l[0],c.l[1],g.gain))});
 return{s:s,nodos:nodos}}
/* ---------- música ---------- */
function nota(f,t,dur,v,sal){var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();o.type="sawtooth";o2.type="sine";o.frequency.value=f;o2.frequency.value=f*2.003;o.detune.value=-7;
 lp.type="lowpass";lp.Q.value=2.2;lp.frequency.setValueAtTime(2400,t);lp.frequency.exponentialRampToValueAtTime(420,t+dur*.8);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.55,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 var g2=ctx.createGain();g2.gain.value=.3;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(lp);lp.connect(sal);o.start(t);o2.start(t);o.stop(t+dur+.1);o2.stop(t+dur+.1)}
function colchon(ch,t,dur,sal,v,att){var at=att||dur*.4;ch.concat([ch[0]-12]).forEach(function(m,j){[-9,0,9].forEach(function(c){var o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();o.type="sawtooth";o.frequency.value=mf(m-(j===3?12:0));o.detune.value=c;lp.type="lowpass";lp.Q.value=1.4;
 lp.frequency.setValueAtTime(260,t);lp.frequency.linearRampToValueAtTime(980,t+dur*.55);lp.frequency.linearRampToValueAtTime(300,t+dur+1.5);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.034,t+at);g.gain.linearRampToValueAtTime(v*.034,t+dur*.75);g.gain.linearRampToValueAtTime(0,t+dur+2);o.connect(lp);lp.connect(g);g.connect(sal);o.start(t);o.stop(t+dur+2.2)})})}
var rapido=false;function arrancarMusica(k){var d=MUS[k];if(!d||!ctx)return null;var m={k:k,g:ctx.createGain(),vivo:true,tm:null,b:0,rap:rapido},beat=75/d.bpm;m.g.gain.value=0;m.g.connect(musBus);m.g.gain.setTargetAtTime(0,ctx.currentTime,.1);
 function paso(){if(!m.vivo)return;var t=ctx.currentTime+.05,ph=m.b%110,i=m.b%32;if(ph===0)m.g.gain.setTargetAtTime(d.v*.62,t,m.rap?.6:3);if(ph===40)m.g.gain.setTargetAtTime(0,t,4);if(ph>=40){m.b++;m.tm=setTimeout(paso,beat*1000);return}var ci=Math.floor(i/8),ch=d.ch[ci],todas=ch.concat(ch.map(function(x){return x+12}),ch.map(function(x){return x+24}));
  if(i%8===0)colchon(ch,t,beat*8,m.g,d.v,m.rap&&m.b<8?1.1:0);
  var s=PAT[i%8],nt=todas[s+ (i%16<8?3:2)];if(nt!=null&&(m.rap&&m.b<3||Math.random()<.34))nota(mf(nt),t,beat*3.4,.1*d.v*(.75+Math.random()*.5),m.g);
  if(i%4===0&&Math.random()<.6){var me=ch[Math.floor(Math.random()*3)]+24+(Math.random()<.25?2:0);nota(mf(me),t+beat*.5,beat*5,.075*d.v,m.g)}
  if(i%8===0)nota(mf(ch[0]-24),t,beat*8,.2*d.v,m.g);
  m.b++;m.tm=setTimeout(paso,beat*1000)}
 paso();return m}
function pararMusica(m){if(!m)return;m.vivo=false;clearTimeout(m.tm);try{m.g.gain.setTargetAtTime(0,ctx.currentTime,1.1)}catch(e){}setTimeout(function(){try{m.g.disconnect()}catch(e){}},9000)}
function ajustarMusica(k,quiere){var ok=quiere&&P.on&&P.mus&&MUS[k];if(!ctx)return;
 if(!ok){if(mus){pararMusica(mus);mus=null;musClave=null}return}
 if(mus&&musClave===k)return;if(mus)pararMusica(mus);mus=arrancarMusica(k);musClave=k}
/* ---------- escenas ---------- */
function poner(k,n){pend=k;penN=n;if(!ctx||!P.on)return;var t=ctx.currentTime;
 var a=lugarDe(n,k);if(a!==clave){clave=a;var ant=escena;timers.forEach(clearTimeout);timers=[];
  escena=construir(ESC[a]||ESC["0"]);escena.s.gain.setTargetAtTime(P.amb?1:0,t,1.4);
  if(ant){ant.s.gain.setTargetAtTime(0,t,1.2);setTimeout(function(){ant.nodos.forEach(function(x){try{x.stop()}catch(e){}});try{ant.s.disconnect()}catch(e){}},6000)}}
 ajustarMusica(k,!tenso(n));silencio(!!(n&&n.negro))}
function tenso(n){return !!(n&&(n.negro||n.choque||B.dataset.led==="rojo"))}
var LUG={"fuera":"1.1c 1.2 1.2a 1.2d 1.2e B2 B5 3.2 3.2a 3.2c 3.2d 4.1d 4.5b 4.5c 5.1 5.1a 5.1b 5.1c",
 "noche":"1.2g 3.1c 4.4a 4.4a2 4.4a3 4.4a4 4.4a5 4.4d 4.4e","rio":"4.4b 4.4c","galpon":"3.1 3.1a 3.1b 3.1d 3.1e 3.1f 3.1g 4.1 4.1a 4.1b 4.1c",
 "banco":"1.2b","inver":"5.4 5.4a 5.4b 5.4c 5.5 F1"},LM={};Object.keys(LUG).forEach(function(k){LUG[k].split(" ").forEach(function(i){LM[i]=k})});
function lugarDe(n,k){if(!n||n.acto==null||n.acto===0&&!n.final)return k;if(n.final&&n.id!=="F1")return"fin";return LM[n.id]||"casa"}
function claveDe(n){if(!n)return"0";if(n.final)return n.id==="F1"?"F1":"fin";return String(n.acto==null?0:n.acto)}
function silencio(si){if(!ctx||!master)return;master.gain.setTargetAtTime(si?P.vol*.1:P.vol*1.15,ctx.currentTime,si?.3:1.4)}
function arrancar(){if(!P.on)return;iniciar();if(ctx&&ctx.state==="suspended")ctx.resume()}
["pointerdown","keydown","touchstart"].forEach(function(e){document.addEventListener(e,arrancar,{capture:true})});
var prev=R.alRender;R.alRender=function(n){if(prev)prev(n);poner(claveDe(n),n)};
function apagarTodo(){if(!ctx)return;master.gain.setTargetAtTime(0,ctx.currentTime,.3);var e=escena,m=mus;clave=null;mus=null;musClave=null;timers.forEach(clearTimeout);timers=[];if(m){m.vivo=false;clearTimeout(m.tm)}
 setTimeout(function(){if(!P.on){if(e){e.nodos.forEach(function(x){try{x.stop()}catch(z){}});try{e.s.disconnect()}catch(z){}if(escena===e)escena=null}if(m){try{m.g.disconnect()}catch(z){}}}},900)}
/* ---------- sonidos de la interfaz: pasar el mouse por una opción (tic suave) y elegirla (dos notas + golpe grave) ---------- */
function ui(tipo){if(!ctx||!ub||!P.on)return;if(ctx.state==="suspended")ctx.resume();var t=ctx.currentTime+.005,v=.35+.65*P.vol,o,g,f;
 if(tipo==="hover"){o=ctx.createOscillator();g=ctx.createGain();f=ctx.createBiquadFilter();o.type="sine";o.frequency.setValueAtTime(1180,t);o.frequency.exponentialRampToValueAtTime(1580,t+.045);
  f.type="lowpass";f.frequency.value=3400;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05*v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.11);
  o.connect(f);f.connect(g);g.connect(ub);o.start(t);o.stop(t+.14);return}
 [[659.25,0],[987.77,.075]].forEach(function(n){var o1=ctx.createOscillator(),o2=ctx.createOscillator(),g1=ctx.createGain(),s=ctx.createGain();o1.type="triangle";o2.type="sine";o1.frequency.value=n[0];o2.frequency.value=n[0]*2;
  g1.gain.setValueAtTime(0,t+n[1]);g1.gain.linearRampToValueAtTime(.1*v,t+n[1]+.008);g1.gain.exponentialRampToValueAtTime(.0001,t+n[1]+.34);s.gain.value=.18;
  o1.connect(g1);o2.connect(s);s.connect(g1);g1.connect(ub);if(rev){var r=ctx.createGain();r.gain.value=.3;g1.connect(r);r.connect(rev)}o1.start(t+n[1]);o2.start(t+n[1]);o1.stop(t+n[1]+.4);o2.stop(t+n[1]+.4)});
 o=ctx.createOscillator();g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(95,t+.16);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16*v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.2);
 o.connect(g);g.connect(ub);o.start(t);o.stop(t+.24)}
document.addEventListener("mouseover",function(e){var o=e.target.closest&&e.target.closest(".opcion");if(o&&!o.contains(e.relatedTarget)&&!B.classList.contains("eligiendo"))ui("hover")});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".opcion"))ui("sel")},true);
R.sonido={activo:function(){return P.on},musica:function(){return P.mus},
 alternar:function(){P.on=!P.on;guardar();if(!P.on)apagarTodo();else{arrancar();if(ctx){master.gain.setTargetAtTime(P.vol*1.15,ctx.currentTime,.5);poner(pend||"0",penN)}}return P.on},
 ambiente:function(){return P.amb},
 alternarAmbiente:function(){P.amb=!P.amb;guardar();if(ctx&&P.on&&escena)escena.s.gain.setTargetAtTime(P.amb?1:0,ctx.currentTime,.5);return P.amb},
 alternarMusica:function(){P.mus=!P.mus;guardar();if(ctx&&P.on){rapido=true;ajustarMusica(pend||"0",!tenso(penN));rapido=false}return P.mus},
 volumen:function(v){P.vol=Math.max(.1,Math.min(1,Math.round(v*10)/10));guardar();if(ctx&&P.on)master.gain.setTargetAtTime(P.vol*1.15,ctx.currentTime,.2);return P.vol},vol:function(){return P.vol},
 estado:function(){return ctx?ctx.state:"sin iniciar"},
 nivel:function(){if(!an)return 0;var d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);var s=0;for(var i=0;i<d.length;i++)s+=d[i]*d[i];return Math.sqrt(s/d.length)}};
})();
