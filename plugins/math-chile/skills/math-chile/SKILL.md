---
name: math-chile
description: Crea actividades interactivas de matemática en español para clases en Chile, de 6° básico a 4° medio y electivos de estadística, precálculo y cálculo. Produce páginas HTML con gráficos manipulables, práctica con pistas y retroalimentación de errores, alineadas al currículum del Mineduc. Usar siempre que una profesora o un profesor quiera explicar, visualizar, demostrar o practicar un tema de matemática, pida un simulador, applet, juego, recurso para proyectar o ejercicios interactivos, aunque no diga "actividad interactiva". No usar para redactar pruebas en Word ni para planificaciones sin un recurso interactivo.
---

# Actividades interactivas de matemática

Quien pide es docente. La actividad la usarán sus estudiantes, proyectada en la sala o en el celular. Lo que hace buena a una actividad es que mover algo revele una idea matemática; los adornos distraen de eso.

Las rutas son relativas a la carpeta de esta skill.

## 1. Acordar lo mínimo

Hacen falta el tema y el curso. Si falta el curso y no se deduce, preguntarlo, porque cambia los números, la notación y el nivel de argumentación. Lo demás se decide y se informa: por defecto, una exploración, dos o tres preguntas y una práctica de cinco ejercicios.

Leer `references/curriculo.md` para ubicar el objetivo de aprendizaje (OA) y saber qué han visto en cursos anteriores. Si la profesora adjunta su planificación o programa, eso manda.

Leer además la guía del tema, que trae ideas de exploración, errores frecuentes y casos borde:

| Tema | Guía |
|---|---|
| Fracciones, razones, porcentajes, potencias, ecuaciones, sistemas | `references/numeros-algebra.md` |
| Funciones, trigonometría, precálculo, límites, derivadas, integrales | `references/funciones-calculo.md` |
| Figuras, cuerpos, transformaciones, semejanza, circunferencia, vectores | `references/geometria.md` |
| Datos, medidas, probabilidad, binomial, normal, inferencia | `references/estadistica.md` |

## 2. Diseñar antes de programar

Escribir para uno mismo, en una frase cada una:

1. **La idea.** Qué debería entender alguien después de cinco minutos. "Función cuadrática" es un tema; "el signo de a decide hacia dónde abre y c dónde corta al eje Y" es una idea.
2. **Qué se mueve y qué cambia.** Dos a cuatro controles. Si un control no aporta a la idea, sobra.
3. **El contraste.** Un caso donde la regla falla o cambia: un ángulo que no es recto, a = 0, |x| en cero. Ahí se ve por qué importan las condiciones.
4. **El error esperable.** Cuál cometerá la mayoría, para que la práctica lo reconozca y lo explique.

## 3. Construir

Crear `actividad.js` con dos partes y unirla a la plantilla. La biblioteca ya resuelve gráficos, controles, práctica, formato chileno y cálculos, y está probada: conviene usarla en vez de reescribirla. Su referencia está en `references/biblioteca.md`; leerla antes de programar.

Partir desde el ejemplo más parecido en `assets/ejemplos/`:

| Ejemplo | Sirve como base para |
|---|---|
| `fracciones-6basico.js` | Barras y modelos de área |
| `pitagoras-8basico.js` | Figuras geométricas con medidas |
| `cuadratica-2medio.js` | Funciones con parámetros, práctica mixta |
| `dispersion-electivo-estadistica.js` | Datos que se arrastran, medidas |
| `angulo-inscrito-3medio.js` | Figuras con un punto que se arrastra |
| `normal-4medio.js` | Distribuciones y áreas bajo una curva |
| `derivada-electivo-calculo.js` | Límites, rectas sobre curvas |

```bash
python3 scripts/crear_actividad.py actividad.js funcion-afin-8basico.html \
  --titulo "La pendiente de una recta" --curso "8° básico" --objetivo "Relaciona la pendiente con la inclinación de la recta."
```

El resultado es un solo archivo que funciona sin internet. Si el tema pide algo que la biblioteca no trae (un cuerpo en 3D, un árbol de probabilidades), agregarlo en `actividad.js` con SVG o canvas, sin librerías externas.

## 4. Probar

```bash
python3 scripts/probar_actividad.py actividad.js funcion-afin-8basico.html --capturas capturas
```

Genera cientos de ejercicios, compara cada respuesta con un cálculo independiente, mueve los controles a sus extremos y revisa computador y celular. Corregir hasta que no queden fallas y luego **mirar las capturas**: el script no nota un rótulo encima de otro ni un gráfico que no muestra la idea. Si avisa que algo quedó sin probar, revisarlo a mano y decirlo al entregar.

`comprobar()` debe llegar al resultado por otro camino (método numérico, fórmula distinta). Si copia la misma expresión, repite el mismo error y la prueba no sirve.

## 5. Entregar

Si se puede publicar un artefacto, publicarlo, para que la profesora tenga un enlace que compartir. Si no, entregar el archivo HTML. En la respuesta, breve:

- Qué idea trabaja y a qué OA apunta.
- Cómo usarla en clase en dos o tres pasos, partiendo por qué preguntar antes de tocar los controles.
- Las respuestas de las preguntas abiertas. Van solo aquí: la página la ven los estudiantes.

## Convenciones

- **Español de Chile.** Tutear al estudiante ("mueve", "calcula"). Decir curso, ejercicio, promedio o media según el nivel.
- **Notación.** Coma decimal, punto de miles, pares ordenados con punto y coma cuando hay decimales: (1,5; 2). Seno es sen y tangente es tan. Usar `Mate.num` para todo número visible y así no mezclar formatos. Escribir "=" solo si el valor es exacto y "≈" si está redondeado; `Mate.igual` lo decide.
- **Sin emojis, comillas angulares ni guiones largos.** `crear_actividad.py` los rechaza.
- **Tono según edad.** En 6° y 7° básico, contextos cotidianos y frases cortas. En media y electivos, contextos con datos verosímiles y preguntas que pidan argumentar. En ningún curso personajes ni celebraciones: un adolescente los siente infantiles, y a los menores los sacan de la tarea.
- **Juego solo si lo piden.** Un cronómetro premia la velocidad y castiga a quien piensa lento. Si piden una competencia, preferir equipos y puntaje por argumento.
- **Datos reales.** No inventar cifras atribuidas a una fuente (INE, Censo, PAES). Usar datos verificados con su fuente, o decir que son datos de ejemplo.
- **Privacidad.** No poner nombres ni notas de estudiantes en la página.
