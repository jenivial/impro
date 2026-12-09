/* Papelitos en el piso: contador de papelitos leídos, banco editable de frases para practicar sin público y recordatorio. */
(function () {
  'use strict';
  var ui = window.Impro.ui, h = ui.h;
  var POR_DEFECTO = [
    'Como mi madre siempre decía…', 'No hay mal que por bien no venga', 'El que madruga, Dios lo ayuda',
    '¿Quién se comió mi arepa?', 'Nunca confíes en un gato con corbata', 'Ese no era mi celular',
    'Mañana empiezo la dieta', 'Siempre quise ser astronauta', 'Pásame la sal, por favor',
    'Eso no estaba en el contrato', 'Hoy no, Satanás', 'Me gané la lotería',
    'Mi perro sabe hablar francés', 'El bus no para aquí', 'Yo no fui, fue el vecino',
    'Llueve sobre mojado', '¿Alguien vio mis llaves?', 'Esto es un atraco… de amor',
    'Ya casi llegamos', 'No me mires así', 'Camarón que se duerme se lo lleva la corriente',
    'Quiero hablar con el gerente', 'Te lo juro por mi abuela', 'El café se enfrió'
  ];

  window.Impro.helpers.papelitos = function (cont) {
    var lista = window.Impro.state.leerLista('papelitos', POR_DEFECTO);
    var leidos = 0, usadas = [], actual = null;

    function sacarFrase() {
      var quedan = lista.filter(function (f) { return usadas.indexOf(f) === -1; });
      if (!quedan.length) { usadas = []; quedan = lista.slice(); }
      actual = ui.azar(quedan);
      usadas.push(actual);
      render();
    }

    function render() {
      ui.vaciar(cont);
      cont.appendChild(h('div', { class: 'grande-caja', 'aria-live': 'polite' }, [
        h('div', { class: 'etiqueta' }, 'Papelitos leídos'),
        h('div', { class: 'grande-texto' }, String(leidos))
      ]));
      cont.appendChild(h('div', { class: 'acciones' }, [
        ui.boton('+1 papelito leído', function () { leidos++; render(); }, 'btn-amarillo btn-grande'),
        leidos ? ui.boton('Restar uno', function () { leidos--; render(); }, 'btn-chico') : null
      ]));
      cont.appendChild(h('p', { class: 'estado-escena' }, [h('strong', null, 'Recuerden: '), 'incluyan en la escena lo que dicen los papelitos y denle un sentido a la historia.']));

      cont.appendChild(h('details', { class: 'editar-lista' }, [
        h('summary', null, 'Practicar sin público: banco de frases'),
        h('p', null, 'Saca frases una por una y escríbelas en papelitos antes de empezar.'),
        h('div', { class: 'grande-caja', 'aria-live': 'polite' }, [
          h('div', { class: 'etiqueta' }, 'Frase'),
          h('div', { class: 'grande-texto' }, actual || 'Saca la primera frase')
        ]),
        h('div', { class: 'acciones' }, ui.boton('Sacar frase', sacarFrase, 'btn-amarillo')),
        usadas.length ? h('p', { class: 'estado-escena' }, 'Ya salieron (' + usadas.length + ' de ' + lista.length + '): ' + usadas.join(' · ')) : null
      ]));
      cont.appendChild(ui.listaEditable('papelitos', POR_DEFECTO, 'Editar banco de frases', function (l) { lista = l; usadas = []; actual = null; render(); }));
    }
    render();
  };
})();
