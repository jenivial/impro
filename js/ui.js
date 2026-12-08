/* Utilidades de interfaz: creación de elementos, temporizadores, confirmaciones y avisos. */
(function () {
  'use strict';
  var Impro = window.Impro = window.Impro || {};

  // h('button', {class: 'btn', onclick: fn}, ['Texto'])
  function h(tag, attrs, hijos) {
    var el = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.indexOf('on') === 0 && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'value') el.value = v;
      else if (k === 'checked') el.checked = !!v;
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    agregar(el, hijos);
    return el;
  }

  function agregar(el, hijos) {
    if (hijos === null || hijos === undefined || hijos === false) return;
    if (!Array.isArray(hijos)) hijos = [hijos];
    hijos.forEach(function (c) {
      if (Array.isArray(c)) agregar(el, c);
      else if (c === null || c === undefined || c === false) return;
      else if (typeof c === 'string' || typeof c === 'number') el.appendChild(document.createTextNode(String(c)));
      else el.appendChild(c);
    });
  }

  function vaciar(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  // Funciones que se ejecutan al salir de la pantalla actual (por ejemplo, detener temporizadores).
  var limpiezas = [];
  function alSalir(fn) { limpiezas.push(fn); }
  function limpiar() {
    var l = limpiezas; limpiezas = [];
    l.forEach(function (fn) { try { fn(); } catch (e) { /* nada */ } });
  }

  function boton(texto, onclick, clase, extra) {
    var attrs = { type: 'button', class: 'btn ' + (clase || 'btn-secundario'), onclick: onclick };
    if (extra) Object.keys(extra).forEach(function (k) { attrs[k] = extra[k]; });
    return h('button', attrs, texto);
  }

  // Cuenta regresiva corta (por ejemplo, 3 segundos). El estado se muestra con número, barra y texto.
  function cuentaRegresiva(opts) {
    var segundos = opts.segundos || 3;
    var num = h('div', { class: 'timer-num', 'aria-hidden': 'true' }, String(segundos));
    var relleno = h('div', { class: 'timer-relleno' });
    var barra = h('div', { class: 'timer-barra', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(segundos), 'aria-valuenow': String(segundos), 'aria-label': 'Tiempo restante' }, relleno);
    var msg = h('div', { class: 'timer-msg', 'aria-live': 'assertive' }, opts.mensajeInicial || 'Listo');
    var el = h('div', { class: 'timer' }, [num, barra, msg]);
    var intervalo = null, inicio = 0;

    function pintar(resta) {
      num.textContent = String(Math.ceil(resta));
      relleno.style.width = (resta / segundos * 100) + '%';
      barra.setAttribute('aria-valuenow', String(Math.ceil(resta)));
      el.classList.toggle('urgente', resta > 0 && resta <= 1);
      el.classList.toggle('agotado', resta <= 0);
    }
    function detener() { if (intervalo) clearInterval(intervalo); intervalo = null; }
    function reiniciar() {
      detener();
      inicio = Date.now();
      msg.textContent = 'Corre el tiempo';
      pintar(segundos);
      intervalo = setInterval(function () {
        var resta = Math.max(0, segundos - (Date.now() - inicio) / 1000);
        pintar(resta);
        if (resta <= 0) {
          detener();
          msg.textContent = '¡Tiempo!';
          if (opts.onFin) opts.onFin();
        }
      }, 100);
    }
    function reposo(texto) {
      detener();
      pintar(segundos);
      msg.textContent = texto || 'Listo';
    }
    alSalir(detener);
    pintar(segundos);
    return { el: el, reiniciar: reiniciar, detener: detener, reposo: reposo };
  }

  // Duración de la escena, editable (valor inicial: 3 minutos).
  function temporizadorEscena(minutos) {
    var total = (minutos || 3) * 60;
    var resta = total, intervalo = null, ultimo = 0;
    var pantalla = h('span', { class: 'escena-tiempo', 'aria-live': 'off' });
    var estado = h('span', { class: 'escena-estado', 'aria-live': 'polite' });
    var bMenos = boton('−1 min', function () { ajustar(-60); }, 'btn-chico', { 'aria-label': 'Restar un minuto' });
    var bMas = boton('+1 min', function () { ajustar(60); }, 'btn-chico', { 'aria-label': 'Sumar un minuto' });
    var bIniciar = boton('Iniciar', alternar, 'btn-chico btn-amarillo');
    var bReiniciar = boton('Reiniciar', reiniciar, 'btn-chico');
    var el = h('div', { class: 'escena-timer' }, [
      h('span', { class: 'escena-icono', 'aria-hidden': 'true' }, '⏱'), pantalla, estado,
      h('div', { class: 'escena-controles' }, [bMenos, bMas, bIniciar, bReiniciar])
    ]);

    function mmss(s) {
      s = Math.max(0, Math.ceil(s));
      var m = Math.floor(s / 60), r = s % 60;
      return m + ':' + (r < 10 ? '0' : '') + r;
    }
    function pintar() {
      pantalla.textContent = mmss(resta);
      el.classList.toggle('agotado', resta <= 0);
      estado.textContent = resta <= 0 ? '¡Tiempo!' : (intervalo ? 'En curso' : 'En pausa');
      bIniciar.textContent = intervalo ? 'Pausar' : 'Iniciar';
      bMenos.disabled = !!intervalo; bMas.disabled = !!intervalo;
    }
    function ajustar(d) {
      total = Math.max(60, total + d);
      resta = total;
      pintar();
    }
    function detener() { if (intervalo) clearInterval(intervalo); intervalo = null; }
    function alternar() {
      if (intervalo) { detener(); pintar(); return; }
      if (resta <= 0) resta = total;
      ultimo = Date.now();
      intervalo = setInterval(function () {
        var ahora = Date.now();
        resta -= (ahora - ultimo) / 1000;
        ultimo = ahora;
        if (resta <= 0) { resta = 0; detener(); }
        pintar();
      }, 250);
      pintar();
    }
    function reiniciar() { detener(); resta = total; pintar(); }
    alSalir(detener);
    pintar();
    return { el: el };
  }

  // Confirmación propia (sin diálogos del navegador).
  function confirmar(mensaje, onSi, textoSi) {
    var anterior = document.activeElement;
    var fondo;
    function cerrar() { if (fondo.parentNode) fondo.parentNode.removeChild(fondo); if (anterior && anterior.focus) anterior.focus(); }
    var bNo = boton('Cancelar', cerrar, 'btn-secundario');
    var bSi = boton(textoSi || 'Sí, continuar', function () { cerrar(); onSi(); }, 'btn-principal');
    fondo = h('div', { class: 'modal-fondo' }, h('div', { class: 'modal', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'modal-texto' }, [
      h('p', { id: 'modal-texto' }, mensaje),
      h('div', { class: 'acciones' }, [bSi, bNo])
    ]));
    fondo.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
    document.body.appendChild(fondo);
    bNo.focus();
  }

  function aviso(texto) {
    var t = h('div', { class: 'toast', role: 'status' }, texto);
    document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2600);
  }

  // Lista editable guardada en el navegador (géneros, famosos).
  function listaEditable(nombre, porDefecto, titulo, onCambio) {
    var area = h('textarea', { rows: '6', id: 'lista-' + nombre }, Impro.state.leerLista(nombre, porDefecto).join('\n'));
    return h('details', { class: 'editar-lista' }, [
      h('summary', null, titulo),
      h('label', { for: 'lista-' + nombre }, 'Un elemento por línea'),
      area,
      h('div', { class: 'acciones' }, [
        boton('Guardar lista', function () {
          var l = area.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
          if (!l.length) { aviso('La lista no puede quedar vacía'); return; }
          Impro.state.guardarLista(nombre, l);
          aviso('Lista guardada');
          onCambio(l);
        }, 'btn-chico btn-amarillo'),
        boton('Restaurar original', function () {
          Impro.state.guardarLista(nombre, porDefecto);
          area.value = porDefecto.join('\n');
          onCambio(porDefecto.slice());
        }, 'btn-chico')
      ])
    ]);
  }

  function azar(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  Impro.ui = {
    h: h, vaciar: vaciar, boton: boton, alSalir: alSalir, limpiar: limpiar,
    cuentaRegresiva: cuentaRegresiva, temporizadorEscena: temporizadorEscena,
    confirmar: confirmar, aviso: aviso, listaEditable: listaEditable, azar: azar
  };
  Impro.helpers = Impro.helpers || {};
})();
