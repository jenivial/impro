// Pruebas de session.js con las reglas de docs/FLUJO-SESION.md. Ejecutar: node tests/session.test.js
'use strict';
var assert = require('assert');
require('../js/scoring.js');
require('../js/games.js');
var S = require('../js/session.js');

var pruebas = [];
function prueba(nombre, fn) { pruebas.push([nombre, fn]); }

function sesionCon(n, hayPublico) {
  var s = S.nuevaSesion('Prueba');
  s.hayPublico = hayPublico !== false;
  for (var i = 0; i < n; i++) S.agregarParticipante(s, 'Persona ' + (i + 1));
  s.iniciada = true;
  return s;
}
function ids(juegos) { return juegos.map(function (j) { return j.id; }).sort(); }
// Generador pseudoaleatorio con semilla, para pruebas repetibles.
function rngSemilla(semilla) {
  return function () { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; };
}
function jugarEscena(s, publico, host, rng) {
  S.sortear(s, rng);
  S.registrarEscena(s, publico, host);
}

prueba('2 participantes con público: Completa la frase, Géneros, Jeringonsa y Más menos otra', function () {
  assert.deepStrictEqual(ids(S.juegosPosibles(sesionCon(2))), ['completa-la-frase', 'generos', 'jeringonsa', 'mas-menos-otra']);
});
prueba('2 participantes sin público: Completa la frase deja de salir', function () {
  assert.deepStrictEqual(ids(S.juegosPosibles(sesionCon(2, false))), ['generos', 'jeringonsa', 'mas-menos-otra']);
});
prueba('3 participantes: se suman Abecedario y Papelitos en el piso', function () {
  assert.deepStrictEqual(ids(S.juegosPosibles(sesionCon(3))), ['abecedario', 'completa-la-frase', 'generos', 'jeringonsa', 'mas-menos-otra', 'papelitos-en-el-piso']);
});
prueba('4 participantes: se suman Cuadrado holandés, Doblaje, Freeze, Objeción y Tostadora', function () {
  assert.strictEqual(S.juegosPosibles(sesionCon(4)).length, 11);
  assert.ok(ids(S.juegosPosibles(sesionCon(4))).indexOf('freeze') !== -1);
});
prueba('4 sin público: Freeze (4 + 3) no sale; Completa la frase (2 + 2) sí', function () {
  var p = ids(S.juegosPosibles(sesionCon(4, false)));
  assert.ok(p.indexOf('freeze') === -1);
  assert.ok(p.indexOf('completa-la-frase') !== -1);
});
prueba('5 o más: todos los juegos normales (13), nunca Preguntas ni Monólogo', function () {
  var p = ids(S.juegosPosibles(sesionCon(7)));
  assert.strictEqual(p.length, 13);
  assert.ok(p.indexOf('preguntas') === -1 && p.indexOf('monologo') === -1);
});
prueba('7 sin público: Freeze necesita 7 y sí sale', function () {
  assert.ok(ids(S.juegosPosibles(sesionCon(7, false))).indexOf('freeze') !== -1);
});

prueba('el sorteo no repite el juego anterior y recorre todos antes de repetir', function () {
  var s = sesionCon(2), rng = rngSemilla(7);
  var vistos = [];
  for (var i = 0; i < 4; i++) {
    jugarEscena(s, 3, 3, rng);
    vistos.push(s.escenas[s.escenas.length - 1].juegoId);
  }
  assert.strictEqual(new Set(vistos).size, 4, 'los 4 juegos posibles salen una vez: ' + vistos.join(', '));
  for (var k = 0; k < 30; k++) {
    var antes = s.escenas[s.escenas.length - 1].juegoId;
    jugarEscena(s, 3, 3, rng);
    assert.notStrictEqual(s.escenas[s.escenas.length - 1].juegoId, antes);
  }
});

prueba('prefiere a quienes han jugado menos escenas', function () {
  var s = sesionCon(4);
  s.escenas.push({ tipo: 'normal', juegoId: 'generos', jugadores: ['p1', 'p2'], apoyo: [], nota: 3 });
  var b = S.sortearPersonas(s, { id: 'generos', jugadores: 2, apoyo: 0 }, rngSemilla(3));
  assert.deepStrictEqual(b.jugadores.slice().sort(), ['p3', 'p4']);
});

prueba('sin público, el apoyo sale de quienes no juegan; con público, queda vacío', function () {
  var s = sesionCon(4, false);
  var b = S.sortearPersonas(s, { id: 'completa-la-frase', jugadores: 2, apoyo: 2 }, rngSemilla(5));
  assert.strictEqual(b.apoyo.length, 2);
  b.apoyo.forEach(function (id) { assert.ok(b.jugadores.indexOf(id) === -1); });
  s.hayPublico = true;
  assert.strictEqual(S.sortearPersonas(s, { id: 'completa-la-frase', jugadores: 2, apoyo: 2 }, rngSemilla(5)).apoyo.length, 0);
});

prueba('inactivos y eliminados no entran al sorteo', function () {
  var s = sesionCon(4);
  s.participantes[0].activo = false;
  s.participantes[1].eliminado = true;
  assert.strictEqual(S.activos(s).length, 2);
  var b = S.sortear(s, rngSemilla(2));
  assert.deepStrictEqual(b.jugadores.slice().sort(), ['p3', 'p4']);
});

prueba('intercambiar reemplaza a una persona o cambia de lugar a dos del juego', function () {
  var b = { juegoId: 'doblaje', jugadores: ['p1', 'p2', 'p3', 'p4'], apoyo: [] };
  S.intercambiar(b, 'p1', 'p5');
  assert.deepStrictEqual(b.jugadores, ['p5', 'p2', 'p3', 'p4']);
  S.intercambiar(b, 'p5', 'p4');
  assert.deepStrictEqual(b.jugadores, ['p4', 'p2', 'p3', 'p5']);
});

prueba('la nota se guarda con el promedio y se asigna a todos los jugadores', function () {
  var s = sesionCon(3);
  s.actual = { juegoId: 'abecedario', jugadores: ['p1', 'p2', 'p3'], apoyo: [] };
  S.registrarEscena(s, 4, 5);
  assert.strictEqual(s.escenas[0].nota, 4.5);
  assert.strictEqual(s.escenas[0].ronda, 1);
  ['p1', 'p2', 'p3'].forEach(function (p) { assert.deepStrictEqual(Impro.scoring.notasDe(s, p), [4.5]); });
});

prueba('escena omitida queda sin nota pero cuenta como ronda', function () {
  var s = sesionCon(3);
  S.sortear(s, rngSemilla(1));
  S.registrarEscena(s, null, null);
  assert.strictEqual(s.escenas[0].nota, null);
  assert.strictEqual(S.ronda(s), 2);
});

prueba('deshacer la última calificación devuelve la escena al borrador', function () {
  var s = sesionCon(3);
  jugarEscena(s, 4, 4, rngSemilla(4));
  var juego = s.escenas[0].juegoId;
  assert.ok(S.deshacerUltima(s));
  assert.strictEqual(s.escenas.length, 0);
  assert.strictEqual(s.actual.juegoId, juego);
  assert.strictEqual(s.rondasDesdeEliminacion, 0);
  assert.ok(!S.deshacerUltima(s));
});

prueba('tras 3 rondas se propone el duelo entre los dos promedios más bajos', function () {
  var s = sesionCon(4);
  var notas = [[['p1', 'p2'], 5], [['p3', 'p4'], 2], [['p1', 'p3'], 4]];
  notas.forEach(function (n) {
    assert.strictEqual(s.fase, 'rondas');
    s.actual = { juegoId: 'generos', jugadores: n[0], apoyo: [] };
    S.registrarEscena(s, n[1], n[1]);
  });
  // Promedios: p1 4,5 · p2 5 · p3 3 · p4 2
  assert.strictEqual(s.fase, 'eliminacion');
  assert.deepStrictEqual(s.duelo, ['p4', 'p3']);
});

prueba('posponer pide una ronda más; saltar reinicia el conteo', function () {
  var s = sesionCon(4);
  s.rondasDesdeEliminacion = 3; s.fase = S.calcularFase(s);
  S.posponerEliminacion(s);
  assert.strictEqual(s.fase, 'rondas');
  jugarEscena(s, 3, 3, rngSemilla(9));
  assert.strictEqual(s.fase, 'eliminacion');
  S.saltarEliminacion(s);
  assert.strictEqual(s.rondasDesdeEliminacion, 0);
  assert.strictEqual(s.fase, 'rondas');
});

prueba('no hay duelo con menos de 3 personas activas', function () {
  var s = sesionCon(2);
  for (var i = 0; i < 5; i++) jugarEscena(s, 3, 3, rngSemilla(i + 1));
  assert.strictEqual(s.fase, 'rondas');
});

prueba('eliminación hasta quedar dos: pasa a la final', function () {
  var s = sesionCon(3);
  S.registrarEliminacion(s, ['p2', 'p3'], 'p3', 'Hizo una afirmación');
  assert.ok(S.participante(s, 'p3').eliminado);
  assert.strictEqual(s.escenas[0].tipo, 'eliminacion');
  assert.strictEqual(s.fase, 'final');
});

prueba('final: gana la nota más alta; si empatan, decide el host', function () {
  var s = sesionCon(3);
  S.registrarEliminacion(s, ['p2', 'p3'], 'p3', 'Hizo una afirmación');
  S.iniciarFinal(s);
  assert.strictEqual(s.final.finalistas.length, 2);
  var f = s.final.finalistas;
  S.registrarMonologo(s, 3, 4);
  assert.strictEqual(s.fase, 'final');
  S.registrarMonologo(s, 5, 5);
  assert.strictEqual(s.final.ganador, f[1]);
  assert.strictEqual(s.fase, 'cerrada');

  var t = sesionCon(2);
  S.iniciarFinal(t);
  S.registrarMonologo(t, 4, 4);
  S.registrarMonologo(t, 4, 4);
  assert.ok(S.empateFinal(t));
  S.elegirGanador(t, t.final.finalistas[0]);
  assert.strictEqual(t.fase, 'cerrada');
});

prueba('las notas del Monólogo no cambian el promedio del ranking', function () {
  var s = sesionCon(2);
  s.actual = { juegoId: 'generos', jugadores: ['p1', 'p2'], apoyo: [] };
  S.registrarEscena(s, 4, 4);
  S.iniciarFinal(s);
  S.registrarMonologo(s, 1, 1);
  assert.deepStrictEqual(Impro.scoring.notasDe(s, s.final.finalistas[0]), [4]);
});

var fallas = 0;
pruebas.forEach(function (p) {
  try { p[1](); console.log('ok   ' + p[0]); }
  catch (e) { fallas++; console.log('FALLA ' + p[0] + '\n      ' + e.message); }
});
console.log('\n' + (pruebas.length - fallas) + '/' + pruebas.length + ' pruebas pasaron');
process.exitCode = fallas ? 1 : 0;
