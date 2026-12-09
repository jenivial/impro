# Prompt: sitio de práctica de juegos de impro

Copia el texto de la sección "Prompt" en la herramienta de IA que vayas a usar para construir el sitio (por ejemplo, Claude Code). Antes, deja en la carpeta del proyecto el `README.md` en la raíz y los otros cuatro documentos (`JUEGOS.md`, `PUNTAJES.md`, `FLUJO-SESION.md` y `DISENO.md`) dentro de una carpeta `docs/`.

## Prompt

Eres un desarrollador web con experiencia. Vas a construir un sitio web sencillo para dirigir sesiones de práctica de juegos de impro. Responde y escribe todo el texto visible del sitio en español de Colombia.

### Contexto

Hago parte de un grupo del curso Bases de la impro 2, de la escuela Improbando. Tenemos una presentación el sábado 12 de diciembre de 2026 con juegos de impro, un sistema de votación del público y del host, eliminaciones con el juego Preguntas y un Monólogo como final. Quiero un sitio para practicar esas dinámicas antes y después de esa fecha.

### Qué debe hacer el sitio

1. El host crea una sesión y agrega la lista de participantes.
2. El sitio sortea un juego que se pueda jugar con el número de participantes disponibles y sortea quiénes lo juegan.
3. Para cada juego hay una pantalla con sus reglas y una ayuda interactiva propia (por ejemplo, las letras del Abecedario, el temporizador de 3 segundos de Preguntas o los géneros al azar).
4. Al terminar cada juego, el host registra el puntaje del público y el suyo, y el sitio calcula la nota y mantiene el ranking de la sesión.
5. Cada cierto número de rondas se hace un duelo de Preguntas para eliminar a una persona. Cuando quedan dos finalistas, se juega el Monólogo.
6. Hay una biblioteca con todos los juegos, para practicar sin sesión y sin puntajes.

### Documentos que debes leer primero

Lee estos archivos completos antes de escribir código:

- `README.md`: alcance de la primera versión, tecnología y estructura de carpetas.
- `docs/JUEGOS.md`: fuente de verdad de las reglas y los datos de los 15 juegos, incluidas las ayudas que debe tener cada uno.
- `docs/PUNTAJES.md`: sistema de votación, cálculo de notas, ranking, eliminación y final.
- `docs/FLUJO-SESION.md`: recorrido de la sesión, reglas del sorteo, casos límite y decisiones pendientes.
- `docs/DISENO.md`: colores, tipografías, pantallas y componentes.

Si algo del código contradice esos documentos, manda el documento.

### Restricciones técnicas

- Solo HTML, CSS y JavaScript. Sin frameworks, sin herramientas de compilación y sin servidor.
- Usa scripts clásicos (no módulos ES), de modo que el sitio funcione abriendo `index.html` con doble clic. Organiza el código con un espacio de nombres global, por ejemplo `Impro`.
- Guarda el estado en `localStorage`, con manejo de errores si no está disponible.
- Respeta la estructura de carpetas del `README.md`.
- Diseño móvil primero, con botones grandes y legibles a distancia, pensado para el host con un celular o una tableta.
- Usa la identidad visual de `docs/DISENO.md` con variables CSS. Carga Anton y Poppins desde Google Fonts, con tipografías de respaldo.
- Accesibilidad básica: contraste suficiente, foco visible, etiquetas en los controles y que el temporizador no dependa solo del color.
- No instales dependencias de npm para que el sitio funcione.

### Alcance de la primera versión

Incluye: sesión y participantes, sorteo de juego, pantalla de juego con ayudas, votación y puntajes, ranking, eliminación con Preguntas, final con Monólogo, resultados y biblioteca.

No incluyas todavía: generador de motores, campana y temporizador generales del host, cuentas de usuario ni base de datos.

### Modelo de datos sugerido

Define los juegos en `js/games.js` a partir de la tabla de `docs/JUEGOS.md`:

```js
{
  id: "abecedario",
  nombre: "Abecedario",
  tipo: "normal",        // "normal" | "eliminacion" | "final"
  jugadores: 3,
  apoyo: 0,
  ayuda: "abecedario"    // nombre de la ayuda en js/helpers/
}
```

Estado de la sesión, guardado en `localStorage`:

```js
{
  nombre: "Práctica del miércoles",
  hayPublico: true,
  rondasPorEliminacion: 3,
  participantes: [
    { id: "p1", nombre: "Ana", activo: true, eliminado: false }
  ],
  escenas: [
    {
      ronda: 1,
      juegoId: "generos",
      jugadores: ["p1", "p2"],
      apoyo: [],
      publico: 4,
      host: 5,
      nota: 4.5
    }
  ],
  fase: "rondas"          // "rondas" | "eliminacion" | "final" | "cerrada"
}
```

Mantén la lógica de sorteo, puntajes y rondas en archivos separados de la interfaz (`session.js`, `scoring.js`) para poder probarla sin el navegador.

### Cómo trabajar

1. Lee los documentos y haz un plan breve con los archivos que vas a crear y el orden. Si algo no está claro o hay una contradicción, pregúntame antes de empezar. Las dudas ya conocidas están en la sección "Decisiones pendientes" de `docs/FLUJO-SESION.md`: usa los supuestos marcados mientras tanto y avísame cuáles usaste.
2. Construye por etapas y revisa cada una antes de seguir:
   1. Estructura, estilos base, navegación y guardado.
   2. Participantes y sorteo de juego.
   3. Pantalla de juego con reglas y ayudas, empezando por Abecedario, Preguntas, Géneros, Jeringonsa y Más, menos, otra.
   4. Votación, notas y ranking.
   5. Bloque de eliminación, final y resultados.
   6. Resto de ayudas y biblioteca.
3. No inventes reglas. Las reglas de cada juego salen de `docs/JUEGOS.md`.
4. Escribe una prueba sencilla de `scoring.js` y `session.js` que se pueda ejecutar con Node (`node tests/scoring.test.js`) usando los casos de `docs/PUNTAJES.md`.
5. Prueba el sitio en pantalla de celular (360 px) y en escritorio, y confirma que funciona abriendo `index.html` directamente.

### Criterios de aceptación

- [ ] Se puede crear una sesión con 2 o más participantes y el sorteo solo propone juegos posibles para ese número.
- [ ] Con 2 participantes salen solo juegos de 2 jugadores, y con 5 o más pueden salir todos los juegos normales.
- [ ] El sorteo no repite el juego anterior y prefiere a quienes han jugado menos.
- [ ] Cada juego tiene reglas visibles y su ayuda interactiva.
- [ ] Abecedario muestra las letras (la Ñ es opcional), un temporizador de 3 segundos y el cambio de jugador por error.
- [ ] Preguntas tiene temporizador de 3 segundos y botones de eliminación con motivo.
- [ ] La nota de una escena es el promedio del puntaje del público y el del host, con coma decimal.
- [ ] El ranking usa el promedio por persona y muestra cuántas escenas jugó cada una.
- [ ] Después del número configurado de rondas se propone el duelo de Preguntas entre las dos personas con los promedios más bajos.
- [ ] Cuando quedan dos personas activas se pasa a la final con Monólogo.
- [ ] Se puede deshacer la última calificación.
- [ ] La sesión se conserva al recargar la página y se puede retomar.
- [ ] Hay un botón para reiniciar con confirmación.
- [ ] La biblioteca permite abrir cualquier juego sin sesión y sin puntajes.
- [ ] Funciona abriendo `index.html` con doble clic, en celular y en escritorio.
- [ ] Las pruebas de puntajes pasan.

### Al terminar

Resume qué construiste, qué supuestos usaste, qué quedó pendiente y cómo ejecutar el sitio y las pruebas.
