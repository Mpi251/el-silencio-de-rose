/* Reacciones: líneas extra que dependen de cómo Rose trató a cada personaje (afecto de Zlatko, vínculo con Misha, cautela).
   Se suman a los nodos ya escritos; no cambian caminos ni finales. */
(function(N){function v(id,si,texto){var n=N[id];if(!n)return;(n.variantes=n.variantes||[]).push({si:si,texto:texto})}
v("2.2",function(s){return s.afecto>=2},"Hay en su voz un cuidado que no esperaba; casi suena a disculpa por adelantado.");
v("2.2",function(s){return s.afecto<=-1},"No levanta la vista del registro. Me habla como a una empleada más.");
v("2.3",function(s){return s.vinculo>=3},"Misha me mira como quien confía en una sola persona en el mundo.");
v("2.3",function(s){return s.vinculo<=0},"Misha no me mira. No me lo reprocha, pero se nota.");
v("3.1",function(s){return s.vinculo>=3},"Misha reconoce mis pasos antes de verme y, por un segundo, los hombros se le aflojan.");
v("3.1",function(s){return s.vinculo<=0},"Se queda en el rincón más lejano, sin sacar los ojos de mis manos.");
v("4.0",function(s){return s.vinculo>=4},"Misha cierra los ojos y no se mueve, como quien entrega algo más que un LED.");
v("4.0",function(s){return s.vinculo<=0},"Se tensa cuando me acerco. Cada gesto que no tuve conmigo pesa ahora en la herramienta.");
v("4.2",function(s){return s.cautela>=4},"Mido cada palabra. Aprendí a no decir de más, ni siquiera a mi hermano.");
v("5.1",function(s){return s.afecto>=2},"No viene como una amenaza. Viene como alguien a quien le debo un poco de verdad.");
v("5.1",function(s){return s.afecto<=-2},"Ya no queda nada del hombre que se sentaba a mi mesa. Habla despacio, como quien ya decidió.");
v("5.3",function(s){return s.vinculo>=4},"Nos entendemos sin hablar. Creo que él también aprendió a leer mis silencios.");
v("5.3",function(s){return s.vinculo<=0},"Entre nosotros todavía hay una distancia que ninguno sabe cruzar.");
})(window.NODES);
