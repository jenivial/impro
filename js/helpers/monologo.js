/* Monólogo: turno del finalista y recordatorio de las recomendaciones.
   El temporizador configurable es el de la escena (pantalla de juego). */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;

  window.Impro.helpers.monologo = function (cont, ctx) {
    cont.appendChild(h('div', { class: 'grande-caja' }, [
      h('div', { class: 'etiqueta' }, ctx.turno || 'En escena'),
      h('div', { class: 'grande-texto' }, ctx.jugadores[0])
    ]));
    cont.appendChild(h('div', { class: 'tarjeta' }, [
      h('strong', null, 'Recuerda'),
      h('ul', null, [
        h('li', null, 'Una historia con inicio, desarrollo y cierre.'),
        h('li', null, 'Define quién es el personaje.'),
        h('li', null, 'Define qué quiere el personaje.')
      ])
    ]));
  };
})();
