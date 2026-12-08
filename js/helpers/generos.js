/* Géneros: lista editable y un género al azar sin repetir hasta agotar la lista. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var POR_DEFECTO = [
    'Acción', 'Comedia', 'Drama', 'Novela mexicana', 'Novela coreana', 'Terror', 'Ciencia ficción',
    'Musical', 'Western', 'Suspenso', 'Cine mudo', 'Documental', 'Fantasía', 'Policiaco', 'Romántica'
  ];
  window.Impro.helpers.GENEROS_POR_DEFECTO = POR_DEFECTO;

  window.Impro.helpers.generos = function (cont) {
    var lista = window.Impro.state.leerLista('generos', POR_DEFECTO);
    var usados = [], actual = null;

    function campana() {
      var quedan = lista.filter(function (g) { return usados.indexOf(g) === -1; });
      if (!quedan.length) { usados = []; quedan = lista.slice(); }
      actual = ui.azar(quedan);
      usados.push(actual);
      render();
    }

    function render() {
      ui.vaciar(cont);
      cont.appendChild(h('div', { class: 'grande-caja', 'aria-live': 'polite' }, [
        h('div', { class: 'etiqueta' }, 'Género'),
        h('div', { class: 'grande-texto' }, actual || 'Empiecen la historia')
      ]));
      cont.appendChild(h('div', { class: 'acciones' }, ui.boton('Campana: nuevo género', campana, 'btn-amarillo btn-grande')));
      if (usados.length) cont.appendChild(h('p', { class: 'estado-escena' }, 'Ya salieron (' + usados.length + ' de ' + lista.length + '): ' + usados.join(', ')));
      cont.appendChild(ui.listaEditable('generos', POR_DEFECTO, 'Editar lista de géneros', function (l) { lista = l; usados = []; actual = null; render(); }));
    }
    render();
  };
})();
