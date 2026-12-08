/* Objeción: quién objeta y a quién; aceptar intercambia a las dos personas. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;

  window.Impro.helpers.objecion = function (cont, ctx) {
    var enEscena = ctx.jugadores.slice(0, 2);
    var fuera = ctx.jugadores.slice(2, 4);
    var pendiente = null; // { quien: índice en fuera, a: índice en enEscena }
    var registro = [];

    function render() {
      ui.vaciar(cont);
      cont.appendChild(h('div', { class: 'roles' }, [
        h('div', { class: 'tarjeta rol' }, [h('span', { class: 'etiqueta' }, 'En escena'), h('strong', { class: 'grande-texto' }, enEscena.join(' y '))]),
        h('div', { class: 'tarjeta rol' }, [h('span', { class: 'etiqueta' }, 'Esperan fuera'), h('strong', { class: 'grande-texto' }, fuera.join(' y '))])
      ]));

      if (!pendiente) {
        cont.appendChild(h('div', { class: 'acciones' }, ui.boton('¡Objeción!', function () { pendiente = { quien: null, a: null }; render(); }, 'btn-amarillo btn-grande')));
      } else {
        cont.appendChild(h('fieldset', { class: 'eleccion' }, [
          h('legend', null, '¿Quién objeta?'),
          fuera.map(function (n, i) {
            return ui.boton(n, function () { pendiente.quien = i; render(); }, pendiente.quien === i ? 'btn-amarillo' : 'btn-secundario', { 'aria-pressed': pendiente.quien === i ? 'true' : 'false' });
          })
        ]));
        cont.appendChild(h('fieldset', { class: 'eleccion' }, [
          h('legend', null, '¿A quién?'),
          enEscena.map(function (n, i) {
            return ui.boton(n, function () { pendiente.a = i; render(); }, pendiente.a === i ? 'btn-amarillo' : 'btn-secundario', { 'aria-pressed': pendiente.a === i ? 'true' : 'false' });
          })
        ]));
        var listo = pendiente.quien !== null && pendiente.a !== null;
        cont.appendChild(h('div', { class: 'acciones' }, [
          ui.boton('Aceptar', function () {
            var entra = fuera[pendiente.quien], sale = enEscena[pendiente.a];
            enEscena[pendiente.a] = entra;
            fuera[pendiente.quien] = sale;
            registro.unshift('Aceptada: ' + entra + ' reemplaza a ' + sale + ' con su mismo personaje.');
            pendiente = null; render();
          }, 'btn-amarillo', { disabled: !listo }),
          ui.boton('Denegar', function () {
            registro.unshift('Denegada: ' + fuera[pendiente.quien] + ' objetó a ' + enEscena[pendiente.a] + '. La escena continúa.');
            pendiente = null; render();
          }, 'btn-secundario', { disabled: !listo }),
          ui.boton('Cancelar', function () { pendiente = null; render(); }, 'btn-chico')
        ]));
      }
      if (registro.length) cont.appendChild(h('div', { class: 'registro', 'aria-live': 'polite' }, [h('strong', null, 'Objeciones'), h('ul', null, registro.map(function (r) { return h('li', null, r); }))]));
    }
    render();
  };
})();
