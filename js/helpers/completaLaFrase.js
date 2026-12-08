/* Completa la frase: parejas de improvisador y persona de apoyo, con el ejemplo. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;

  window.Impro.helpers.completaLaFrase = function (cont, ctx) {
    var parejas = [0, 1].map(function (i) {
      return h('div', { class: 'pareja' }, [
        h('div', null, [h('span', { class: 'etiqueta' }, 'Improvisador'), h('strong', null, ctx.jugadores[i])]),
        h('span', { class: 'flecha', 'aria-hidden': 'true' }, '↔'),
        h('div', null, [h('span', { class: 'etiqueta' }, 'Completa sus frases'), h('strong', null, ctx.apoyo[i] || 'Persona del público ' + (i + 1))])
      ]);
    });
    cont.appendChild(h('div', { class: 'parejas' }, parejas));
    cont.appendChild(h('div', { class: 'tarjeta' }, [
      h('strong', null, 'Ejemplo (motor: "una tienda de ropa")'),
      h('p', null, 'Primer improvisador: "Buenos días, señor, ¿qué tal le parece este…?" y voltea a ver a su persona del público, que completa: "…sombrero de vaquero?".'),
      h('p', null, 'Segundo improvisador: "Me parece que ese sombrero de vaquero es…" y voltea a ver a su persona del público, que completa: "…demasiado pequeño para mi cabeza".'),
      h('p', null, 'La escena sigue a partir de lo que dijo el público.')
    ]));
  };
})();
