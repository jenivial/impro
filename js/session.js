/* Sorteo de juego, rondas, eliminación y final. Reglas: docs/FLUJO-SESION.md y docs/PUNTAJES.md.
   Lógica pura: sin acceso al DOM ni a localStorage, para poder probarla con Node. */
(function (root) {
  'use strict';
  var Impro = root.Impro = root.Impro || {};
  if (typeof require === 'function' && typeof module === 'object') {
    if (!Impro.scoring) require('./scoring.js');
    if (!Impro.games) require('./games.js');
  }

  function rngPorDefecto() { return Math.random(); }

  function mezclar(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nuevaSesion(nombre) {
    return {
      version: 1,
      nombre: nombre || 'Práctica del miércoles',
      hayPublico: true,
      rondasPorEliminacion: 3,
      rondasDesdeEliminacion: 0,
      iniciada: false,
      participantes: [],
      escenas: [],
      fase: 'rondas',
      actual: null,   // juego sorteado que aún no se ha calificado
      duelo: null,    // personas propuestas para el duelo de Preguntas
      final: null,
      siguienteId: 1,
      creada: new Date().toISOString()
    };
  }

  function agregarParticipante(s, nombre) {
    var p = { id: 'p' + s.siguienteId++, nombre: nombre, activo: true, eliminado: false };
    s.participantes.push(p);
    return p;
  }

  function participante(s, pid) {
    for (var i = 0; i < s.participantes.length; i++) if (s.participantes[i].id === pid) return s.participantes[i];
    return null;
  }

  // Quienes pueden entrar en sorteos: presentes y no eliminados.
  function activos(s) {
    return s.participantes.filter(function (p) { return p.activo && !p.eliminado; });
  }

  function ronda(s) {
    return s.escenas.filter(function (e) { return e.tipo === 'normal'; }).length + 1;
  }

  function juegosPosibles(s, juegos) {
    var n = activos(s).length;
    return (juegos || Impro.games.lista).filter(function (j) {
      if (j.tipo !== 'normal') return false;
      if (j.jugadores > n) return false;
      if (!s.hayPublico && j.jugadores + j.apoyo > n) return false;
      return true;
    });
  }

  // No repite el último juego y prefiere los que menos han salido.
  function sortearJuego(s, rng, juegos) {
    rng = rng || rngPorDefecto;
    var posibles = juegosPosibles(s, juegos);
    if (posibles.length === 0) return null;
    var normales = s.escenas.filter(function (e) { return e.tipo === 'normal'; });
    var ultimo = normales.length ? normales[normales.length - 1].juegoId : null;
    var candidatos = posibles.length > 1 ? posibles.filter(function (j) { return j.id !== ultimo; }) : posibles;
    var cuenta = function (j) { return normales.filter(function (e) { return e.juegoId === j.id; }).length; };
    var minimo = Math.min.apply(null, candidatos.map(cuenta));
    var menos = candidatos.filter(function (j) { return cuenta(j) === minimo; });
    return menos[Math.floor(rng() * menos.length)];
  }

  // Prefiere a quienes han jugado menos escenas; los empates se resuelven al azar.
  function ordenarPorEscenas(s, personas, rng) {
    return mezclar(personas, rng).sort(function (a, b) {
      return Impro.scoring.escenasJugadas(s, a.id) - Impro.scoring.escenasJugadas(s, b.id);
    });
  }

  function sortearPersonas(s, juego, rng) {
    rng = rng || rngPorDefecto;
    var orden = ordenarPorEscenas(s, activos(s), rng).map(function (p) { return p.id; });
    var jugadores = orden.slice(0, juego.jugadores);
    // Con público, el apoyo lo pone el público. Sin público, sale de quienes no juegan.
    var apoyo = s.hayPublico ? [] : orden.slice(juego.jugadores, juego.jugadores + juego.apoyo);
    return { juegoId: juego.id, jugadores: jugadores, apoyo: apoyo };
  }

  function sortear(s, rng) {
    var juego = sortearJuego(s, rng);
    if (!juego) return null;
    s.actual = sortearPersonas(s, juego, rng);
    return s.actual;
  }

  // Cambia una persona del borrador por otra. Si las dos están en el borrador, intercambian lugar.
  function intercambiar(borrador, pidA, pidB) {
    var lugares = function (pid) {
      var i = borrador.jugadores.indexOf(pid);
      if (i !== -1) return ['jugadores', i];
      i = borrador.apoyo.indexOf(pid);
      if (i !== -1) return ['apoyo', i];
      return null;
    };
    var a = lugares(pidA), b = lugares(pidB);
    if (!a || pidA === pidB) return borrador;
    borrador[a[0]][a[1]] = pidB;
    if (b) borrador[b[0]][b[1]] = pidA;
    return borrador;
  }

  function calcularFase(s) {
    if (s.final && s.final.ganador) return 'cerrada';
    if (s.final) return 'final';
    var n = activos(s).length;
    var huboEliminacion = s.escenas.some(function (e) { return e.tipo === 'eliminacion'; });
    if (n <= 2 && huboEliminacion) return 'final';
    if (n >= 3 && s.rondasDesdeEliminacion >= s.rondasPorEliminacion) return 'eliminacion';
    return 'rondas';
  }

  // Guarda la escena del borrador actual. Sin puntajes, la escena queda sin calificar.
  function registrarEscena(s, publico, host) {
    var b = s.actual;
    var calificada = publico !== null && publico !== undefined && host !== null && host !== undefined;
    s.escenas.push({
      ronda: ronda(s),
      tipo: 'normal',
      juegoId: b.juegoId,
      jugadores: b.jugadores.slice(),
      apoyo: b.apoyo.slice(),
      publico: calificada ? publico : null,
      host: calificada ? host : null,
      nota: calificada ? Impro.scoring.notaEscena(publico, host) : null
    });
    s.actual = null;
    s.rondasDesdeEliminacion++;
    s.fase = calcularFase(s);
    if (s.fase === 'eliminacion') s.duelo = duelo(s);
  }

  function puedeDeshacer(s) {
    var u = s.escenas[s.escenas.length - 1];
    return !!u && u.tipo === 'normal' && !s.final;
  }

  // Deshace la última calificación y devuelve la escena al borrador para calificarla otra vez.
  function deshacerUltima(s) {
    if (!puedeDeshacer(s)) return false;
    var u = s.escenas.pop();
    s.actual = { juegoId: u.juegoId, jugadores: u.jugadores, apoyo: u.apoyo };
    s.rondasDesdeEliminacion = Math.max(0, s.rondasDesdeEliminacion - 1);
    s.fase = calcularFase(s);
    return true;
  }

  // Las dos personas activas con los promedios más bajos (sin nota van al final).
  function duelo(s) {
    var r = Impro.scoring.ranking(s).activos.filter(function (f) { return f.activo; });
    return r.slice(-2).map(function (f) { return f.id; }).reverse();
  }

  function registrarEliminacion(s, jugadores, eliminadoId, motivo) {
    s.escenas.push({
      ronda: ronda(s),
      tipo: 'eliminacion',
      juegoId: 'preguntas',
      jugadores: jugadores.slice(),
      apoyo: [],
      eliminado: eliminadoId,
      motivo: motivo
    });
    participante(s, eliminadoId).eliminado = true;
    s.rondasDesdeEliminacion = 0;
    s.duelo = null;
    s.fase = calcularFase(s);
  }

  // Posponer: se juega una ronda más y se vuelve a proponer.
  function posponerEliminacion(s) {
    s.rondasDesdeEliminacion = Math.max(0, s.rondasPorEliminacion - 1);
    s.duelo = null;
    s.fase = calcularFase(s);
  }

  function saltarEliminacion(s) {
    s.rondasDesdeEliminacion = 0;
    s.duelo = null;
    s.fase = calcularFase(s);
  }

  function iniciarFinal(s) {
    var finalistas = Impro.scoring.ranking(s).activos
      .filter(function (f) { return f.activo; })
      .slice(0, 2)
      .map(function (f) { return f.id; });
    s.final = { finalistas: finalistas, notas: [null, null], turno: 0, ganador: null };
    s.actual = null;
    s.fase = 'final';
    return s.final;
  }

  function registrarMonologo(s, publico, host) {
    var f = s.final;
    var nota = Impro.scoring.notaEscena(publico, host);
    s.escenas.push({
      ronda: ronda(s),
      tipo: 'final',
      juegoId: 'monologo',
      jugadores: [f.finalistas[f.turno]],
      apoyo: [],
      publico: publico,
      host: host,
      nota: nota
    });
    f.notas[f.turno] = nota;
    f.turno++;
    if (f.turno >= 2 && f.notas[0] !== f.notas[1]) {
      f.ganador = f.notas[0] > f.notas[1] ? f.finalistas[0] : f.finalistas[1];
    }
    s.fase = calcularFase(s);
  }

  function empateFinal(s) {
    return !!s.final && s.final.turno >= 2 && !s.final.ganador;
  }

  function elegirGanador(s, pid) {
    s.final.ganador = pid;
    s.fase = calcularFase(s);
  }

  Impro.session = {
    nuevaSesion: nuevaSesion,
    agregarParticipante: agregarParticipante,
    participante: participante,
    activos: activos,
    ronda: ronda,
    juegosPosibles: juegosPosibles,
    sortearJuego: sortearJuego,
    sortearPersonas: sortearPersonas,
    sortear: sortear,
    intercambiar: intercambiar,
    calcularFase: calcularFase,
    registrarEscena: registrarEscena,
    puedeDeshacer: puedeDeshacer,
    deshacerUltima: deshacerUltima,
    duelo: duelo,
    registrarEliminacion: registrarEliminacion,
    posponerEliminacion: posponerEliminacion,
    saltarEliminacion: saltarEliminacion,
    iniciarFinal: iniciarFinal,
    registrarMonologo: registrarMonologo,
    empateFinal: empateFinal,
    elegirGanador: elegirGanador
  };

  if (typeof module === 'object' && module.exports) module.exports = Impro.session;
})(typeof window !== 'undefined' ? window : globalThis);
