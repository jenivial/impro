/* Cuadrado holandés: cuadrado con A, B, C y D, géneros y giro con la campana.
   Pendiente por confirmar (docs/JUEGOS.md): orden de parejas A-B, B-D, D-C, C-A. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var NOMBRES_VUELTA = ['Información básica', 'Conflicto', 'Solución'];

  window.Impro.helpers.cuadradoHolandes = function (cont, ctx) {
    var letras = ['A', 'B', 'C', 'D'];
    var personas = {};
    letras.forEach(function (l, i) { personas[l] = ctx.jugadores[i]; });
    var generos = { A: '', B: '', C: '', D: '' };
    // Posiciones: adelante izquierda (ai), adelante derecha (ad), atrás izquierda (ti), atrás derecha (td)
    var pos = { ai: 'A', ad: 'B', ti: 'C', td: 'D' };
    var campanas = 0;
    var listaGeneros = window.Impro.state.leerLista('generos', window.Impro.helpers.GENEROS_POR_DEFECTO || ['Acción', 'Comedia', 'Drama']);

    function girar() {
      // Sentido de las manecillas del reloj: el de adelante a la izquierda pasa atrás.
      pos = { ai: pos.ad, ad: pos.td, td: pos.ti, ti: pos.ai };
      campanas++;
      render();
    }

    function celda(clave, lugar) {
      var l = pos[clave];
      var enEscena = clave === 'ai' || clave === 'ad';
      return h('div', { class: 'celda' + (enEscena ? ' en-escena' : '') + (clave === 'ad' ? ' rige' : '') }, [
        h('span', { class: 'etiqueta' }, lugar),
        h('strong', null, l + ' · ' + personas[l]),
        h('span', null, generos[l] ? 'Género: ' + generos[l] : 'Sin género')
      ]);
    }

    function render() {
      ui.vaciar(cont);
      var vuelta = Math.floor(campanas / 4);
      var rige = pos.ad;
      cont.appendChild(h('div', { class: 'grande-caja' }, [
        h('div', { class: 'etiqueta' }, 'En escena · escena ' + (campanas + 1)),
        h('div', { class: 'grande-texto' }, personas[pos.ai] + ' y ' + personas[pos.ad]),
        h('div', null, 'Género que rige: ' + (generos[rige] || '(sin asignar)') + ' (de ' + rige + ')'),
        h('div', { class: 'etiqueta' }, vuelta < 3 ? 'Vuelta ' + (vuelta + 1) + ': ' + NOMBRES_VUELTA[vuelta] : 'Las cuatro historias ya deberían cerrar')
      ]));
      cont.appendChild(h('div', { class: 'cuadrado', 'aria-label': 'Cuadrado' }, [
        celda('ti', 'Atrás izquierda'), celda('td', 'Atrás derecha'),
        celda('ai', 'Adelante izquierda'), celda('ad', 'Adelante derecha (rige)')
      ]));
      cont.appendChild(h('div', { class: 'acciones' }, [
        ui.boton('Campana: girar', girar, 'btn-amarillo btn-grande'),
        ui.boton('Volver a empezar', function () { pos = { ai: 'A', ad: 'B', ti: 'C', td: 'D' }; campanas = 0; render(); }, 'btn-chico')
      ]));
      cont.appendChild(h('fieldset', { class: 'generos-asignados' }, [
        h('legend', null, 'Géneros que asigna el público'),
        letras.map(function (l) {
          var id = 'genero-' + l;
          return h('div', { class: 'campo-linea' }, [
            h('label', { for: id }, l + ' · ' + personas[l]),
            h('input', { id: id, type: 'text', value: generos[l], onchange: function (e) { generos[l] = e.target.value.trim(); render(); } }),
            ui.boton('Al azar', function () { generos[l] = ui.azar(listaGeneros); render(); }, 'btn-chico')
          ]);
        })
      ]));
      cont.appendChild(h('p', { class: 'nota-pendiente' }, 'Pendiente por confirmar: orden de parejas A y B, luego B y D, luego D y C, y luego C y A.'));
    }
    render();
  };
})();
