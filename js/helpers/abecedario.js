/* Abecedario: tablero de letras, temporizador de 3 s y cambio de jugador por error. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var BASE = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

  window.Impro.helpers.abecedario = function (cont, ctx) {
    var usarEnie = false;
    var letra = 'A';
    var empezado = false, terminado = false;
    var enEscena = [ctx.jugadores[0], ctx.jugadores[1]];
    var espera = ctx.jugadores[2];
    var turno = 0;
    var registro = [];
    var timer = ui.cuentaRegresiva({ segundos: 3, mensajeInicial: 'Toca "Empezar" para arrancar' });

    function letras() { return usarEnie ? BASE : BASE.filter(function (l) { return l !== 'Ñ'; }); }

    function siguiente() {
      if (!empezado) { empezado = true; timer.reiniciar(); render(); return; }
      var ls = letras(), i = ls.indexOf(letra);
      if (i === ls.length - 1) {
        terminado = true; timer.reposo('¡Llegaron a la Z!'); render(); return;
      }
      letra = ls[i + 1];
      turno = 1 - turno;
      timer.reiniciar();
      render();
    }

    function error(idx) {
      var sale = enEscena[idx];
      enEscena[idx] = espera;
      espera = sale;
      turno = idx;
      registro.unshift('Letra ' + letra + ': sale ' + sale + ', entra ' + enEscena[idx] + '.');
      if (empezado && !terminado) timer.reiniciar();
      render();
    }

    function render() {
      ui.vaciar(cont);
      var ls = letras(), iActual = ls.indexOf(letra);
      var tablero = h('div', { class: 'letras', 'aria-label': 'Tablero de letras' }, BASE.map(function (l) {
        var clase = 'letra';
        if (l === 'Ñ') clase += ' opcional' + (usarEnie ? '' : ' apagada');
        var i = ls.indexOf(l);
        if (i !== -1 && i < iActual) clase += ' hecha';
        if (l === letra) clase += ' actual';
        return h('span', { class: clase }, l);
      }));
      cont.appendChild(h('div', { class: 'ayuda-fila' }, [
        h('div', { class: 'grande-caja' }, [h('div', { class: 'etiqueta' }, 'Letra actual'), h('div', { class: 'grande' }, letra)]),
        timer.el
      ]));
      cont.appendChild(h('p', { class: 'estado-escena' }, [
        h('strong', null, 'En escena: '), enEscena.join(' y '), ' · ',
        h('strong', null, 'Espera: '), espera,
        empezado && !terminado ? [' · ', h('strong', null, 'Turno de: '), enEscena[turno]] : null
      ]));
      cont.appendChild(h('div', { class: 'acciones' }, [
        ui.boton(empezado ? 'Siguiente letra' : 'Empezar con la A', siguiente, 'btn-amarillo btn-grande', { disabled: terminado }),
        enEscena.map(function (n, idx) { return ui.boton('Error de ' + n, function () { error(idx); }, 'btn-secundario'); })
      ]));
      cont.appendChild(h('label', { class: 'check' }, [
        h('input', { type: 'checkbox', checked: usarEnie, onchange: function (e) {
          usarEnie = e.target.checked;
          if (!usarEnie && letra === 'Ñ') letra = 'O';
          render();
        } }),
        ' Usar la Ñ (opcional)'
      ]));
      cont.appendChild(tablero);
      if (terminado) cont.appendChild(h('p', { class: 'tarjeta' }, '¡Llegaron a la Z! El juego terminó.'));
      if (registro.length) cont.appendChild(h('div', { class: 'registro' }, [h('strong', null, 'Errores'), h('ul', null, registro.map(function (r) { return h('li', null, r); }))]));
    }
    render();
  };
})();
