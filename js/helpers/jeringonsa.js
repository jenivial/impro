/* Jeringonsa y normal: indicador grande que alterna con la campana. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;

  window.Impro.helpers.jeringonsa = function (cont) {
    var jeringonsa = false;
    function render() {
      ui.vaciar(cont);
      cont.appendChild(h('div', { class: 'grande-caja indicador' + (jeringonsa ? ' alterno' : ''), 'aria-live': 'polite' }, [
        h('div', { class: 'etiqueta' }, 'Ahora se habla'),
        h('div', { class: 'grande-texto' }, jeringonsa ? 'Jeringonsa' : 'Normal')
      ]));
      cont.appendChild(h('div', { class: 'acciones' }, ui.boton('Campana', function () { jeringonsa = !jeringonsa; render(); }, 'btn-amarillo btn-grande')));
    }
    render();
  };
})();
