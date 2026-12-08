/* Navegación y pantallas. La lógica de sorteo y puntajes vive en session.js y scoring.js. */
(function () {
  'use strict';
  var Impro = window.Impro;
  var ui = Impro.ui, h = ui.h, boton = ui.boton;
  var S = Impro.session, P = Impro.scoring, G = Impro.games, st = Impro.state;
  var main;

  // ---------- utilidades ----------

  function ses() { return st.sesion; }
  function guardar() { st.guardar(); }
  function nombre(pid) { var p = S.participante(ses(), pid); return p ? p.nombre : '?'; }
  function nombres(ids) { return ids.map(nombre); }
  function lista(arr) {
    if (arr.length <= 1) return arr.join('');
    return arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];
  }
  function apoyoNombres(borrador, juego) {
    if (!juego.apoyo) return [];
    if (borrador.apoyo.length) return nombres(borrador.apoyo);
    var r = [];
    for (var i = 0; i < juego.apoyo; i++) r.push('Público ' + (i + 1));
    return r;
  }

  function ir(pantalla, params) {
    ui.limpiar();
    ui.vaciar(main);
    pantallas[pantalla](params || {});
    window.scrollTo(0, 0);
    var t = main.querySelector('h1, h2');
    if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
  }

  function titulo(texto, sub) {
    return h('div', { class: 'titulo-pantalla' }, [h('h1', null, texto), sub ? h('p', { class: 'sub' }, sub) : null]);
  }
  function acciones(hijos, clase) { return h('div', { class: 'acciones ' + (clase || '') }, hijos); }
  function tarjeta(hijos, clase) { return h('div', { class: 'tarjeta ' + (clase || '') }, hijos); }

  function tituloJuego(juego, extra) {
    var etiqueta = G.etiqueta(juego);
    return h('div', { class: 'titulo-juego' }, [
      h('h1', null, juego.nombre),
      etiqueta ? h('span', { class: 'tag' }, etiqueta) : null,
      extra || null
    ]);
  }

  function reglas(juego, abiertas) {
    return h('details', { class: 'reglas', open: !!abiertas }, [
      h('summary', null, 'Reglas'),
      juego.reglas.map(function (r) {
        return h('div', { class: 'regla' }, [
          h('h3', null, r[0]),
          Array.isArray(r[1]) ? h('ul', null, r[1].map(function (x) { return h('li', null, x); })) : h('p', null, r[1])
        ]);
      })
    ]);
  }

  function personasJuego(juego) {
    var t = juego.jugadores + ' jugador' + (juego.jugadores === 1 ? '' : 'es');
    if (juego.apoyo) t += ' + ' + juego.apoyo + ' de apoyo';
    return t;
  }

  // Pantalla común de juego (sesión, eliminación, final y biblioteca).
  function pantallaJuego(o) {
    var juego = o.juego;
    main.appendChild(tituloJuego(juego));
    main.appendChild(h('p', { class: 'personas' }, [
      h('strong', null, 'Jugadores: '), lista(o.jugadores),
      o.apoyo && o.apoyo.length ? [' · ', h('strong', null, 'Apoyo: '), lista(o.apoyo)] : null
    ]));
    if (o.antes) main.appendChild(o.antes);
    if (juego.id !== 'preguntas') main.appendChild(ui.temporizadorEscena(3).el);
    var zona = h('section', { class: 'ayuda', 'aria-label': 'Ayuda del juego' });
    main.appendChild(zona);
    var ctx = { juego: juego, jugadores: o.jugadores, apoyo: o.apoyo || [], modo: o.modo, onEliminar: o.onEliminar, turno: o.turno };
    Impro.helpers[juego.ayuda](zona, ctx);
    main.appendChild(reglas(juego, o.modo === 'practica'));
    if (o.pie) main.appendChild(acciones(o.pie, 'pie'));
  }

  function selectorPuntaje(etiqueta, id, valor, onCambio) {
    return h('fieldset', { class: 'puntaje' }, [
      h('legend', { id: id }, etiqueta),
      h('div', { class: 'puntaje-botones', role: 'group', 'aria-labelledby': id }, [1, 2, 3, 4, 5].map(function (n) {
        return h('button', {
          type: 'button', id: id + '-' + n, class: 'puntaje-btn' + (valor === n ? ' elegido' : ''),
          'aria-pressed': valor === n ? 'true' : 'false',
          onclick: function () { onCambio(n); }
        }, String(n));
      }))
    ]);
  }

  function tablaRanking(filas, opciones) {
    opciones = opciones || {};
    return h('table', { class: 'ranking' + (opciones.atenuada ? ' atenuada' : '') }, [
      opciones.caption ? h('caption', null, opciones.caption) : null,
      h('thead', null, h('tr', null, [h('th', { scope: 'col' }, '#'), h('th', { scope: 'col' }, 'Nombre'), h('th', { scope: 'col' }, 'Promedio'), h('th', { scope: 'col' }, 'Escenas')])),
      h('tbody', null, filas.map(function (f, i) {
        var marca = f.eliminado ? ' (eliminado)' : (!f.activo ? ' (no está)' : '');
        return h('tr', null, [
          h('td', null, opciones.atenuada ? '—' : String(i + 1)),
          h('th', { scope: 'row' }, f.nombre + marca),
          h('td', null, P.formatear(f.promedio)),
          h('td', null, String(f.escenas))
        ]);
      }))
    ]);
  }

  // ---------- pantallas ----------

  var pantallas = {};

  // 1. Inicio
  pantallas.inicio = function () {
    var guardada = st.hayGuardada();
    main.appendChild(h('div', { class: 'portada' }, [
      h('h1', { class: 'portada-titulo' }, 'Improbando'),
      h('p', { class: 'sub' }, 'Sesiones de práctica de juegos de impro')
    ]));
    main.appendChild(acciones([
      boton('Nueva sesión', function () {
        if (guardada) ui.confirmar('Ya hay una sesión guardada. Si empiezas una nueva, se borrará. ¿Continuar?', nueva, 'Sí, empezar de cero');
        else nueva();
      }, guardada ? 'btn-amarillo btn-grande' : 'btn-principal btn-grande'),
      guardada ? boton('Retomar sesión', retomar, 'btn-principal btn-grande') : null,
      boton('Biblioteca de juegos', function () { ir('biblioteca'); }, 'btn-amarillo btn-grande')
    ], 'columna'));
    if (guardada) {
      main.appendChild(acciones(boton('Reiniciar y borrar datos', function () {
        ui.confirmar('Se borrará la sesión guardada en este navegador. ¿Continuar?', function () { st.borrar(); ir('inicio'); }, 'Sí, borrar');
      }, 'btn-chico'), 'fin'));
    }
  };

  function nueva() { st.nueva(); ir('participantes'); }

  function retomar() {
    var s = st.cargar();
    if (!s) { ir('inicio'); return; }
    if (!s.iniciada) ir('participantes');
    else if (s.fase === 'cerrada') ir('resultados');
    else if (s.fase === 'final') ir('final');
    else if (s.fase === 'eliminacion') ir('eliminacion');
    else ir('sorteo');
  }

  // 2. Participantes
  pantallas.participantes = function (params) {
    var s = ses();
    var editando = params.editando || null;
    main.appendChild(titulo('Sesión'));

    var inputSesion = h('input', { id: 'nombre-sesion', type: 'text', value: s.nombre, onchange: function (e) { s.nombre = e.target.value.trim() || 'Práctica'; guardar(); } });
    main.appendChild(h('div', { class: 'campo' }, [h('label', { for: 'nombre-sesion' }, 'Nombre de la sesión'), inputSesion]));

    var inputNombre = h('input', { id: 'nuevo-participante', type: 'text', autocomplete: 'off', placeholder: 'Nombre del participante' });
    main.appendChild(h('form', { class: 'campo-linea', onsubmit: function (e) {
      e.preventDefault();
      var n = inputNombre.value.trim();
      if (!n) { inputNombre.focus(); return; }
      S.agregarParticipante(s, n);
      guardar();
      ir('participantes');
      var i = document.getElementById('nuevo-participante'); if (i) i.focus();
    } }, [
      h('label', { for: 'nuevo-participante', class: 'sr-only' }, 'Nombre del participante'),
      inputNombre,
      h('button', { type: 'submit', class: 'btn btn-amarillo' }, 'Agregar')
    ]));

    main.appendChild(h('ul', { class: 'participantes' }, s.participantes.map(function (p) {
      var tieneHistoria = P.escenasJugadas(s, p.id) > 0 || s.escenas.some(function (e) { return e.jugadores.indexOf(p.id) !== -1; });
      if (editando === p.id) {
        var inp = h('input', { type: 'text', value: p.nombre, 'aria-label': 'Nuevo nombre de ' + p.nombre });
        setTimeout(function () { inp.focus(); inp.select(); }, 0);
        return h('li', null, h('form', { class: 'campo-linea', onsubmit: function (e) {
          e.preventDefault();
          if (inp.value.trim()) p.nombre = inp.value.trim();
          guardar(); ir('participantes');
        } }, [inp, h('button', { type: 'submit', class: 'btn btn-amarillo btn-chico' }, 'Guardar'), boton('Cancelar', function () { ir('participantes'); }, 'btn-chico')]));
      }
      var estado = p.eliminado ? 'eliminado' : (!p.activo ? 'no está' : '');
      return h('li', { class: (p.eliminado || !p.activo) ? 'atenuado' : '' }, [
        h('span', { class: 'nombre' }, p.nombre + (estado ? ' (' + estado + ')' : '')),
        h('span', { class: 'botones' }, [
          boton('Editar', function () { ir('participantes', { editando: p.id }); }, 'btn-chico', { 'aria-label': 'Editar a ' + p.nombre }),
          p.eliminado ? null : tieneHistoria
            ? boton(p.activo ? 'Se fue' : 'Volvió', function () { p.activo = !p.activo; ajustarBorrador(); guardar(); ir('participantes'); }, 'btn-chico', { 'aria-label': (p.activo ? 'Marcar que se fue ' : 'Marcar que volvió ') + p.nombre })
            : boton('Quitar', function () {
              s.participantes = s.participantes.filter(function (x) { return x.id !== p.id; });
              ajustarBorrador(); guardar(); ir('participantes');
            }, 'btn-chico', { 'aria-label': 'Quitar a ' + p.nombre })
        ])
      ]);
    })));

    main.appendChild(h('label', { class: 'check' }, [
      h('input', { type: 'checkbox', checked: s.hayPublico, onchange: function (e) { s.hayPublico = e.target.checked; ajustarBorrador(); guardar(); } }),
      ' Hay público disponible para ayudar'
    ]));
    var sel = h('select', { id: 'rondas-elim', onchange: function (e) { s.rondasPorEliminacion = +e.target.value; s.fase = S.calcularFase(s); guardar(); } },
      [1, 2, 3, 4, 5, 6].map(function (n) { return h('option', { value: String(n), selected: n === s.rondasPorEliminacion }, String(n)); }));
    main.appendChild(h('div', { class: 'campo-linea' }, [h('label', { for: 'rondas-elim' }, 'Rondas entre eliminaciones'), sel]));

    var n = S.activos(s).length;
    main.appendChild(h('p', { class: 'contador' }, 'Participantes: ' + n));
    if (n < 2) main.appendChild(h('p', { class: 'ayuda-texto' }, 'Se necesitan al menos 2 participantes para empezar.'));
    main.appendChild(acciones([
      boton(s.iniciada ? 'Volver' : 'Empezar', function () {
        s.iniciada = true; guardar(); retomar();
      }, 'btn-principal btn-grande', { disabled: n < 2 })
    ], 'pie'));
  };

  // Si cambia la lista, el juego sorteado puede dejar de ser válido.
  function ajustarBorrador() {
    var s = ses();
    if (!s.actual) return;
    var validos = S.activos(s).map(function (p) { return p.id; });
    var todos = s.actual.jugadores.concat(s.actual.apoyo);
    var juego = G.porId(s.actual.juegoId);
    var sigue = S.juegosPosibles(s).indexOf(juego) !== -1 && todos.every(function (id) { return validos.indexOf(id) !== -1; });
    if (!sigue || (!s.hayPublico && s.actual.apoyo.length < juego.apoyo) || (s.hayPublico && s.actual.apoyo.length)) s.actual = null;
  }

  // 3. Sorteo
  pantallas.sorteo = function (params) {
    var s = ses();
    var b = s.actual;
    var posibles = S.juegosPosibles(s);
    main.appendChild(titulo('Ronda ' + S.ronda(s), 'Participantes activos: ' + S.activos(s).length + (s.hayPublico ? ' · con público' : ' · sin público')));

    if (!posibles.length) {
      main.appendChild(tarjeta('Se necesitan al menos 2 participantes activos para sortear un juego.'));
    }

    main.appendChild(acciones(boton(b ? 'Otro juego aleatorio' : 'Juego aleatorio', function () {
      S.sortear(s); guardar(); ir('sorteo');
    }, b ? 'btn-amarillo' : 'btn-principal btn-enorme', { disabled: !posibles.length }), 'centro'));

    if (b) {
      var juego = G.porId(b.juegoId);
      var apoyo = apoyoNombres(b, juego);
      main.appendChild(h('div', { class: 'resultado-sorteo', 'aria-live': 'polite' }, [
        tituloJuego(juego),
        h('p', null, [h('strong', null, 'Jugadores: '), lista(nombres(b.jugadores))]),
        apoyo.length ? h('p', null, [h('strong', null, 'Apoyo: '), lista(apoyo)]) : null
      ]));

      var panel = params.panel;
      main.appendChild(acciones([
        boton('Cambiar juego', function () { ir('sorteo', { panel: panel === 'juego' ? null : 'juego' }); }, 'btn-secundario', { 'aria-expanded': panel === 'juego' ? 'true' : 'false' }),
        boton('Volver a sortear jugadores', function () { s.actual = S.sortearPersonas(s, juego); guardar(); ir('sorteo'); }, 'btn-secundario'),
        boton('Intercambiar personas', function () { ir('sorteo', { panel: panel === 'cambio' ? null : 'cambio' }); }, 'btn-secundario', { 'aria-expanded': panel === 'cambio' ? 'true' : 'false' })
      ], 'secundarias'));

      if (panel === 'juego') {
        var selJ = h('select', { id: 'cambiar-juego' }, posibles.map(function (j) {
          return h('option', { value: j.id, selected: j.id === b.juegoId }, j.nombre + ' (' + personasJuego(j) + ')');
        }));
        main.appendChild(tarjeta([
          h('label', { for: 'cambiar-juego' }, 'Elegir juego'), selJ,
          acciones(boton('Usar este juego', function () {
            s.actual = S.sortearPersonas(s, G.porId(selJ.value)); guardar(); ir('sorteo');
          }, 'btn-amarillo'))
        ]));
      }
      if (panel === 'cambio') {
        var enJuego = b.jugadores.concat(b.apoyo);
        var selA = h('select', { id: 'cambio-a' }, enJuego.map(function (id) { return h('option', { value: id }, nombre(id)); }));
        var selB = h('select', { id: 'cambio-b' }, S.activos(s).map(function (p) {
          var donde = b.jugadores.indexOf(p.id) !== -1 ? ' (juega)' : b.apoyo.indexOf(p.id) !== -1 ? ' (apoyo)' : '';
          return h('option', { value: p.id }, p.nombre + donde);
        }));
        main.appendChild(tarjeta([
          h('label', { for: 'cambio-a' }, 'Cambiar a'), selA,
          h('label', { for: 'cambio-b' }, 'por'), selB,
          h('p', { class: 'ayuda-texto' }, 'Si las dos personas ya están en el juego, intercambian su lugar (por ejemplo, su rol).'),
          acciones(boton('Intercambiar', function () {
            S.intercambiar(s.actual, selA.value, selB.value); guardar(); ir('sorteo', { panel: 'cambio' });
          }, 'btn-amarillo'))
        ]));
      }
      main.appendChild(acciones(boton('Empezar', function () { ir('juego'); }, 'btn-principal btn-grande'), 'pie'));
    }

    main.appendChild(acciones([
      boton('Participantes', function () { ir('participantes'); }, 'btn-chico'),
      s.escenas.length ? boton('Ranking', function () { ir('ranking'); }, 'btn-chico') : null
    ], 'fin'));
  };

  // 4. Juego (escena normal de la sesión)
  pantallas.juego = function () {
    var s = ses(), b = s.actual;
    if (!b) { ir('sorteo'); return; }
    var juego = G.porId(b.juegoId);
    pantallaJuego({
      juego: juego, modo: 'sesion',
      jugadores: nombres(b.jugadores), apoyo: apoyoNombres(b, juego),
      pie: [
        boton('Terminar y calificar', function () { ir('calificar', { tipo: 'normal' }); }, 'btn-principal btn-grande'),
        boton('Volver al sorteo', function () { ir('sorteo'); }, 'btn-chico')
      ]
    });
  };

  // 5. Calificar
  pantallas.calificar = function (params) {
    var s = ses();
    var esFinal = params.tipo === 'final';
    var juego = esFinal ? G.porId('monologo') : G.porId(s.actual && s.actual.juegoId);
    if (!juego || (esFinal && !s.final) || (!esFinal && !s.actual)) { retomar(); return; }
    var quienes = esFinal ? [nombre(s.final.finalistas[s.final.turno])] : nombres(s.actual.jugadores);
    var publico = null, host = null;

    main.appendChild(titulo('Calificar', juego.nombre + ': ' + lista(quienes)));
    var zona = h('div');
    var notaEl = h('strong', null, '—');
    var bGuardar;
    main.appendChild(zona);
    main.appendChild(h('p', { class: 'nota-escena', 'aria-live': 'polite' }, ['Nota de la escena: ', notaEl]));

    // Se repinta solo la zona de puntajes, sin mover la página ni el foco.
    function pintar(foco) {
      ui.vaciar(zona);
      zona.appendChild(selectorPuntaje('¿Cuánto aplaudió el público?', 'lbl-publico', publico, function (n) { publico = n; pintar('lbl-publico-' + n); }));
      zona.appendChild(h('p', { class: 'ayuda-texto' }, 'El número que más sonó. Si dos suenan igual de fuerte, decide el host.'));
      zona.appendChild(selectorPuntaje('¿Qué puntaje da el host?', 'lbl-host', host, function (n) { host = n; pintar('lbl-host-' + n); }));
      var nota = publico && host ? P.notaEscena(publico, host) : null;
      notaEl.textContent = P.formatear(nota);
      if (bGuardar) bGuardar.disabled = !nota;
      if (foco) { var b = document.getElementById(foco); if (b) b.focus(); }
    }
    pintar();

    main.appendChild(acciones([
      bGuardar = boton('Guardar', function () {
        if (!publico || !host) return;
        if (esFinal) {
          S.registrarMonologo(s, publico, host); guardar(); ir(s.fase === 'cerrada' ? 'resultados' : 'final');
        } else {
          S.registrarEscena(s, publico, host); guardar(); ir('ranking');
        }
      }, 'btn-principal btn-grande', { disabled: true }),
      esFinal ? null : boton('Omitir calificación', function () {
        ui.confirmar('La escena quedará sin calificar. ¿Continuar?', function () { S.registrarEscena(s, null, null); guardar(); ir('ranking'); }, 'Sí, omitir');
      }, 'btn-chico'),
      boton('Volver al juego', function () { ir(esFinal ? 'monologo' : 'juego'); }, 'btn-chico')
    ], 'pie'));
  };

  // 6. Ranking
  pantallas.ranking = function () {
    var s = ses();
    var r = P.ranking(s);
    main.appendChild(titulo('Ranking', 'Promedio de las notas de cada persona'));
    main.appendChild(tablaRanking(r.activos));
    if (r.eliminados.length) main.appendChild(tablaRanking(r.eliminados, { atenuada: true, caption: 'Eliminados' }));

    var activos = S.activos(s).length;
    var principal;
    if (s.fase === 'eliminacion') principal = boton('Bloque de eliminación', function () { ir('eliminacion'); }, 'btn-principal btn-grande');
    else if (s.fase === 'final') principal = boton('Ir a la final', function () { ir('final'); }, 'btn-principal btn-grande');
    else if (s.fase === 'cerrada') principal = boton('Ver resultados', function () { ir('resultados'); }, 'btn-principal btn-grande');
    else principal = boton('Siguiente ronda', function () { ir('sorteo'); }, 'btn-principal btn-grande');

    main.appendChild(acciones([
      principal,
      S.puedeDeshacer(s) ? boton('Deshacer última calificación', function () {
        S.deshacerUltima(s); guardar(); ir('calificar', { tipo: 'normal' });
      }, 'btn-secundario') : null,
      s.fase === 'rondas' && activos === 2 && s.escenas.length ? boton('Ir a la final con Monólogo', function () {
        ui.confirmar('Quedan dos personas activas. ¿Pasar a la final con Monólogo?', function () { S.iniciarFinal(s); guardar(); ir('final'); }, 'Sí, ir a la final');
      }, 'btn-secundario') : null,
      boton('Participantes', function () { ir('participantes'); }, 'btn-chico')
    ], 'pie'));
  };

  // 7. Eliminación
  pantallas.eliminacion = function () {
    var s = ses();
    var act = S.activos(s);
    if (act.length < 3) { s.fase = S.calcularFase(s); guardar(); retomar(); return; }
    if (!s.duelo || s.duelo.some(function (id) { return !act.some(function (p) { return p.id === id; }); })) { s.duelo = S.duelo(s); guardar(); }
    var r = P.ranking(s).activos;
    function etiquetaPersona(p) {
      var f = r.filter(function (x) { return x.id === p.id; })[0];
      return p.nombre + ' (promedio ' + P.formatear(f ? f.promedio : null) + ')';
    }
    main.appendChild(h('div', { class: 'aviso-eliminacion' }, [h('span', { class: 'tag' }, 'Eliminación de la noche'), h('h1', null, 'Bloque de eliminación')]));
    main.appendChild(h('p', null, 'Se enfrentan en Preguntas las dos personas con los promedios más bajos. Si hay empate, el host decide quién juega.'));
    var sels = [0, 1].map(function (i) {
      return h('select', { id: 'duelo-' + i, onchange: function (e) { s.duelo[i] = e.target.value; guardar(); } }, act.map(function (p) {
        return h('option', { value: p.id, selected: p.id === s.duelo[i] }, etiquetaPersona(p));
      }));
    });
    main.appendChild(h('div', { class: 'duelo' }, [
      h('div', { class: 'campo' }, [h('label', { for: 'duelo-0' }, 'Persona 1'), sels[0]]),
      h('span', { class: 'vs', 'aria-hidden': 'true' }, 'VS'),
      h('div', { class: 'campo' }, [h('label', { for: 'duelo-1' }, 'Persona 2'), sels[1]])
    ]));
    main.appendChild(acciones([
      boton('Empezar Preguntas', function () {
        if (s.duelo[0] === s.duelo[1]) { ui.aviso('Elige dos personas distintas'); return; }
        ir('preguntas');
      }, 'btn-principal btn-grande'),
      boton('Posponer una ronda', function () { S.posponerEliminacion(s); guardar(); ir('sorteo'); }, 'btn-secundario'),
      boton('Saltar este bloque', function () { S.saltarEliminacion(s); guardar(); ir('sorteo'); }, 'btn-secundario'),
      boton('Ranking', function () { ir('ranking'); }, 'btn-chico')
    ], 'pie'));
  };

  // Duelo de Preguntas dentro de la sesión
  pantallas.preguntas = function () {
    var s = ses();
    if (!s.duelo) { ir('eliminacion'); return; }
    var ids = s.duelo.slice();
    pantallaJuego({
      juego: G.porId('preguntas'), modo: 'sesion', jugadores: nombres(ids),
      onEliminar: function (idx, motivo, cancelar) {
        ui.confirmar('¿Eliminar a ' + nombre(ids[idx]) + '? Motivo: ' + motivo + '.', function () {
          var eliminado = nombre(ids[idx]);
          S.registrarEliminacion(s, ids, ids[idx], motivo);
          guardar();
          ui.aviso(eliminado + ' queda eliminado');
          ir('ranking');
        }, 'Sí, eliminar');
        cancelar();
      },
      pie: [boton('Cancelar duelo', function () { ir('eliminacion'); }, 'btn-chico')]
    });
  };

  // 8. Final
  pantallas.final = function () {
    var s = ses();
    if (!s.final) { S.iniciarFinal(s); guardar(); }
    var f = s.final;
    if (f.ganador) { ir('resultados'); return; }
    main.appendChild(h('div', { class: 'aviso-eliminacion' }, [h('span', { class: 'tag' }, 'Final del match'), h('h1', null, 'Final con Monólogo')]));
    main.appendChild(h('ol', { class: 'finalistas' }, f.finalistas.map(function (id, i) {
      var actual = i === f.turno;
      return h('li', { class: actual ? 'actual' : '', 'aria-current': actual ? 'step' : null }, [
        h('span', { class: 'etiqueta' }, 'Turno ' + (i + 1)),
        h('strong', null, nombre(id)),
        h('span', null, f.notas[i] !== null ? 'Nota: ' + P.formatear(f.notas[i]) : (actual ? 'Le toca' : 'Espera'))
      ]);
    })));

    if (S.empateFinal(s)) {
      main.appendChild(tarjeta('Empate con ' + P.formatear(f.notas[0]) + '. El host decide quién gana.'));
      main.appendChild(acciones(f.finalistas.map(function (id) {
        return boton('Gana ' + nombre(id), function () { S.elegirGanador(s, id); guardar(); ir('resultados'); }, 'btn-principal');
      }), 'pie'));
      return;
    }
    main.appendChild(acciones([
      boton('Empezar monólogo de ' + nombre(f.finalistas[f.turno]), function () { ir('monologo'); }, 'btn-principal btn-grande'),
      f.turno === 0 ? boton('Cambiar el orden', function () { f.finalistas.reverse(); guardar(); ir('final'); }, 'btn-secundario') : null,
      boton('Ranking', function () { ir('ranking'); }, 'btn-chico')
    ], 'pie'));
  };

  pantallas.monologo = function () {
    var s = ses(), f = s.final;
    if (!f || f.ganador || f.turno >= 2) { ir('final'); return; }
    pantallaJuego({
      juego: G.porId('monologo'), modo: 'sesion',
      jugadores: [nombre(f.finalistas[f.turno])],
      turno: 'Turno ' + (f.turno + 1) + ' de 2',
      pie: [
        boton('Terminar y calificar', function () { ir('calificar', { tipo: 'final' }); }, 'btn-principal btn-grande'),
        boton('Volver', function () { ir('final'); }, 'btn-chico')
      ]
    });
  };

  // 9. Resultados
  function resumenTexto(s) {
    var r = P.ranking(s);
    var lineas = ['IMPROBANDO · ' + s.nombre];
    if (s.final && s.final.ganador) lineas.push('Gana: ' + nombre(s.final.ganador));
    lineas.push('', 'Ranking:');
    r.activos.concat(r.eliminados).forEach(function (f, i) {
      lineas.push((i + 1) + '. ' + f.nombre + ' · promedio ' + P.formatear(f.promedio) + ' · ' + f.escenas + ' escenas' + (f.eliminado ? ' (eliminado)' : ''));
    });
    lineas.push('', 'Escenas:');
    s.escenas.forEach(function (e) { lineas.push(lineaHistorial(e)); });
    return lineas.join('\n');
  }

  function lineaHistorial(e) {
    var j = G.porId(e.juegoId);
    if (e.tipo === 'eliminacion') return 'Eliminación (Preguntas): ' + lista(nombres(e.jugadores)) + '. Sale ' + nombre(e.eliminado) + ': ' + e.motivo + '.';
    var base = (e.tipo === 'final' ? 'Final (Monólogo)' : 'Ronda ' + e.ronda + ' · ' + j.nombre) + ': ' + lista(nombres(e.jugadores));
    if (e.nota === null) return base + ' · sin calificar';
    return base + ' · público ' + e.publico + ', host ' + e.host + ' · nota ' + P.formatear(e.nota);
  }

  function copiar(texto) {
    function respaldo() {
      var ta = h('textarea', { class: 'sr-only', 'aria-hidden': 'true' }, texto);
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      ui.aviso(ok ? 'Resumen copiado' : 'No se pudo copiar');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(function () { ui.aviso('Resumen copiado'); }, respaldo);
    } else respaldo();
  }

  function descargar(s) {
    var blob = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = h('a', { href: url, download: 'improbando-' + new Date().toISOString().slice(0, 10) + '.json' });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  pantallas.resultados = function () {
    var s = ses();
    var r = P.ranking(s);
    main.appendChild(titulo('Resultados', s.nombre));
    if (s.final && s.final.ganador) {
      main.appendChild(h('div', { class: 'ganador' }, [h('span', { class: 'etiqueta' }, 'Gana la noche'), h('strong', null, nombre(s.final.ganador))]));
    }
    main.appendChild(tablaRanking(r.activos.concat(r.eliminados), { caption: 'Ranking completo' }));
    main.appendChild(h('details', { class: 'reglas', open: true }, [
      h('summary', null, 'Historial de escenas'),
      h('ol', { class: 'historial' }, s.escenas.map(function (e) { return h('li', null, lineaHistorial(e)); }))
    ]));
    main.appendChild(acciones([
      boton('Copiar resumen', function () { copiar(resumenTexto(s)); }, 'btn-amarillo'),
      boton('Descargar sesión (JSON)', function () { descargar(s); }, 'btn-amarillo'),
      boton('Nueva sesión', function () {
        ui.confirmar('Se borrará esta sesión. Descárgala antes si quieres conservarla. ¿Empezar una nueva?', nueva, 'Sí, nueva sesión');
      }, 'btn-principal btn-grande')
    ], 'pie'));
  };

  // 10. Biblioteca
  pantallas.biblioteca = function () {
    main.appendChild(titulo('Biblioteca de juegos', 'Practica cualquier juego, sin sesión y sin puntajes'));
    main.appendChild(h('ul', { class: 'tarjetas-juegos' }, G.lista.map(function (j) {
      var etiqueta = G.etiqueta(j);
      return h('li', null, h('button', { type: 'button', class: 'tarjeta-juego', onclick: function () { ir('practica', { id: j.id }); } }, [
        h('strong', null, j.nombre),
        h('span', null, personasJuego(j)),
        etiqueta ? h('span', { class: 'tag' }, etiqueta) : null
      ]));
    })));
    main.appendChild(acciones(boton('Inicio', function () { ir('inicio'); }, 'btn-chico'), 'fin'));
  };

  pantallas.practica = function (params) {
    var juego = G.porId(params.id);
    var jug = params.jugadores || Array.apply(null, Array(juego.jugadores)).map(function (_, i) { return 'Jugador ' + (i + 1); });
    var apo = params.apoyo || Array.apply(null, Array(juego.apoyo)).map(function (_, i) { return 'Público ' + (i + 1); });
    var campos = jug.map(function (n, i) { return h('input', { type: 'text', value: n, 'aria-label': 'Jugador ' + (i + 1) }); });
    var camposApoyo = apo.map(function (n, i) { return h('input', { type: 'text', value: n, 'aria-label': 'Apoyo ' + (i + 1) }); });
    var nombresForm = h('details', { class: 'editar-lista' }, [
      h('summary', null, 'Escribir nombres'),
      h('div', { class: 'nombres-practica' }, campos.concat(camposApoyo)),
      acciones(boton('Usar estos nombres', function () {
        var val = function (inp, def) { return inp.value.trim() || def; };
        ir('practica', {
          id: juego.id,
          jugadores: campos.map(function (c, i) { return val(c, 'Jugador ' + (i + 1)); }),
          apoyo: camposApoyo.map(function (c, i) { return val(c, 'Público ' + (i + 1)); })
        });
      }, 'btn-amarillo btn-chico'))
    ]);
    pantallaJuego({
      juego: juego, modo: 'practica', jugadores: jug, apoyo: apo, antes: nombresForm,
      pie: [boton('Volver a la biblioteca', function () { ir('biblioteca'); }, 'btn-principal')]
    });
  };

  // ---------- arranque ----------

  function arrancar() {
    main = document.getElementById('app');
    document.getElementById('marca').addEventListener('click', function () { ir('inicio'); });
    if (!st.almacenamientoDisponible()) {
      document.getElementById('aviso-guardado').hidden = false;
    }
    st.cargar();
    ir('inicio');
  }

  Impro.app = { ir: ir };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
