/* Sonido generado en el navegador con Web Audio: no usa archivos de audio.
   Dos capas: ambiente (viento, zumbidos, agua…) y música instrumental (piano suave + colchón de cuerdas).
   En los momentos tensos (LED rojo, golpes, escenas en negro) queda solo el ambiente o silencio.
   Se activa con el primer toque o tecla (los navegadores no permiten sonido antes). Desde el menú se puede
   apagar todo, apagar solo la música o cambiar el volumen. */
(function(){"use strict";var R=window.ROSE,B=document.body,K="rose_snd2",P={on:true,mus:true,vol:.7},AMB=4.2,
 ctx=null,master=null,musBus=null,rev=null,an=null,ruido=null,escena=null,clave=null,pend=null,timers=[],mus=null,musClave=null,penN=null;
try{Object.assign(P,JSON.parse(localStorage.getItem(K))||{})}catch(e){}
function guardar(){try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}}
var mf=function(m){return 440*Math.pow(2,(m-69)/12)};
/* ---------- ambiente (n = ruido filtrado, o = tono continuo, e = eventos sueltos) ---------- */
var ESC={
 "0":[{o:82.4,g:.03,l:[.07,.4]},{n:["lowpass",380,.7],g:.05}],
 "1":[{n:["lowpass",520,.7],g:.07,l:[.09,.6]},{o:58,g:.025},{e:"tic",c:[1.1,1.1],g:.5}],
 "1.5":[{n:["lowpass",260,.6],g:.05},{o:98,g:.02,l:[.06,.4]},{e:"tic",c:[2,2],g:.7}],
 "2":[{o:120,g:.022},{o:240,g:.008},{o:60,g:.02},{n:["highpass",6500,.5],g:.012},{e:"gota",c:[3,8],g:.6}],
 "3":[{n:["bandpass",650,1.3],g:.1,l:[.11,.7]},{n:["lowpass",220,.6],g:.06,l:[.07,.5]},{e:"crujido",c:[9,18],g:.5}],
 "4":[{n:["bandpass",900,.5],g:.07,l:[.28,.5]},{o:49,g:.05,l:[.05,.3]},{o:73.4,g:.03},{e:"eco",c:[11,22],g:.5}],
 "5":[{n:["lowpass",380,.6],g:.13,l:[.08,.6]},{n:["highpass",3200,.4],g:.01}],
 "F1":[{n:["lowpass",420,.6],g:.04}],
 "fin":[{o:55,g:.05,l:[.04,.4]},{n:["lowpass",300,.6],g:.05,l:[.06,.5]}]};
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
 var comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;comp.attack.value=.01;comp.release.value=.3;
 master=ctx.createGain();master.gain.value=0;master.connect(comp);comp.connect(ctx.destination);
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
 else if(k==="eco"){o=ctx.createOscillator();o.frequency.value=1318.5;o.connect(e);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*.016,t+.02);e.gain.exponentialRampToValueAtTime(.0001,t+2.6);o.start(t);o.stop(t+2.7)}}
function construir(lista){var s=ctx.createGain(),nodos=[];s.gain.value=0;s.connect(master);
 lista.forEach(function(c){
  if(c.e){var ev=function(){if(!escena||escena.s!==s)return;evento(c.e,c.g,s);timers.push(setTimeout(ev,(c.c[0]+Math.random()*(c.c[1]-c.c[0]||1))*1000))};timers.push(setTimeout(ev,(c.c[0]+Math.random()*2)*1000));return}
  var g=ctx.createGain(),src,v=c.g*AMB;g.gain.value=v;
  if(c.n){src=ctx.createBufferSource();src.buffer=ruido;src.loop=true;var f=ctx.createBiquadFilter();f.type=c.n[0];f.frequency.value=c.n[1];f.Q.value=c.n[2];src.connect(f);f.connect(g);src.start(0,Math.random()*3)}
  else{src=ctx.createOscillator();src.frequency.value=c.o;src.connect(g);src.start()}
  g.connect(s);nodos.push(src);if(c.l)nodos.push(lfo(v,c.l[0],c.l[1],g.gain))});
 return{s:s,nodos:nodos}}
/* ---------- música ---------- */
function nota(f,t,dur,v,sal){var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();o.type="triangle";o2.type="sine";o.frequency.value=f;o2.frequency.value=f*2;
 lp.type="lowpass";lp.frequency.value=2600;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 var g2=ctx.createGain();g2.gain.value=.25;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(lp);lp.connect(sal);o.start(t);o2.start(t);o.stop(t+dur+.1);o2.stop(t+dur+.1)}
function colchon(ch,t,dur,sal,v){ch.forEach(function(m){[-5,5].forEach(function(c){var o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();o.type="triangle";o.frequency.value=mf(m-12);o.detune.value=c;lp.type="lowpass";lp.frequency.value=900;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.05,t+dur*.35);g.gain.linearRampToValueAtTime(v*.05,t+dur*.7);g.gain.linearRampToValueAtTime(0,t+dur+1.2);o.connect(lp);lp.connect(g);g.connect(sal);o.start(t);o.stop(t+dur+1.4)})})}
function arrancarMusica(k){var d=MUS[k];if(!d||!ctx)return null;var m={k:k,g:ctx.createGain(),vivo:true,tm:null,b:0},beat=60/d.bpm;m.g.gain.value=0;m.g.connect(musBus);m.g.gain.setTargetAtTime(0,ctx.currentTime,.1);
 function paso(){if(!m.vivo)return;var t=ctx.currentTime+.05,ph=m.b%110,i=m.b%32;if(ph===0)m.g.gain.setTargetAtTime(d.v*.62,t,3);if(ph===40)m.g.gain.setTargetAtTime(0,t,4);if(ph>=40){m.b++;m.tm=setTimeout(paso,beat*1000);return}var ci=Math.floor(i/8),ch=d.ch[ci],todas=ch.concat(ch.map(function(x){return x+12}),ch.map(function(x){return x+24}));
  if(i%8===0)colchon(ch,t,beat*8,m.g,d.v);
  var s=PAT[i%8],nt=todas[s+ (i%16<8?3:2)];if(nt!=null&&Math.random()<.62)nota(mf(nt),t,beat*2.6,.11*d.v*(.75+Math.random()*.5),m.g);
  if(i%4===0&&Math.random()<.6){var me=ch[Math.floor(Math.random()*3)]+24+(Math.random()<.25?2:0);nota(mf(me),t+beat*.5,beat*5,.075*d.v,m.g)}
  if(i%8===0)nota(mf(ch[0]-12),t,beat*6,.14*d.v,m.g);
  m.b++;m.tm=setTimeout(paso,beat*1000)}
 paso();return m}
function pararMusica(m){if(!m)return;m.vivo=false;clearTimeout(m.tm);try{m.g.gain.setTargetAtTime(0,ctx.currentTime,1.1)}catch(e){}setTimeout(function(){try{m.g.disconnect()}catch(e){}},9000)}
function ajustarMusica(k,quiere){var ok=quiere&&P.on&&P.mus&&MUS[k];if(!ctx)return;
 if(!ok){if(mus){pararMusica(mus);mus=null;musClave=null}return}
 if(mus&&musClave===k)return;if(mus)pararMusica(mus);mus=arrancarMusica(k);musClave=k}
/* ---------- escenas ---------- */
function poner(k,n){pend=k;penN=n;if(!ctx||!P.on)return;var t=ctx.currentTime;
 if(k!==clave){clave=k;var ant=escena;timers.forEach(clearTimeout);timers=[];
  escena=construir(ESC[k]||ESC["0"]);escena.s.gain.setTargetAtTime(1,t,1.4);
  if(ant){ant.s.gain.setTargetAtTime(0,t,1.2);setTimeout(function(){ant.nodos.forEach(function(x){try{x.stop()}catch(e){}});try{ant.s.disconnect()}catch(e){}},6000)}}
 ajustarMusica(k,!tenso(n));silencio(!!(n&&n.negro))}
function tenso(n){return !!(n&&(n.negro||n.choque||B.dataset.led==="rojo"))}
function claveDe(n){if(!n)return"0";if(n.final)return n.id==="F1"?"F1":"fin";return String(n.acto==null?0:n.acto)}
function silencio(si){if(!ctx||!master)return;master.gain.setTargetAtTime(si?P.vol*.1:P.vol*1.15,ctx.currentTime,si?.3:1.4)}
function arrancar(){if(!P.on)return;iniciar();if(ctx&&ctx.state==="suspended")ctx.resume()}
["pointerdown","keydown","touchstart"].forEach(function(e){document.addEventListener(e,arrancar,{capture:true})});
var prev=R.alRender;R.alRender=function(n){if(prev)prev(n);poner(claveDe(n),n)};
function apagarTodo(){if(!ctx)return;master.gain.setTargetAtTime(0,ctx.currentTime,.3);var e=escena,m=mus;clave=null;mus=null;musClave=null;timers.forEach(clearTimeout);timers=[];if(m){m.vivo=false;clearTimeout(m.tm)}
 setTimeout(function(){if(!P.on){if(e){e.nodos.forEach(function(x){try{x.stop()}catch(z){}});try{e.s.disconnect()}catch(z){}if(escena===e)escena=null}if(m){try{m.g.disconnect()}catch(z){}}}},900)}
R.sonido={activo:function(){return P.on},musica:function(){return P.mus},
 alternar:function(){P.on=!P.on;guardar();if(!P.on)apagarTodo();else{arrancar();if(ctx){master.gain.setTargetAtTime(P.vol*1.15,ctx.currentTime,.5);poner(pend||"0",penN)}}return P.on},
 alternarMusica:function(){P.mus=!P.mus;guardar();if(ctx&&P.on)ajustarMusica(clave||"0",!tenso(penN));return P.mus},
 volumen:function(v){P.vol=Math.max(.1,Math.min(1,Math.round(v*10)/10));guardar();if(ctx&&P.on)master.gain.setTargetAtTime(P.vol*1.15,ctx.currentTime,.2);return P.vol},vol:function(){return P.vol},
 estado:function(){return ctx?ctx.state:"sin iniciar"},
 nivel:function(){if(!an)return 0;var d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);var s=0;for(var i=0;i<d.length;i++)s+=d[i]*d[i];return Math.sqrt(s/d.length)}};
})();
