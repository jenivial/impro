# Flujo de una sesión

Recorrido de una noche de práctica, de principio a fin. Las reglas de cada juego están en `JUEGOS.md` y el cálculo de notas en `PUNTAJES.md`.

## 1. Crear la sesión

- El host escribe un nombre para la sesión (por ejemplo, "Práctica del miércoles").
- Agrega a los participantes uno por uno. Puede quitarlos o cambiarles el nombre.
- Se necesitan al menos 2 participantes para empezar.
- Hay un interruptor: **"Hay público disponible para ayudar"**.
  - Activado: los juegos que necesitan personas de apoyo (Completa la frase y Freeze) pueden salir aunque no haya suficientes participantes, porque el apoyo lo pone el público.
  - Desactivado: el apoyo debe salir de los participantes que no están jugando.

## 2. Sortear un juego

El host toca **"Juego aleatorio"**.

**Qué juegos pueden salir**

- Solo los de tipo `normal`. Preguntas y Monólogo están reservados para la eliminación y la final.
- Un juego puede salir si el número de participantes activos es mayor o igual a los jugadores que necesita.
- Si el interruptor de público está desactivado, también debe alcanzar para el apoyo: `jugadores + apoyo ≤ participantes activos`.
- Ejemplos con el público activado:
  - 2 participantes: Completa la frase, Géneros, Jeringonsa y normal, Más menos otra.
  - 3 participantes: los anteriores, Abecedario y Papelitos en el piso.
  - 4 participantes: los anteriores, Cuadrado holandés, Doblaje, Freeze, Objeción y Tostadora.
  - 5 o más: todos los juegos normales, incluidos Ascensor y Famosos.

**Cómo se sortea**

- No repite el juego que acaba de salir.
- Prefiere los juegos que menos han salido en la sesión. Cuando ya salieron todos los posibles, el ciclo se reinicia.
- Para elegir a los jugadores, prefiere a quienes han jugado menos escenas. Si hay empate, elige al azar.
- El host puede cambiar el juego a mano, volver a sortear a los jugadores o intercambiar a dos personas antes de empezar.

## 3. Jugar

- Se abre la **pantalla del juego** con las reglas y la ayuda interactiva propia del juego.
- Se muestran los jugadores sorteados y, si aplica, las personas de apoyo.
- El host puede definir la duración (valor inicial sugerido: 3 minutos).
- Al terminar, el host toca **"Terminar y calificar"**.

## 4. Calificar

- El host toca el puntaje del público (1 a 5) y el suyo (1 a 5).
- El sitio muestra la nota (el promedio) y el host confirma.
- La nota se guarda para cada participante que jugó la escena.
- Se muestra el ranking actualizado.

## 5. Bloque de eliminación

- Cada cierto número de rondas (valor inicial: 3), el sitio propone un **duelo de Preguntas** entre las dos personas con los promedios más bajos.
- Se abre la pantalla de Preguntas con el temporizador de 3 segundos y los botones de eliminación.
- Quien pierde queda eliminado y sale de la lista activa.
- Si el host lo prefiere, puede posponer o saltarse el bloque.

## 6. Final

- Cuando quedan dos personas activas, el sitio propone la **final con Monólogo**.
- Cada finalista hace su monólogo por turnos y se califica con el mismo sistema.
- Gana quien tenga la nota más alta. Si empatan, el host decide.

## 7. Cierre

- Pantalla de resultados con la persona ganadora, el ranking completo y el historial de escenas.
- Botón para copiar el resumen como texto y botón para descargar la sesión en formato JSON.
- Botón para empezar una sesión nueva.

## Guardado

- Todo se guarda en `localStorage`. Si se cierra la pestaña, la sesión se puede retomar.
- Debe existir un botón para reiniciar y borrar los datos, siempre con confirmación.

## Casos límite

- **Un participante se va a mitad de la noche:** el host lo marca como inactivo. Conserva su historial pero no entra en sorteos.
- **Un participante llega tarde:** se agrega a la lista. Entra al sorteo con cero escenas jugadas.
- **Quedan menos participantes que los que pide un juego:** ese juego deja de salir.
- **Quedan solo 2 personas activas:** se pasa directo a la final.
- **Se cierra por accidente:** al volver a abrir, el sitio ofrece retomar la sesión.

## Decisiones pendientes

Marcadas como supuestos en los documentos. Confirmar antes de la presentación:

1. Cuántas rondas se juegan entre una eliminación y la siguiente.
2. Si en la final hay dos finalistas con un monólogo cada uno.
3. Cómo participan las personas de apoyo de Completa la frase (2) y Freeze (3) cuando no hay público.
4. Si la nota de una escena se asigna a todos los que jugaron, también a los reemplazos de Abecedario y Objeción.
5. Quién decide cuándo entra el siguiente improvisador en Ascensor.
6. El orden exacto de las parejas en Cuadrado holandés.
7. De dónde salen las frases de Papelitos en el piso cuando no hay público que las escriba (se propone un banco de frases editable en el sitio).
