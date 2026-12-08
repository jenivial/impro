/* Famosos: lista editable, nombres al azar sin repetir, mostrados uno por uno, y revelación final. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var POR_DEFECTO = [
    'Shakira', 'Gabriel García Márquez', 'Carlos Vives', 'Sofía Vergara', 'Juanes', 'James Rodríguez',
    'Frida Kahlo', 'Albert Einstein', 'Lionel Messi', 'Taylor Swift', 'Cristiano Ronaldo', 'Michael Jackson',
    'Cleopatra', 'Napoleón', 'Marilyn Monroe', 'Chespirito', 'Selena Quintanilla', 'Bad Bunny',
    'Karol G', 'Fernando Botero', 'Mafalda', 'Harry Potter', 'Spider-Man', 'La Mona Lisa'
  ];

  window.Impro.helpers.famosos = function (cont, ctx) {
    var lista = window.Impro.state.leerLista('famosos', POR_DEFECTO);
    var asignados = null, abierto = -1, revelado = false;

    function sortear() {
      var bolsa = lista.slice(), r = [];
      for (var i = 0; i < ctx.jugadores.length; i++) {
        if (!bolsa.length) bolsa = lista.slice();
        r.push(bolsa.splice(Math.floor(Math.random() * bolsa.length), 1)[0]);
      }
      asignados = r; abierto = -1; revelado = false;
      render();
    }

    function render() {
      ui.vaciar(cont);
      cont.appendChild(h('p', { class: 'estado-escena' }, [h('strong', null, 'Anfitrión: '), ctx.jugadores[0], ' · ', h('strong', null, 'Invitados: '), ctx.jugadores.slice(1).join(', ')]));
      if (!asignados) {
        cont.appendChild(h('div', { class: 'acciones' }, ui.boton('Sortear ' + ctx.jugadores.length + ' famosos', sortear, 'btn-amarillo btn-grande')));
      } else {
        cont.appendChild(h('p', null, 'Toca cada botón para ver el famoso y escribirlo en su papel sin que los demás lo vean. Vuelve a tocarlo para ocultarlo.'));
        cont.appendChild(h('ul', { class: 'lista-famosos' }, ctx.jugadores.map(function (j, i) {
          var visible = revelado || abierto === i;
          return h('li', null, [
            h('span', null, j + (i === 0 ? ' (anfitrión)' : '')),
            ui.boton(visible ? asignados[i] : 'Ver famoso', function () {
              abierto = abierto === i ? -1 : i;
              render();
            }, visible ? 'btn-amarillo' : 'btn-secundario', { 'aria-pressed': visible ? 'true' : 'false' })
          ]);
        })));
        cont.appendChild(h('div', { class: 'acciones' }, [
          ui.boton(revelado ? 'Ocultar todos' : 'Revelar quién era cada uno', function () { revelado = !revelado; abierto = -1; render(); }, 'btn-amarillo'),
          ui.boton('Sortear de nuevo', sortear, 'btn-chico')
        ]));
      }
      cont.appendChild(ui.listaEditable('famosos', POR_DEFECTO, 'Editar lista de famosos', function (l) { lista = l; }));
    }
    render();
  };
})();
