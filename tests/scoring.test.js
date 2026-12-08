// Pruebas de scoring.js con los casos de docs/PUNTAJES.md. Ejecutar: node tests/scoring.test.js
'use strict';
var assert = require('assert');
var P = require('../js/scoring.js');

var pruebas = [];
function prueba(nombre, fn) { pruebas.push([nombre, fn]); }

prueba('notaEscena(4, 5) = 4.5', function () { assert.strictEqual(P.notaEscena(4, 5), 4.5); });
prueba('notaEscena(1, 1) = 1', function () { assert.strictEqual(P.notaEscena(1, 1), 1); });
prueba('notaEscena(5, 5) = 5', function () { assert.strictEqual(P.notaEscena(5, 5), 5); });
prueba('ejemplos de la tabla: 3,3 → 3; 5,2 → 3,5; 1,2 → 1,5', function () {
  assert.strictEqual(P.notaEscena(3, 3), 3);
  assert.strictEqual(P.formatear(P.notaEscena(5, 2)), '3,5');
  assert.strictEqual(P.formatear(P.notaEscena(1, 2)), '1,5');
});
prueba('promedio([4.5, 3, 5]) ≈ 4.1666 y se muestra 4,2', function () {
  var p = P.promedio([4.5, 3, 5]);
  assert.ok(Math.abs(p - 4.16666) < 0.001);
  assert.strictEqual(P.formatear(p), '4,2');
});
prueba('promedio([]) = null y se muestra como guion', function () {
  assert.strictEqual(P.promedio([]), null);
  assert.strictEqual(P.formatear(null), '—');
});
prueba('formatear usa coma decimal y máximo un decimal', function () {
  assert.strictEqual(P.formatear(4.5), '4,5');
  assert.strictEqual(P.formatear(3), '3');
  assert.strictEqual(P.formatear(3.25), '3,3');
});

prueba('ranking: promedio por persona, escenas jugadas, sin calificar no cuenta, eliminados aparte', function () {
  var s = {
    participantes: [
      { id: 'a', nombre: 'Ana', activo: true, eliminado: false },
      { id: 'b', nombre: 'Beto', activo: true, eliminado: false },
      { id: 'c', nombre: 'Caro', activo: true, eliminado: true },
      { id: 'd', nombre: 'Dani', activo: true, eliminado: false }
    ],
    escenas: [
      { tipo: 'normal', jugadores: ['a', 'b'], nota: 4.5 },
      { tipo: 'normal', jugadores: ['a', 'c'], nota: 3 },
      { tipo: 'normal', jugadores: ['b'], nota: null },
      { tipo: 'eliminacion', jugadores: ['c', 'b'], eliminado: 'c' },
      { tipo: 'final', jugadores: ['a'], nota: 1 }
    ]
  };
  var r = P.ranking(s);
  assert.deepStrictEqual(r.activos.map(function (f) { return f.id; }), ['b', 'a', 'd']);
  assert.strictEqual(r.activos[0].promedio, 4.5);
  assert.strictEqual(r.activos[0].escenas, 2);
  assert.strictEqual(r.activos[1].promedio, 3.75);
  assert.strictEqual(r.activos[2].promedio, null);
  assert.deepStrictEqual(r.eliminados.map(function (f) { return f.id; }), ['c']);
});

var fallas = 0;
pruebas.forEach(function (p) {
  try { p[1](); console.log('ok   ' + p[0]); }
  catch (e) { fallas++; console.log('FALLA ' + p[0] + '\n      ' + e.message); }
});
console.log('\n' + (pruebas.length - fallas) + '/' + pruebas.length + ' pruebas pasaron');
process.exitCode = fallas ? 1 : 0;
