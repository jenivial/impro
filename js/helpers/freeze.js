/* Freeze: fila E1 P1 E2 P2 E3 P3 E4 y rotación con la campana. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;

  window.Impro.helpers.freeze = function (cont, ctx) {
    var fila = [];
    for (var i = 0; i < 4; i++) {
      fila.push({ clave: 'E' + (i + 1), nombre: ctx.jugadores[i] });
      if (i < 3) fila.push({ clave: 'P' + (i + 1), nombre: ctx.apoyo[i] || 'Público ' + (i + 1) });
    }
    var N = fila.length; // 7 escenas: (E1,P1) … (P3,E4) y la última (E4,E1)
    var escena = -1;      // -1: se mueven con la música antes de la primera campana
    var ultimoCambio = '';

    function campana() {
      if (escena >= 0) {
        var sale = fila[escena], queda = fila[(escena + 1) % N], entra = fila[(escena + 2) % N];
        ultimoCambio = 'Sale ' + sale.clave + ' (' + sale.nombre + '), queda ' + queda.clave + ' (' + queda.nombre + ') y entra ' + entra.clave + ' (' + entra.nombre + ').';
      } else {
        ultimoCambio = 'Freeze: desde la posición en que quedaron arranca la primera escena.';
      }
      escena++;
      render();
    }

    function render() {
      ui.vaciar(cont);
      var a = escena >= 0 ? escena : 0;
      var enEscena = [a, (a + 1) % N];
      cont.appendChild(h('ol', { class: 'fila-freeze', 'aria-label': 'Fila' }, fila.map(function (p, i) {
        var activa = enEscena.indexOf(i) !== -1;
        return h('li', { class: 'pos' + (p.clave[0] === 'P' ? ' publico' : '') + (activa ? ' en-escena' : '') }, [
          h('span', { class: 'etiqueta' }, p.clave), h('strong', null, p.nombre), activa ? h('span', { class: 'sr-only' }, ' (en escena)') : null
        ]);
      })));
      var titulo = escena < 0 ? 'Se mueven al ritmo: ' + fila[0].nombre + ' y ' + fila[1].nombre
        : 'Escena ' + (escena + 1) + ' de ' + N + ': ' + fila[enEscena[0]].nombre + ' y ' + fila[enEscena[1]].nombre;
      cont.appendChild(h('div', { class: 'grande-caja' }, h('div', { class: 'grande-texto' }, titulo)));
      if (ultimoCambio) cont.appendChild(h('p', { class: 'estado-escena', 'aria-live': 'polite' }, ultimoCambio));
      if (escena === N - 1) cont.appendChild(h('p', { class: 'tarjeta' }, 'Última escena: E4 y E1 cierran el círculo.'));
      cont.appendChild(h('div', { class: 'acciones' }, [
        ui.boton(escena < 0 ? 'Campana: freeze' : 'Campana: cambio', campana, 'btn-amarillo btn-grande', { disabled: escena >= N - 1 }),
        ui.boton('Volver a empezar', function () { escena = -1; ultimoCambio = ''; render(); }, 'btn-chico')
      ]));
    }
    render();
  };
})();
