/* Cálculo de notas y ranking. Reglas: docs/PUNTAJES.md. Sin acceso al DOM. */
(function (root) {
  'use strict';
  var Impro = root.Impro = root.Impro || {};

  // Nota de una escena, con valores de 1 a 5
  function notaEscena(publico, host) {
    return (publico + host) / 2;
  }

  // Promedio de una persona a partir de sus notas
  function promedio(notas) {
    if (notas.length === 0) return null;
    return notas.reduce(function (a, n) { return a + n; }, 0) / notas.length;
  }

  // Coma decimal y un decimal como máximo. Sin nota: guion.
  function formatear(n) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    var r = Math.round(n * 10) / 10;
    return String(r).replace('.', ',');
  }

  function escenasNormales(sesion) {
    return sesion.escenas.filter(function (e) { return e.tipo === 'normal'; });
  }

  // Notas de las escenas normales calificadas en las que jugó la persona.
  // Supuesto: la nota se asigna a todos los jugadores de la escena; el apoyo no recibe nota.
  function notasDe(sesion, pid) {
    return escenasNormales(sesion)
      .filter(function (e) { return e.nota !== null && e.nota !== undefined && e.jugadores.indexOf(pid) !== -1; })
      .map(function (e) { return e.nota; });
  }

  function escenasJugadas(sesion, pid) {
    return escenasNormales(sesion).filter(function (e) { return e.jugadores.indexOf(pid) !== -1; }).length;
  }

  // Ordena de mayor a menor promedio; quien no tiene nota va al final.
  function compararPromedio(a, b) {
    if (a.promedio === null && b.promedio === null) return 0;
    if (a.promedio === null) return 1;
    if (b.promedio === null) return -1;
    return b.promedio - a.promedio;
  }

  function ranking(sesion) {
    var filas = sesion.participantes.map(function (p) {
      return {
        id: p.id,
        nombre: p.nombre,
        promedio: promedio(notasDe(sesion, p.id)),
        escenas: escenasJugadas(sesion, p.id),
        activo: p.activo,
        eliminado: p.eliminado
      };
    });
    return {
      activos: filas.filter(function (f) { return !f.eliminado; }).sort(compararPromedio),
      eliminados: filas.filter(function (f) { return f.eliminado; }).sort(compararPromedio)
    };
  }

  Impro.scoring = {
    notaEscena: notaEscena,
    promedio: promedio,
    formatear: formatear,
    notasDe: notasDe,
    escenasJugadas: escenasJugadas,
    ranking: ranking
  };

  if (typeof module === 'object' && module.exports) module.exports = Impro.scoring;
})(typeof window !== 'undefined' ? window : globalThis);
