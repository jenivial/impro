/* Datos de los juegos. Fuente de verdad: docs/JUEGOS.md */
(function (root) {
  'use strict';
  var Impro = root.Impro = root.Impro || {};

  var lista = [
    {
      id: 'abecedario', nombre: 'Abecedario', tipo: 'normal', jugadores: 3, apoyo: 0, ayuda: 'abecedario',
      reglas: [
        ['Participantes', 'Tres improvisadores. Dos están en escena y uno espera para reemplazar.'],
        ['Cómo se juega', 'Dos improvisadores pasan al frente y el tercero espera a un lado. Se da un motor para iniciar la escena. La primera persona inicia su diálogo con una frase que empiece por A, la segunda responde con una que empiece por B, y así con todas las letras, turnándose los dos. Se deben usar todas las letras del abecedario; la única que se puede omitir es la Ñ, aunque si se usa es válida.'],
        ['Errores', 'Si alguien se equivoca de letra o no logra decir una frase en tres segundos, sale de la escena y entra la tercera persona con el mismo personaje de quien se equivocó. La persona que salió pasa a ser la que espera y reemplazará a quien se equivoque después.'],
        ['Final', 'El juego termina al llegar a la letra Z.']
      ]
    },
    {
      id: 'ascensor', nombre: 'Ascensor', tipo: 'normal', jugadores: 5, apoyo: 0, ayuda: 'ascensor',
      reglas: [
        ['Participantes', 'Cinco improvisadores.'],
        ['Cómo se juega', 'Entra un improvisador a escena y hace un monólogo. Luego entra un segundo improvisador, toma el foco y propone una nueva escena entre los dos. Después entra el tercero y se crea una escena entre los tres. Así sucesivamente hasta que entra el quinto.'],
        ['Regreso', 'Cuando el quinto improvisador sale de escena, los cuatro que quedan retoman la escena de cuatro. Sale el cuarto, que fue el último en entrar, y los tres retoman la escena de tres. Así se continúa hasta retomar la escena de uno.'],
        ['Final', 'El juego termina cuando se retoma la escena de uno y se le da cierre.'],
        ['Pendiente por confirmar', 'Quién decide cuándo entra el siguiente improvisador (él mismo o el host con la campana).']
      ]
    },
    {
      id: 'completa-la-frase', nombre: 'Completa la frase', tipo: 'normal', jugadores: 2, apoyo: 2, ayuda: 'completaLaFrase',
      reglas: [
        ['Participantes', 'Dos improvisadores y dos personas del público, una por cada improvisador.'],
        ['Preparación', 'Cada improvisador tiene asignada una persona del público que completará sus frases. Las personas del público no actúan; su única función es completar las frases de su improvisador.'],
        ['Cómo se juega', 'Se da un motor y los dos improvisadores pasan a escena. Mientras juegan, cuando un improvisador quiere, deja una frase a medias, voltea a ver a su persona del público y esta la completa por él. La escena continúa a partir de lo que dijo el público.'],
        ['Recomendaciones', 'Los improvisadores deben aceptar y justificar lo que diga el público, sin corregirlo, y mantener la coherencia de la escena.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'cuadrado-holandes', nombre: 'Cuadrado holandés', tipo: 'normal', jugadores: 4, apoyo: 0, ayuda: 'cuadradoHolandes',
      reglas: [
        ['Participantes', 'Cuatro improvisadores.'],
        ['Preparación', 'Los cuatro se ubican formando un cuadrado: dos improvisadores al frente (A a la izquierda y B a la derecha) y dos atrás (C a la izquierda y D a la derecha). El público asigna un género a cada improvisador. El género del que está adelante a la derecha es el que rige la escena.'],
        ['Cómo se juega', 'Solo dos improvisadores juegan a la vez. La pareja de adelante (A y B) inicia la escena con el género de B. Cuando el host hace sonar la campana, el cuadrado gira en el sentido de las manecillas del reloj: sale A y entra a escena la nueva persona, D, que juega con B una nueva escena con el género de D. En la siguiente campana vuelve a girar el cuadrado: sale B y entra C, que juega con D una escena con el género de C.'],
        ['Historias', 'Cada pareja juega una escena totalmente distinta a las de las otras tres. Cuando el cuadrado ha girado cuatro veces, cada pareja continúa su historia, con saltos en el tiempo si es necesario, de modo que surgen cuatro historias.'],
        ['Final', 'Cada pareja suele jugar tres veces: primera escena con la información básica, segunda con el conflicto y tercera con la solución. Se busca que las cuatro historias queden concluidas.'],
        ['Pendiente por confirmar', 'Orden completo de las parejas. Según lo descrito: A y B, luego B y D, luego D y C, y luego C y A.']
      ]
    },
    {
      id: 'doblaje', nombre: 'Doblaje', tipo: 'normal', jugadores: 4, apoyo: 0, ayuda: 'doblaje',
      reglas: [
        ['Participantes', 'Cuatro improvisadores. Dos están en escena y dos están en las esquinas.'],
        ['Cómo se juega', 'Se da un motor y empieza la escena. Los dos improvisadores en escena no pueden hablar: ellos ponen la corporalidad. Las voces las ponen los dos improvisadores de las esquinas, que observan la escena y hablan por los personajes.'],
        ['Recomendaciones', 'Los improvisadores en escena deben escuchar las voces de sus compañeros y, según lo que estas propongan, dar la corporalidad con gestos, movimientos y labios que cuadren con lo que se dice. Los de las esquinas deben dar propuestas que los de la escena puedan seguir con el cuerpo.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'famosos', nombre: 'Famosos', tipo: 'normal', jugadores: 5, apoyo: 0, ayuda: 'famosos',
      reglas: [
        ['Participantes', 'Cinco improvisadores. Uno toma el rol de anfitrión (por ejemplo, un bartender o el dueño de la casa donde es la reunión).'],
        ['Preparación', 'A cada improvisador, incluido el anfitrión, se le pega en la espalda un papel con el nombre de un famoso. Nadie sabe qué famoso es.'],
        ['Cómo se juega', 'Los improvisadores van llegando al evento del anfitrión. El juego se basa en no dar pistas completas, sino ir soltando pistas a cada personaje para que identifique a su famoso. El anfitrión también debe adivinar el suyo. A medida que descubren quién son, se comportan cada vez más como ese famoso.'],
        ['Recomendaciones', 'Hay que cuidar el foco para que no se formen múltiples conversaciones al mismo tiempo. Si un improvisador no sabe quién es, debe pedir ayuda sin salir de escena.'],
        ['Final', 'Al final del juego se pregunta qué famoso fue cada uno.']
      ]
    },
    {
      id: 'freeze', nombre: 'Freeze (congelados)', tipo: 'normal', jugadores: 4, apoyo: 3, ayuda: 'freeze',
      reglas: [
        ['Participantes', 'Cuatro improvisadores del elenco (E) y tres personas del público (P).'],
        ['Preparación', 'Se ubican en fila de forma intercalada: E-P-E-P-E-P-E.'],
        ['Cómo se juega', 'Las dos primeras personas de la fila (E y P) pasan al frente y se mueven al ritmo de la música o de los aplausos del público. Cuando el host hace sonar la campana, se congelan y, desde la posición en que quedaron, arranca la primera escena.'],
        ['Cambio de escena', 'Cada vez que el host hace sonar la campana, las dos personas en escena hacen freeze. Sale la que va primera en el orden de la fila y la otra permanece. Entra la siguiente de la fila y propone la nueva escena a partir de la posición en que quedó la persona que permanece.'],
        ['Final', 'La ronda termina cuando se cierra el círculo y la última escena es entre dos integrantes del elenco (el último y el primero).']
      ]
    },
    {
      id: 'generos', nombre: 'Géneros', tipo: 'normal', jugadores: 2, apoyo: 0, ayuda: 'generos',
      reglas: [
        ['Participantes', 'Dos improvisadores.'],
        ['Cómo se juega', 'Se da un motor, los dos improvisadores pasan a escena y la historia arranca. A medida que avanza, el host hace sonar la campana y dice un género. La escena debe continuar en ese género.'],
        ['Recomendaciones', 'Se debe mantener la historia al cambiar de género.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'jeringonsa', nombre: 'Jeringonsa y normal', tipo: 'normal', jugadores: 2, apoyo: 0, ayuda: 'jeringonsa',
      reglas: [
        ['Participantes', 'Dos improvisadores.'],
        ['Cómo se juega', 'Se da un motor y la escena inicia. Cada vez que el host hace sonar la campana, los improvisadores alternan entre hablar normalmente y hablar jeringonsa, un idioma inventado.'],
        ['Recomendaciones', 'Se debe mantener la coherencia en la escena, sin importar el idioma en que se hable.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'mas-menos-otra', nombre: 'Más, menos, otra', tipo: 'normal', jugadores: 2, apoyo: 0, ayuda: 'masMenosOtra',
      reglas: [
        ['Participantes', 'Dos improvisadores.'],
        ['Cómo se juega', 'Se da un motor y arranca la escena. Cuando el host hace sonar la campana y dice "más", "menos" u "otra", el improvisador debe actuar así: con "más", exagera o aumenta lo que el host propone; con "menos", lo reduce; con "otra", lo cambia.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'objecion', nombre: 'Objeción', tipo: 'normal', jugadores: 4, apoyo: 0, ayuda: 'objecion',
      reglas: [
        ['Participantes', 'Cuatro improvisadores. Dos están en escena y dos esperan fuera.'],
        ['Cómo se juega', 'Se da un motor y empieza la historia. En cualquier momento, los improvisadores que no están en escena pueden levantar la mano y decir "objeción". La objeción puede ser sobre algo de la escena, como un movimiento o que la historia no avance, y debe estar enfocada en alguno de los improvisadores en escena.'],
        ['Decisión del host', 'Si el host deniega la objeción, las personas en escena continúan la escena. Si la acepta, la persona que objetó reemplaza al improvisador objetado, con el mismo personaje que este tenía.'],
        ['Reemplazo', 'Quien entra debe arreglar aquello que objetó. Por ejemplo, si objetó un movimiento exagerado, debe hacerlo sin exagerar. Si objetó un movimiento poco visible, debe exagerarlo.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'papelitos-en-el-piso', nombre: 'Papelitos en el piso', tipo: 'normal', jugadores: 3, apoyo: 0, ayuda: 'papelitos',
      reglas: [
        ['Participantes', 'Tres improvisadores.'],
        ['Preparación', 'Antes del juego, el público escribe frases en papelitos. Los papelitos se dejan en el piso de la escena.'],
        ['Cómo se juega', 'Se da un motor y la escena inicia. A medida que se va creando la escena, los improvisadores deben incluir en ella las frases de los papelitos. Por ejemplo, pueden decir "como mi madre siempre decía", levantar un papelito y leer exactamente lo que dice.'],
        ['Recomendaciones', 'Intentar incluir en la escena lo que dicen los papelitos y darle un sentido a la historia.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'tostadora', nombre: 'Tostadora', tipo: 'normal', jugadores: 4, apoyo: 0, ayuda: 'tostadora',
      reglas: [
        ['Participantes', 'Cuatro improvisadores.'],
        ['Cómo se juega', 'Los cuatro improvisadores comienzan agachados. Cuando el host hace sonar la campana, se levanta cualquier número de ellos. Si ese grupo de personas se levanta por primera vez, se crea una nueva escena entre ellas. Si se levanta una sola persona, hace un monólogo.'],
        ['Cambio de escena', 'Cuando el host vuelve a hacer sonar la campana, todos se agachan. En la siguiente campana se levantan de nuevo. Si quedan de pie las mismas personas de una escena anterior, esa escena continúa. Si el grupo es diferente, se crea una nueva escena.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    },
    {
      id: 'preguntas', nombre: 'Preguntas', tipo: 'eliminacion', jugadores: 2, apoyo: 0, ayuda: 'preguntas',
      reglas: [
        ['Participantes', 'Dos improvisadores.'],
        ['Cómo se juega', 'Se da un motor y la escena inicia. Los improvisadores solo pueden hablar con preguntas. Cada intervención debe responder a la pregunta anterior con otra pregunta que siga conectada con el motor.'],
        ['Reglas', ['Todo lo que se dice debe ser una pregunta.', 'No se puede devolver ni repetir la pregunta recibida.']],
        ['Eliminación', 'Pierde la persona que en tres segundos no logra generar una pregunta, que devuelve la pregunta recibida o que hace una afirmación.'],
        ['Recomendaciones', 'Responde de forma implícita dentro de la nueva pregunta, y aporta un dato, una emoción o un conflicto para darle material al compañero. Evita las preguntas que frenan la escena, como "¿Qué?" o "¿Por qué?" a secas.'],
        ['Final', 'El juego termina cuando uno de los dos pierde.']
      ]
    },
    {
      id: 'monologo', nombre: 'Monólogo', tipo: 'final', jugadores: 1, apoyo: 0, ayuda: 'monologo',
      reglas: [
        ['Participantes', 'Un improvisador en escena.'],
        ['Cómo se juega', 'Se da un motor y el improvisador pasa a escena para generar un monólogo a partir de él.'],
        ['Recomendaciones', 'Mantener una historia con inicio, desarrollo y cierre, y definir quién es el personaje y qué quiere.'],
        ['Final', 'El juego tiene un tiempo definido por el host y termina cuando este se cumple.']
      ]
    }
  ];

  Impro.games = {
    lista: lista,
    porId: function (id) {
      for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
      return null;
    },
    etiqueta: function (juego) {
      if (juego.tipo === 'eliminacion') return 'Eliminación de la noche';
      if (juego.tipo === 'final') return 'Final del match';
      return '';
    }
  };

  if (typeof module === 'object' && module.exports) module.exports = Impro.games;
})(typeof window !== 'undefined' ? window : globalThis);
