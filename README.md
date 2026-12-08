# Improbando: sitio de práctica de juegos de impro

Sitio web sencillo para dirigir sesiones de práctica de impro. Un host carga la lista de participantes, el sitio sortea un juego que se pueda jugar con esa cantidad de personas, guía la escena con ayudas específicas de cada juego y lleva los puntajes de la sesión.

Nace del curso Bases de la impro 2 y de la presentación del sábado 12 de diciembre de 2026, donde el público y el host califican cada impro, se eliminan personas con el juego Preguntas y la noche cierra con un Monólogo.

## Qué incluye la primera versión

1. **Sesión:** lista de participantes (agregar, quitar, renombrar).
2. **Sorteo de juego:** juego aleatorio según el número de participantes disponibles.
3. **Pantalla de juego:** reglas del juego y ayuda interactiva propia de cada juego (por ejemplo, las letras del Abecedario o el temporizador de Preguntas).
4. **Votación y puntajes:** puntaje del público y del host, promedio por escena y ranking de la sesión.
5. **Eliminación y final:** bloques de eliminación con Preguntas y final con Monólogo.
6. **Biblioteca:** todos los juegos con sus reglas y ayudas, para practicar sin sesión y sin puntajes.

## Fuera de la primera versión

- Generador de motores (temas, lugares y situaciones al azar).
- Campana y temporizador generales del host.
- Cuentas de usuario, base de datos o servidor. Todo se guarda en el navegador.

## Tecnología

- HTML, CSS y JavaScript, sin frameworks ni herramientas de compilación.
- Scripts clásicos (no módulos ES), para que el sitio funcione abriendo `index.html` con doble clic.
- Estado guardado en `localStorage`.
- Publicación gratuita posible en GitHub Pages o Netlify.

## Estructura sugerida

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── games.js        datos de los juegos (a partir de docs/JUEGOS.md)
│   ├── state.js        estado de la sesión y localStorage
│   ├── session.js      sorteo de juego, rondas, eliminación y final
│   ├── scoring.js      cálculo de puntajes
│   ├── ui.js           utilidades de interfaz, temporizadores y confirmaciones
│   ├── helpers/        una ayuda interactiva por juego
│   └── app.js          navegación y arranque
├── assets/             logo y recursos opcionales
├── tests/              pruebas de scoring.js y session.js con Node
└── docs/
    ├── JUEGOS.md       reglas y datos de cada juego
    ├── PUNTAJES.md     sistema de votación y ranking
    ├── FLUJO-SESION.md recorrido de una noche, de principio a fin
    └── DISENO.md       identidad visual y pantallas
```

## Documentos

| Documento | Para qué sirve |
|---|---|
| `PROMPT.md` | Instrucciones para la IA que construya el sitio |
| `docs/JUEGOS.md` | Fuente de verdad de las reglas de cada juego |
| `docs/PUNTAJES.md` | Cómo se calculan las notas y el ranking |
| `docs/FLUJO-SESION.md` | Pasos de una sesión y decisiones pendientes |
| `docs/DISENO.md` | Colores, tipografías, pantallas y componentes |

## Cómo probarlo

1. Abrir `index.html` en el navegador.
2. Si algo no funciona por restricciones del navegador, servir la carpeta con `npx serve` o `python3 -m http.server`.
3. Pruebas: `node tests/scoring.test.js` y `node tests/session.test.js`.

Publicado en GitHub Pages: https://jenivial.github.io/impro/
