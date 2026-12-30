# math-chile

Skill para Claude que crea actividades interactivas de matemática en español, pensadas para clases en Chile: de 6° básico a 4° medio y los electivos de estadística y de límites, derivadas e integrales.

![Actividad sobre la función cuadrática, con controles para los coeficientes y práctica con pistas](docs/captura.png)

Pides algo como:

> Necesito una actividad para que mi 8° básico entienda la pendiente de una recta.

Y obtienes una página que funciona sin internet, en computador y celular, con:

- un gráfico que se manipula para descubrir la idea,
- ejercicios que se generan solos, con pistas y solución paso a paso,
- mensajes que explican los errores más comunes,
- coma decimal, notación y contenidos según el currículum chileno.

## Instalar

### En Claude (web o aplicación de escritorio)

1. Entra a [claude.ai/customize](https://claude.ai/customize) y abre la pestaña **Plugins**.
2. Haz clic en **Add** y luego en **Add marketplace**.
3. Elige **Add from a repository** y escribe `jjeap65/math-chile`.
4. Instala el plugin **math-chile**.

La ejecución de código debe estar activada en tu cuenta.

### En Claude Code

```
/plugin marketplace add jjeap65/math-chile
/plugin install math-chile@math-chile
```

## Ejemplos

En la carpeta [`docs`](docs) hay siete actividades listas. Descarga cualquiera y ábrela en el navegador.

| Curso | Actividad |
|---|---|
| 6° básico | [Sumar partes de distinto tamaño](docs/fracciones-6basico.html) |
| 8° básico | [El teorema de Pitágoras con áreas](docs/pitagoras-8basico.html) |
| 2° medio | [La función cuadrática y sus coeficientes](docs/cuadratica-2medio.html) |
| 3° medio | [Ángulo inscrito y ángulo del centro](docs/angulo-inscrito-3medio.html) |
| 4° medio | [Áreas bajo la curva normal](docs/normal-4medio.html) |
| Electivo de estadística | [Media, dispersión y datos atípicos](docs/dispersion-electivo-estadistica.html) |
| Electivo de cálculo | [De la secante a la tangente](docs/derivada-electivo-calculo.html) |

## Cómo se revisan las respuestas

Cada actividad pasa por un script que genera cientos de ejercicios y compara cada respuesta con un segundo cálculo independiente. También mueve los controles a sus extremos y busca errores en tamaño computador y celular. Aun así, revisa la actividad antes de usarla en clases.

## Qué tener en cuenta

- Es un proyecto independiente, sin relación con el Ministerio de Educación.
- Los objetivos de aprendizaje están resumidos. Para citarlos en una planificación, copia el texto oficial de [curriculumnacional.cl](https://www.curriculumnacional.cl).
- Hay más de una forma de calcular cuartiles. La skill indica cuál usa: confirma que sea la del texto del curso.
- No ingreses nombres ni notas de estudiantes.

## Colaborar

Si encuentras un error o quieres proponer un tema, abre un [issue](https://github.com/jjeap65/math-chile/issues) indicando el curso, el tema y lo que esperabas.

## Créditos y licencia

Licencia MIT. Nació como una versión corregida y reescrita de [math-teacher](https://github.com/jamesrochabrun/skills/tree/main/skills/math-teacher), de James Rochabrun.
