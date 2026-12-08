/* Ascensor: entradas del 1 al 5 y regresos del 4 al 1. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var FASES = [1, 2, 3, 4, 5, 4, 3, 2, 1];

  window.Impro.helpers.ascensor = function (cont, ctx) {
    var paso = 0;

    function render() {
      ui.vaciar(cont);
      var n = FASES[paso];
      var subiendo = paso < 4;
      var titulo = paso === 0 ? 'Monólogo de ' + ctx.jugadores[0]
        : paso < 5 ? 'Entradas: escena de ' + n
        : 'Regreso: escena de ' + n;
      cont.appendChild(h('ol', { class: 'fases', 'aria-label': 'Fases' }, FASES.map(function (f, i) {
        return h('li', { class: 'fase' + (i === paso ? ' actual' : '') + (i < paso ? ' hecha' : ''), 'aria-current': i === paso ? 'step' : null }, String(f));
      })));
      cont.appendChild(h('div', { class: 'grande-caja' }, [h('div', { class: 'etiqueta' }, paso < 5 ? 'Entradas' : 'Regresos'), h('div', { class: 'grande-texto' }, titulo)]));
      cont.appendChild(h('p', { class: 'estado-escena' }, [h('strong', null, 'En escena: '), ctx.jugadores.slice(0, n).join(', ')]));
      if (paso === FASES.length - 1) cont.appendChild(h('p', { class: 'tarjeta' }, 'Se retomó la escena de uno: denle cierre.'));
      cont.appendChild(h('div', { class: 'acciones' }, [
        ui.boton('Entra el siguiente', function () { paso++; render(); }, 'btn-amarillo btn-grande', { disabled: !subiendo }),
        ui.boton('Sale el último', function () { paso++; render(); }, 'btn-amarillo btn-grande', { disabled: subiendo || paso >= FASES.length - 1 }),
        ui.boton('Volver a empezar', function () { paso = 0; render(); }, 'btn-chico')
      ]));
    }
    render();
  };
})();
