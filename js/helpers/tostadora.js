/* Tostadora: agachados o de pie; al levantarse, avisa si el grupo ya tuvo escena. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;

  window.Impro.helpers.tostadora = function (cont, ctx) {
    var dePie = false;
    var marcados = {};
    var grupos = {};    // clave del grupo -> número de escena
    var resultado = '';

    function clave() { return Object.keys(marcados).filter(function (k) { return marcados[k]; }).sort().join('|'); }

    function confirmar() {
      var k = clave();
      if (!k) { ui.aviso('Marca quiénes quedaron de pie'); return; }
      var nombres = k.split('|').map(function (i) { return ctx.jugadores[+i]; });
      var tipo = nombres.length === 1 ? 'monólogo de ' + nombres[0] : 'escena de ' + nombres.join(', ');
      if (grupos[k]) resultado = 'Continúa la ' + tipo + ' (escena ' + grupos[k] + ').';
      else {
        grupos[k] = Object.keys(grupos).length + 1;
        resultado = 'Nueva ' + tipo + ' (escena ' + grupos[k] + ').';
      }
      render();
    }

    function render() {
      ui.vaciar(cont);
      cont.appendChild(h('div', { class: 'grande-caja indicador' + (dePie ? ' alterno' : ''), 'aria-live': 'polite' }, [
        h('div', { class: 'etiqueta' }, 'Estado'),
        h('div', { class: 'grande-texto' }, dePie ? 'De pie' : 'Agachados')
      ]));
      cont.appendChild(h('div', { class: 'acciones' }, ui.boton('Campana', function () {
        dePie = !dePie; marcados = {}; resultado = ''; render();
      }, 'btn-amarillo btn-grande')));
      if (dePie) {
        cont.appendChild(h('fieldset', { class: 'eleccion' }, [
          h('legend', null, '¿Quiénes quedaron de pie?'),
          ctx.jugadores.map(function (n, i) {
            return h('label', { class: 'check' }, [
              h('input', { type: 'checkbox', checked: !!marcados[i], onchange: function (e) { marcados[i] = e.target.checked; resultado = ''; } }),
              ' ' + n
            ]);
          }),
          h('div', { class: 'acciones' }, ui.boton('Confirmar grupo', confirmar, 'btn-secundario'))
        ]));
        if (resultado) cont.appendChild(h('p', { class: 'tarjeta', 'aria-live': 'polite' }, resultado));
      }
      cont.appendChild(h('p', { class: 'estado-escena' }, 'Escenas distintas creadas: ' + Object.keys(grupos).length));
    }
    render();
  };
})();
