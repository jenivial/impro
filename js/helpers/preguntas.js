/* Preguntas: temporizador de 3 s y botones de eliminación con motivo. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var MOTIVOS = [
    'No dijo una pregunta en 3 segundos',
    'Devolvió o repitió la pregunta',
    'Hizo una afirmación'
  ];
  window.Impro.helpers.MOTIVOS_PREGUNTAS = MOTIVOS;

  window.Impro.helpers.preguntas = function (cont, ctx) {
    var timer = ui.cuentaRegresiva({ segundos: 3, mensajeInicial: 'Toca "Primera pregunta" para arrancar' });
    var eligiendo = null; // índice del jugador a eliminar
    var empezado = false;
    var perdio = null;    // { idx, motivo } en modo práctica

    function render() {
      ui.vaciar(cont);
      if (perdio) {
        cont.appendChild(h('div', { class: 'grande-caja', 'aria-live': 'assertive' }, [
          h('div', { class: 'etiqueta' }, 'Pierde'),
          h('div', { class: 'grande-texto' }, ctx.jugadores[perdio.idx]),
          h('div', null, perdio.motivo)
        ]));
        cont.appendChild(h('div', { class: 'acciones' }, ui.boton('Jugar otra vez', function () { perdio = null; empezado = false; timer.reposo(); render(); }, 'btn-amarillo')));
        return;
      }
      cont.appendChild(timer.el);
      cont.appendChild(h('div', { class: 'acciones' }, ui.boton(empezado ? 'Siguiente pregunta' : 'Primera pregunta', function () {
        empezado = true; timer.reiniciar(); render();
      }, 'btn-amarillo btn-grande')));

      if (eligiendo === null) {
        cont.appendChild(h('div', { class: 'acciones' }, ctx.jugadores.map(function (n, i) {
          return ui.boton('Eliminar a ' + n + '…', function () { eligiendo = i; render(); }, 'btn-secundario');
        })));
      } else {
        cont.appendChild(h('fieldset', { class: 'eleccion' }, [
          h('legend', null, '¿Por qué pierde ' + ctx.jugadores[eligiendo] + '?'),
          MOTIVOS.map(function (m) {
            return ui.boton(m, function () {
              var idx = eligiendo;
              eligiendo = null;
              timer.detener();
              if (ctx.onEliminar) ctx.onEliminar(idx, m, function () { render(); });
              else { perdio = { idx: idx, motivo: m }; render(); }
            }, 'btn-secundario btn-motivo');
          }),
          ui.boton('Cancelar', function () { eligiendo = null; render(); }, 'btn-chico')
        ]));
      }
    }
    render();
  };
})();
