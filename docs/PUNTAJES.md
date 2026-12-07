# Sistema de votación y puntajes

Reglas de la presentación del curso Bases de la impro 2. Los puntos marcados como **Supuesto** son decisiones que se tomaron para poder construir el sitio y conviene confirmarlas.

## Calificar una escena

Cada impro recibe una calificación de 1 a 5.

1. **Puntaje del público:**
   - El host dice los puntajes en orden: "Este juego merece un 1, un 2, un 3, un 4, un 5".
   - Las personas aplauden en el número que creen que merece la impro.
   - El puntaje del público es el número que más suena.
   - Si dos números suenan igual de fuerte, el host decide cuál se toma.
2. **Puntaje del host:** el host da su propio puntaje de 1 a 5.
3. **Calificación de la escena:** es el promedio del puntaje del público y del puntaje del host.

```
nota = (público + host) / 2
```

Ejemplos:

| Público | Host | Nota |
|---|---|---|
| 4 | 5 | 4,5 |
| 3 | 3 | 3 |
| 5 | 2 | 3,5 |
| 1 | 2 | 1,5 |

En el sitio los números se muestran con coma decimal (4,5) y con un decimal como máximo.

## Cómo se manejan en el sitio

- El host toca el número del público (1 a 5) y el número del host (1 a 5).
- El sitio muestra la nota resultante antes de guardarla.
- Se puede deshacer la última calificación y corregir una calificación anterior.
- Una escena puede quedar sin calificar si el host decide omitirla.

## Puntaje de cada persona

- **Supuesto:** la nota de una escena se le asigna a cada participante que jugó esa escena.
- **Supuesto:** las personas de apoyo (por ejemplo, el público que completa frases) no reciben nota.
- **Supuesto:** en Abecedario y Objeción, reciben la nota quienes pasaron por la escena, incluidas las personas que salieron o entraron como reemplazo.
- **Supuesto:** el puntaje de una persona en la sesión es el **promedio** de las notas de sus escenas, no la suma. Así, quien juega más veces no tiene ventaja.
- Junto al promedio se muestra cuántas escenas jugó la persona.
- **Supuesto:** el juego Preguntas no se califica con este sistema. Solo sirve para eliminar.

## Ranking

- Se ordena de mayor a menor promedio.
- Si dos personas tienen el mismo promedio, el host decide.
- Las personas eliminadas salen del ranking activo, pero se conservan en el historial de la sesión.

## Eliminación

Después de algunas rondas, las personas con peores calificaciones se enfrentan en el juego Preguntas.

- **Supuesto:** el número de rondas entre eliminaciones es configurable. Valor inicial: 3.
- **Supuesto:** cada bloque de eliminación es un duelo de Preguntas entre las dos personas con los promedios más bajos entre quienes siguen activas. Pierde quien incumple las reglas del juego (no dice una pregunta en 3 segundos, devuelve la pregunta o hace una afirmación) y queda eliminada.
- Si dos personas empatan en el segundo promedio más bajo, el host decide quién juega.
- Se necesitan al menos 3 personas activas para hacer un duelo de eliminación.
- Se repiten rondas y bloques de eliminación hasta que queden dos personas activas.

## Final

- Quedan dos finalistas. Esto se decidió así, aunque falta confirmarlo.
- La noche cierra con el juego Monólogo.
- **Supuesto:** cada finalista hace su monólogo por turnos. Cada monólogo se califica con el mismo sistema de votación (público, host y promedio). Gana quien obtiene la nota más alta. Si empatan, el host decide.

## Reglas de cálculo para el código

```js
// Nota de una escena, con valores de 1 a 5
function notaEscena(publico, host) {
  return (publico + host) / 2;
}

// Promedio de una persona a partir de sus notas
function promedio(notas) {
  if (notas.length === 0) return null;
  return notas.reduce((a, n) => a + n, 0) / notas.length;
}
```

Pruebas mínimas que deben pasar:

| Caso | Resultado esperado |
|---|---|
| `notaEscena(4, 5)` | 4.5 |
| `notaEscena(1, 1)` | 1 |
| `notaEscena(5, 5)` | 5 |
| `promedio([4.5, 3, 5])` | 4.1666… (se muestra como 4,2) |
| `promedio([])` | `null` (se muestra como un guion, sin nota) |
