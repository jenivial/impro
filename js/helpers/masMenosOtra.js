/* Más, menos, otra: tres botones con su instrucción en grande y ejemplos a la vista. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var OPCIONES = [
    { id: 'mas', texto: 'Más', instruccion: 'Exagera o aumenta', ejemplo: 'caminar, trotar, correr' },
    { id: 'menos', texto: 'Menos', instruccion: 'Redúcelo', ejemplo: 'soy el presidente, soy el vicepresidente, soy un ministro' },
    { id: 'otra', texto: 'Otra', instruccion: 'Cámbialo', ejemplo: 'soy un hombre, soy una mujer, soy un elefante' }
  ];

  window.Impro.helpers.masMenosOtra = function (cont) {
    var actual = null;
    function render() {
      ui.vaciar(cont);
      cont.appendChild(h('div', { class: 'grande-caja', 'aria-live': 'polite' }, actual
        ? [h('div', { class: 'grande-texto' }, actual.texto.toUpperCase()), h('div', null, actual.instruccion)]
        : h('div', { class: 'grande-texto' }, 'Esperando la campana')));
      cont.appendChild(h('div', { class: 'acciones tres' }, OPCIONES.map(function (o) {
        return ui.boton(o.texto, function () { actual = o; render(); }, 'btn-amarillo btn-grande', { 'aria-pressed': actual === o ? 'true' : 'false' });
      })));
      cont.appendChild(h('ul', { class: 'ejemplos' }, OPCIONES.map(function (o) {
        return h('li', null, [h('strong', null, o.texto + ': '), o.ejemplo + '.']);
      })));
    }
    render();
  };
})();
