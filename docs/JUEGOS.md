# Juegos de impro: fuente de verdad

Este documento reúne las reglas de los juegos y los datos que necesita el sitio. Si el sitio y este documento se contradicen, manda este documento.

## Glosario

Definiciones propuestas, ajustar si hace falta.

- **Host:** la persona que dirige la noche. Da los motores, hace sonar la campana, define los tiempos y califica.
- **Motor:** la idea inicial (un tema, un lugar o una situación) con la que arranca una escena.
- **Foco:** quién lleva la atención de la escena en un momento dado.
- **Campana:** la señal que hace sonar el host para cambiar algo en la escena.

## Resumen

Los juegos van ordenados alfabéticamente, salvo Preguntas (la eliminación) y Monólogo (la final del match), que van al final. Los juegos de tipo `normal` pueden salir en cualquier momento de la noche.

- **Jugadores:** improvisadores que participan en el juego.
- **Apoyo:** personas que no actúan pero cumplen una función (por ejemplo, voluntarios del público).
- **Tiempo:** el host define la duración. Valor inicial sugerido: 3 minutos, editable.

| id | Juego | Tipo | Jugadores | Apoyo | Ayuda en el sitio |
|---|---|---|---|---|---|
| `abecedario` | Abecedario | normal | 3 | 0 | Tablero de letras y temporizador de 3 s |
| `ascensor` | Ascensor | normal | 5 | 0 | Contador de entradas y regresos |
| `completa-la-frase` | Completa la frase | normal | 2 | 2 (público) | Parejas jugador y apoyo |
| `cuadrado-holandes` | Cuadrado holandés | normal | 4 | 0 | Cuadrado con rotación |
| `doblaje` | Doblaje | normal | 4 | 0 | Roles de cuerpo y de voz |
| `famosos` | Famosos | normal | 5 | 0 | Lista de famosos al azar |
| `freeze` | Freeze (congelados) | normal | 4 (elenco) | 3 (público) | Fila y rotación |
| `generos` | Géneros | normal | 2 | 0 | Géneros al azar |
| `jeringonsa` | Jeringonsa y normal | normal | 2 | 0 | Indicador de idioma |
| `mas-menos-otra` | Más, menos, otra | normal | 2 | 0 | Botones y ejemplos |
| `objecion` | Objeción | normal | 4 | 0 | Botones de objeción |
| `papelitos-en-el-piso` | Papelitos en el piso | normal | 3 | 0 | Contador de papelitos y banco de frases para practicar |
| `tostadora` | Tostadora | normal | 4 | 0 | Indicador de pie o agachados |
| `preguntas` | Preguntas | eliminación | 2 | 0 | Temporizador de 3 s y motivos |
| `monologo` | Monólogo | final | 1 | 0 | Temporizador y recordatorios |

---

## Abecedario

- **Participantes:** tres improvisadores. Dos están en escena y uno espera para reemplazar.
- **Cómo se juega:** dos improvisadores pasan al frente y el tercero espera a un lado. Se da un motor para iniciar la escena. La primera persona inicia su diálogo con una frase que empiece por A, la segunda responde con una que empiece por B, y así con todas las letras, turnándose los dos. Se deben usar todas las letras del abecedario; la única que se puede omitir es la Ñ, aunque si se usa es válida.
- **Errores:** si alguien se equivoca de letra o no logra decir una frase en tres segundos, sale de la escena y entra la tercera persona con el mismo personaje de quien se equivocó. La persona que salió pasa a ser la que espera y reemplazará a quien se equivoque después.
- **Final:** el juego termina al llegar a la letra Z.
- **Ayuda en el sitio:**
  - Tablero con las letras de la A a la Z. La Ñ aparece como letra opcional entre la N y la O.
  - Letra actual en grande y botón "Siguiente letra".
  - Temporizador de 3 segundos que se reinicia con cada letra.
  - Botón "Error" que intercambia a quien falló con quien espera y lo deja registrado.
  - Muestra quiénes están en escena y quién espera.

## Ascensor

- **Participantes:** cinco improvisadores.
- **Cómo se juega:** entra un improvisador a escena y hace un monólogo. Luego entra un segundo improvisador, toma el foco y propone una nueva escena entre los dos. Después entra el tercero y se crea una escena entre los tres. Así sucesivamente hasta que entra el quinto.
- **Regreso:** cuando el quinto improvisador sale de escena, los cuatro que quedan retoman la escena de cuatro. Sale el cuarto, que fue el último en entrar, y los tres retoman la escena de tres. Así se continúa hasta retomar la escena de uno.
- **Final:** el juego termina cuando se retoma la escena de uno y se le da cierre.
- **Ayuda en el sitio:**
  - Indicador de fase: entradas del 1 al 5 y regresos del 4 al 1.
  - Botón "Entra el siguiente" y botón "Sale el último".
  - Muestra quién está en escena en cada momento.
- **Pendiente por confirmar:** quién decide cuándo entra el siguiente improvisador (él mismo o el host con la campana).

## Completa la frase

- **Participantes:** dos improvisadores y dos personas del público, una por cada improvisador.
- **Preparación:** cada improvisador tiene asignada una persona del público que completará sus frases. Las personas del público no actúan; su única función es completar las frases de su improvisador.
- **Cómo se juega:** se da un motor y los dos improvisadores pasan a escena. Mientras juegan, cuando un improvisador quiere, deja una frase a medias, voltea a ver a su persona del público y esta la completa por él. La escena continúa a partir de lo que dijo el público.
- **Ejemplo:** con el motor "una tienda de ropa", el primer improvisador dice: "Buenos días, señor, ¿qué tal le parece este…?" y voltea a ver a su persona del público, que completa: "…sombrero de vaquero?". El segundo improvisador responde: "Me parece que ese sombrero de vaquero es…" y voltea a ver a su persona del público, que completa: "…demasiado pequeño para mi cabeza". La escena sigue a partir de lo que dijo el público.
- **Recomendaciones:** los improvisadores deben aceptar y justificar lo que diga el público, sin corregirlo, y mantener la coherencia de la escena.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Muestra las dos parejas (improvisador y persona de apoyo).
  - Muestra el ejemplo de la escena.

## Cuadrado holandés

- **Participantes:** cuatro improvisadores.
- **Preparación:** los cuatro se ubican formando un cuadrado: dos improvisadores al frente (A a la izquierda y B a la derecha) y dos atrás (C a la izquierda y D a la derecha). El público asigna un género a cada improvisador. El género del que está adelante a la derecha es el que rige la escena.
- **Cómo se juega:** solo dos improvisadores juegan a la vez. La pareja de adelante (A y B) inicia la escena con el género de B. Cuando el host hace sonar la campana, el cuadrado gira en el sentido de las manecillas del reloj: sale A y entra a escena la nueva persona, D, que juega con B una nueva escena con el género de D. En la siguiente campana vuelve a girar el cuadrado: sale B y entra C, que juega con D una escena con el género de C.
- **Historias:** cada pareja juega una escena totalmente distinta a las de las otras tres. Cuando el cuadrado ha girado cuatro veces, cada pareja continúa su historia, con saltos en el tiempo si es necesario, de modo que surgen cuatro historias.
- **Final:** cada pareja suele jugar tres veces: primera escena con la información básica, segunda con el conflicto y tercera con la solución. Se busca que las cuatro historias queden concluidas.
- **Ayuda en el sitio:**
  - Dibujo del cuadrado con A, B, C y D y los géneros asignados.
  - Botón "Campana: girar" que muestra la pareja en escena y el género que rige.
- **Pendiente por confirmar:** orden completo de las parejas. Según lo descrito: A y B, luego B y D, luego D y C, y luego C y A. También falta un ejemplo y precisar qué cuenta como "girar cuatro veces".

## Doblaje

- **Participantes:** cuatro improvisadores. Dos están en escena y dos están en las esquinas.
- **Cómo se juega:** se da un motor y empieza la escena. Los dos improvisadores en escena no pueden hablar: ellos ponen la corporalidad. Las voces las ponen los dos improvisadores de las esquinas, que observan la escena y hablan por los personajes.
- **Recomendaciones:** los improvisadores en escena deben escuchar las voces de sus compañeros y, según lo que estas propongan, dar la corporalidad con gestos, movimientos y labios que cuadren con lo que se dice. Los de las esquinas deben dar propuestas que los de la escena puedan seguir con el cuerpo.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Muestra quiénes ponen el cuerpo y quiénes ponen la voz.
  - Muestra las recomendaciones.

## Famosos

- **Participantes:** cinco improvisadores. Uno toma el rol de anfitrión (por ejemplo, un bartender o el dueño de la casa donde es la reunión).
- **Preparación:** a cada improvisador, incluido el anfitrión, se le pega en la espalda un papel con el nombre de un famoso. Nadie sabe qué famoso es.
- **Cómo se juega:** los improvisadores van llegando al evento del anfitrión. El juego se basa en no dar pistas completas, sino ir soltando pistas a cada personaje para que identifique a su famoso. El anfitrión también debe adivinar el suyo. A medida que descubren quién son, se comportan cada vez más como ese famoso.
- **Recomendaciones:** hay que cuidar el foco para que no se formen múltiples conversaciones al mismo tiempo. Si un improvisador no sabe quién es, debe pedir ayuda sin salir de escena.
- **Final:** al final del juego se pregunta qué famoso fue cada uno.
- **Ayuda en el sitio:**
  - Lista editable de famosos para sacar cinco nombres al azar, sin repetir.
  - Los nombres sorteados se muestran uno por uno para poder escribirlos en los papeles sin que los demás los vean.
  - Al terminar, botón para revelar quién era cada uno.

## Freeze (congelados)

- **Participantes:** cuatro improvisadores del elenco (E) y tres personas del público (P).
- **Preparación:** se ubican en fila de forma intercalada: E-P-E-P-E-P-E.
- **Cómo se juega:** las dos primeras personas de la fila (E y P) pasan al frente y se mueven al ritmo de la música o de los aplausos del público. Cuando el host hace sonar la campana, se congelan y, desde la posición en que quedaron, arranca la primera escena.
- **Cambio de escena:** cada vez que el host hace sonar la campana, las dos personas en escena hacen freeze. Sale la que va primera en el orden de la fila y la otra permanece. Entra la siguiente de la fila y propone la nueva escena a partir de la posición en que quedó la persona que permanece. Ejemplo: en escena están E1 y P1. Sale E1, queda P1 y entra E2. En la siguiente campana sale P1, queda E2 y entra P2. Y así sucesivamente.
- **Final:** la ronda termina cuando se cierra el círculo y la última escena es entre dos integrantes del elenco (el último y el primero).
- **Ayuda en el sitio:**
  - Fila de siete posiciones (E1, P1, E2, P2, E3, P3, E4) con los nombres asignados.
  - Botón "Campana: cambio" que avanza la fila y muestra quién sale, quién queda y quién entra.
  - Aviso cuando se llega a la última escena (E4 y E1).

## Géneros

- **Participantes:** dos improvisadores.
- **Cómo se juega:** se da un motor, los dos improvisadores pasan a escena y la historia arranca. A medida que avanza, el host hace sonar la campana y dice un género. La escena debe continuar en ese género.
- **Recomendaciones:** se debe mantener la historia al cambiar de género.
- **Ejemplos de géneros:** acción, comedia, drama, novela mexicana, novela coreana…
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Lista editable de géneros.
  - Botón "Campana: nuevo género" que muestra uno al azar sin repetir hasta agotar la lista.

## Jeringonsa y normal

- **Participantes:** dos improvisadores.
- **Cómo se juega:** se da un motor y la escena inicia. Cada vez que el host hace sonar la campana, los improvisadores alternan entre hablar normalmente y hablar jeringonsa, un idioma inventado.
- **Recomendaciones:** se debe mantener la coherencia en la escena, sin importar el idioma en que se hable.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Indicador grande "Normal" o "Jeringonsa".
  - Botón "Campana" que alterna entre los dos.

## Más, menos, otra

- **Participantes:** dos improvisadores.
- **Cómo se juega:** se da un motor y arranca la escena. Cuando el host hace sonar la campana y dice "más", "menos" u "otra", el improvisador debe actuar así: con "más", exagera o aumenta lo que el host propone; con "menos", lo reduce; con "otra", lo cambia.
- **Ejemplos:**
  - Más: caminar, trotar, correr.
  - Menos: soy el presidente, soy el vicepresidente, soy un ministro.
  - Otra: soy un hombre, soy una mujer, soy un elefante.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Tres botones: "Más", "Menos" y "Otra". Al tocar uno, se muestra su instrucción en grande.
  - Los ejemplos de cada opción a la vista.

## Objeción

- **Participantes:** cuatro improvisadores. Dos están en escena y dos esperan fuera.
- **Cómo se juega:** se da un motor y empieza la historia. En cualquier momento, los improvisadores que no están en escena pueden levantar la mano y decir "objeción". La objeción puede ser sobre algo de la escena, como un movimiento o que la historia no avance, y debe estar enfocada en alguno de los improvisadores en escena.
- **Decisión del host:** si el host deniega la objeción, las personas en escena continúan la escena. Si la acepta, la persona que objetó reemplaza al improvisador objetado, con el mismo personaje que este tenía.
- **Reemplazo:** quien entra debe arreglar aquello que objetó. Por ejemplo, si objetó un movimiento exagerado, debe hacerlo sin exagerar. Si objetó un movimiento poco visible, debe exagerarlo.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Botón "Objeción" que pide elegir quién objeta y a quién.
  - Botones "Aceptar" y "Denegar". Si se acepta, intercambia a las dos personas y lo registra.

## Papelitos en el piso

- **Participantes:** tres improvisadores.
- **Preparación:** antes del juego, el público escribe frases en papelitos. Los papelitos se dejan en el piso de la escena.
- **Cómo se juega:** se da un motor y la escena inicia. A medida que se va creando la escena, los improvisadores deben incluir en ella las frases de los papelitos. Por ejemplo, pueden decir "como mi madre siempre decía", levantar un papelito y leer exactamente lo que dice.
- **Recomendaciones:** intentar incluir en la escena lo que dicen los papelitos y darle un sentido a la historia.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio (propuesta):**
  - Contador de papelitos leídos: el host suma uno cada vez que se lee un papelito.
  - Para practicar sin público: banco editable de frases que se pueden sortear y mostrar una por una, para escribirlas en papelitos antes de empezar.
  - Recordatorio de las recomendaciones.

## Tostadora

- **Participantes:** cuatro improvisadores.
- **Cómo se juega:** los cuatro improvisadores comienzan agachados. Cuando el host hace sonar la campana, se levanta cualquier número de ellos. Si ese grupo de personas se levanta por primera vez, se crea una nueva escena entre ellas. Si se levanta una sola persona, hace un monólogo.
- **Cambio de escena:** cuando el host vuelve a hacer sonar la campana, todos se agachan. En la siguiente campana se levantan de nuevo. Si quedan de pie las mismas personas de una escena anterior, esa escena continúa. Si el grupo es diferente, se crea una nueva escena.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Indicador "Agachados" o "De pie" que alterna con cada campana.
  - Al levantarse, permite marcar quiénes quedaron de pie y avisa si ese grupo ya tuvo una escena (continúa) o es nuevo.

## Preguntas

Juego de **eliminación** de la noche.

- **Participantes:** dos improvisadores.
- **Cómo se juega:** se da un motor y la escena inicia. Los improvisadores solo pueden hablar con preguntas. Cada intervención debe responder a la pregunta anterior con otra pregunta que siga conectada con el motor.
- **Reglas:**
  - Todo lo que se dice debe ser una pregunta.
  - No se puede devolver ni repetir la pregunta recibida.
- **Eliminación:** pierde la persona que en tres segundos no logra generar una pregunta, que devuelve la pregunta recibida o que hace una afirmación.
- **Recomendaciones:** responde de forma implícita dentro de la nueva pregunta, y aporta un dato, una emoción o un conflicto para darle material al compañero. Evita las preguntas que frenan la escena, como "¿Qué?" o "¿Por qué?" a secas.
- **Final:** el juego termina cuando uno de los dos pierde.
- **Ayuda en el sitio:**
  - Temporizador de 3 segundos con botón "Siguiente pregunta" que lo reinicia.
  - Botón "Eliminar a…" para cada jugador, con el motivo: no dijo una pregunta en 3 segundos, devolvió la pregunta o hizo una afirmación.
  - Al registrar la eliminación, el juego termina y el sitio actualiza la sesión.

## Monólogo

Juego **final** del match.

- **Participantes:** un improvisador en escena.
- **Cómo se juega:** se da un motor y el improvisador pasa a escena para generar un monólogo a partir de él.
- **Recomendaciones:** mantener una historia con inicio, desarrollo y cierre, y definir quién es el personaje y qué quiere.
- **Final:** el juego tiene un tiempo definido por el host y termina cuando este se cumple.
- **Ayuda en el sitio:**
  - Temporizador configurable.
  - Recordatorio de las recomendaciones.
  - Muestra de quién es el turno cuando hay dos finalistas.
