# Diseño

## Identidad visual

El sitio usa la identidad de la escuela Improbando ("Todos los miércoles"): rojo y amarillo intensos, titulares anchos y contundentes, tono juguetón.

### Colores

| Uso | Color |
|---|---|
| Rojo principal (barras, botones principales) | `#DE1824` |
| Amarillo (acentos, botones secundarios, etiquetas) | `#FCC612` |
| Rojo oscuro (texto de apoyo, contornos) | `#781218` |
| Crema (fondos de recuadros) | `#FFF6D6` |
| Texto | `#2B1B1B` |
| Blanco | `#FFFFFF` |
| Rosa (detalles) | `#F08484` |

Guardar los colores como variables CSS en `:root`, por ejemplo `--rojo`, `--amarillo`, `--rojo-oscuro`, `--crema`, `--texto`.

Texto blanco sobre rojo y texto oscuro (`--texto` o `--rojo-oscuro`) sobre amarillo y crema. Evitar texto amarillo sobre fondo blanco.

### Tipografías

- **Títulos:** Anton, en mayúsculas.
- **Texto:** Poppins, en pesos 400 y 600.
- Cargar ambas desde Google Fonts. Definir tipografías de respaldo (`Impact` para títulos y `system-ui` para texto) para que el sitio se vea bien sin conexión.

### Logo

Espacio opcional en el encabezado para `assets/logo.png`. Si no existe, mostrar el texto "IMPROBANDO" en Anton.

## Principios

- **Pensado para el host:** se usa en un celular o una tableta, a veces proyectado. Botones grandes (mínimo 48 px de alto), texto legible a distancia y pocos pasos por pantalla.
- **Móvil primero:** diseñar para pantallas de 360 px de ancho y adaptar a pantallas grandes.
- **Una acción principal por pantalla,** destacada en rojo.
- **Todo en español de Colombia.** Decimales con coma.
- **Accesible:** contraste suficiente, foco visible, botones con texto claro, temporizadores con indicador visual y no solo de color.
- **Sin dependencias:** que cargue rápido y funcione sin conexión una vez abierto.

## Pantallas

### 1. Inicio

- Título "Improbando".
- Botones: "Nueva sesión", "Retomar sesión" (si hay una guardada) y "Biblioteca de juegos".

### 2. Participantes

```
SESIÓN: Práctica del miércoles
[ Nombre del participante ] [Agregar]

 • Ana           [editar] [quitar]
 • Carlos        [editar] [quitar]
 • Laura         [editar] [quitar]

[x] Hay público disponible para ayudar
Participantes: 3

              [ EMPEZAR ]
```

### 3. Sorteo

- Resumen: ronda actual, participantes activos.
- Botón grande **"Juego aleatorio"**.
- Resultado: nombre del juego, jugadores sorteados y apoyo.
- Acciones secundarias: "Cambiar juego", "Volver a sortear jugadores", "Intercambiar personas".
- Acción principal: **"Empezar"**.

### 4. Juego

```
ABECEDARIO                         ⏱ 3:00
Jugadores: Ana, Carlos · Espera: Laura

  [  LETRA ACTUAL:  C  ]       Tiempo: 3 s
  [ Siguiente letra ]  [ Error ]

▸ Reglas                       (se despliega)

         [ TERMINAR Y CALIFICAR ]
```

- Cabecera con el nombre del juego en una barra roja.
- Zona de ayuda interactiva en el centro, propia de cada juego.
- Reglas plegables debajo.
- Botón principal para terminar y calificar.

### 5. Calificar

```
¿Cuánto aplaudió el público?
 [1] [2] [3] [4] [5]

¿Qué puntaje da el host?
 [1] [2] [3] [4] [5]

Nota de la escena: 4,5          [ GUARDAR ]
                                [ Deshacer ]
```

### 6. Ranking

- Tabla ordenada por promedio con las columnas: posición, nombre, promedio, escenas.
- Las personas eliminadas aparecen aparte y atenuadas.
- Botón "Siguiente ronda".

### 7. Eliminación

- Aviso: "Bloque de eliminación".
- Muestra las dos personas que se enfrentan y el botón "Empezar Preguntas".
- Después, la pantalla de juego de Preguntas con los botones de eliminación.

### 8. Final

- Los dos finalistas, con el turno de cada uno.
- Temporizador del Monólogo y pantalla de calificación.
- Resultado con la persona ganadora.

### 9. Resultados

- Ganador, ranking completo e historial de escenas.
- Botones: "Copiar resumen", "Descargar sesión (JSON)" y "Nueva sesión".

### 10. Biblioteca

- Lista de los 15 juegos en tarjetas con el número de jugadores.
- Al abrir un juego: reglas y ayuda interactiva, sin sesión y sin puntajes. Se pueden escribir nombres a mano para practicar.

## Componentes

- **Barra de encabezado:** rojo con franja amarilla inferior, el nombre "IMPROBANDO" a la izquierda y "Todos los miércoles" a la derecha.
- **Título de juego:** barra roja con el nombre en Anton, y una etiqueta amarilla para los juegos especiales ("Eliminación de la noche" y "Final del match").
- **Tarjeta crema:** para instrucciones y avisos, con borde amarillo a la izquierda.
- **Botón principal:** fondo rojo, texto blanco, esquinas redondeadas.
- **Botón secundario:** fondo amarillo, texto oscuro.
- **Temporizador:** número grande con barra de progreso; cambia a rojo intenso al llegar a 1 segundo.
- **Selector de puntaje:** cinco botones grandes numerados del 1 al 5, con el seleccionado resaltado.
