/* Estado de la sesión y guardado en localStorage (con respaldo en memoria si no está disponible). */
(function () {
  'use strict';
  var Impro = window.Impro = window.Impro || {};

  var CLAVE_SESION = 'impro.sesion.v1';
  var PREFIJO_LISTA = 'impro.lista.';
  var memoria = {};

  var disponible = (function () {
    try {
      var k = '__impro_prueba__';
      window.localStorage.setItem(k, k);
      window.localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  })();

  function leer(clave) {
    try {
      var raw = disponible ? window.localStorage.getItem(clave) : memoria[clave];
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function escribir(clave, valor) {
    var raw = JSON.stringify(valor);
    memoria[clave] = raw;
    if (!disponible) return;
    try {
      window.localStorage.setItem(clave, raw);
    } catch (e) {
      disponible = false;
    }
  }

  function borrar(clave) {
    delete memoria[clave];
    if (!disponible) return;
    try { window.localStorage.removeItem(clave); } catch (e) { /* nada */ }
  }

  Impro.state = {
    sesion: null,
    almacenamientoDisponible: function () { return disponible; },
    hayGuardada: function () { return !!leer(CLAVE_SESION); },
    cargar: function () {
      this.sesion = leer(CLAVE_SESION);
      return this.sesion;
    },
    guardar: function () {
      if (this.sesion) escribir(CLAVE_SESION, this.sesion);
    },
    nueva: function () {
      this.sesion = Impro.session.nuevaSesion();
      this.guardar();
      return this.sesion;
    },
    borrar: function () {
      this.sesion = null;
      borrar(CLAVE_SESION);
    },
    leerLista: function (nombre, porDefecto) {
      var l = leer(PREFIJO_LISTA + nombre);
      return Array.isArray(l) && l.length ? l : porDefecto.slice();
    },
    guardarLista: function (nombre, lista) {
      escribir(PREFIJO_LISTA + nombre, lista);
    }
  };
})();
