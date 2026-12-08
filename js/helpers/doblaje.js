/* Doblaje: quiénes ponen el cuerpo y quiénes ponen la voz. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;

  window.Impro.helpers.doblaje = function (cont, ctx) {
    function grupo(titulo, desc, nombres) {
      return h('div', { class: 'tarjeta rol' }, [
        h('span', { class: 'etiqueta' }, titulo),
        h('strong', { class: 'grande-texto' }, nombres.join(' y ')),
        h('p', null, desc)
      ]);
    }
    cont.appendChild(h('div', { class: 'roles' }, [
      grupo('Cuerpo (en escena, sin hablar)', 'Escuchan las voces y dan la corporalidad con gestos, movimientos y labios que cuadren con lo que se dice.', ctx.jugadores.slice(0, 2)),
      grupo('Voz (en las esquinas)', 'Observan la escena, hablan por los personajes y dan propuestas que se puedan seguir con el cuerpo.', ctx.jugadores.slice(2, 4))
    ]));
  };
})();
