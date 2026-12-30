# Biblioteca Mate

`assets/mate.js`. Todo cuelga de `Mate`. La parte de cálculo corre también en Node, por eso los generadores no deben tocar el DOM.

## Esqueleto de actividad.js

```js
Mate.generadores.pendiente = function (azar) {
  var m = azar.noCero(-4, 4), n = azar.entero(-5, 5), x = azar.entero(-3, 0), dx = azar.entero(1, 4);
  var y1 = m * x + n, y2 = m * (x + dx) + n, N = Mate.num;
  return {
    enunciado: "¿Qué pendiente tiene la recta que pasa por (" + N(x) + "; " + N(y1) + ") y (" + N(x + dx) + "; " + N(y2) + ")?",
    respuesta: m,
    comprobar: function () { return Mate.est.regresion([x, x + dx], [y1, y2]).m; },
    errores: [{ valor: -m, mensaje: "Restaste las coordenadas en distinto orden arriba y abajo." }],
    pistas: ["Compara cuánto sube con cuánto avanza.", "m = (y₂ − y₁)/(x₂ − x₁)."],
    solucion: ["Avance: " + dx + ". Subida: " + N(y2 - y1) + ".", "m = " + N(y2 - y1) + "/" + dx + " = " + N(m) + "."]
  };
};

Mate.montar = function (raiz) {
  var m = 1, n = 0, e = Mate.explorar(raiz, "Inclina la recta"), nota;
  var p = new Mate.Plano(e.lienzo, { x: [-6, 6], y: [-6, 6], iguales: true, titulo: "Recta en el plano", dibujar: function (g) {
    g.recta(m, n);
    g.punto(0, n, { mover: function (x, y) { n = Math.round(y); ver(); }, nombre: "Corte con el eje Y", vertical: true });
  } });
  function ver() { p.actualizar(); nota("Por cada unidad que avanzas, la altura cambia en " + Mate.num(m) + "."); }
  Mate.control(e.panel, { nombre: "Pendiente", min: -4, max: 4, paso: 0.5, valor: m, cambia: function (v) { m = v; ver(); } });
  nota = Mate.observa(e.panel); ver();
  Mate.preguntas(raiz, "Para pensar", ["¿Qué recta obtienes con pendiente 0?"]);
  Mate.practica(raiz, { titulo: "Practica", generador: "pendiente", meta: 5 });
};
```

`dibujar` se llama al crear el plano: las variables que usa deben estar definidas antes. Los elementos creados después (`nota`) se usan en `ver`, no en `dibujar`.

## Ejercicios

Respuesta numérica: `enunciado`, `respuesta`, `comprobar()`, `pistas`, `solucion`; opcionales `tolerancia` (por defecto 0,000001), `unidad`, `pide` (rótulo del cuadro), `errores: [{valor, mensaje}]`, `cierre` (texto tras acertar).

Alternativas: `alternativas: [{texto, correcta: true}, {texto, mensaje}]` en vez de `respuesta`. Exactamente una correcta. Se mezclan solas; no referirse a ellas por letra.

El estudiante puede escribir 3,5 · 3.5 · 3/4 · 1 1/2 · −2 · 50%. `Mate.leer` interpreta 1.250 como mil doscientos cincuenta, y 50% como 50.

`Mate.practica(raiz, {titulo, generador | generadores: [...], meta})` alterna los generadores y cuenta los logrados sin ver la solución.

## Números y texto

`num(x, decimales = 2)` formato chileno sin ceros sobrantes · `igual(x, d)` devuelve "= 5" o "≈ 3,61" · `redondear(x, d)` · `leer(texto)` · `frac(n, d)` HTML · `simplificar(n, d)` · `mcd` · `mcm` · `poli([1, -3, 2])` HTML de x² − 3x + 2, coeficientes con hasta 3 decimales.

`frac` y `poli` devuelven HTML: sirven en enunciados, lecturas y `observa`, no en los textos del plano, que son texto simple.

## Azar

El generador recibe `azar`: `entero(a, b)`, `noCero(a, b)`, `elige(lista)`, `mezcla(lista)`, `real()` en [0, 1), `normal(media, desviacion)`. No usar `Math.random` en generadores: la prueba perdería reproducibilidad.

## Cálculo

`raices(a, b, c)` reales ordenadas (lista vacía si no hay; resuelve la lineal si a = 0) · `derivada(f, x)` · `integral(f, a, b)` · `riemann(f, a, b, n, "izquierda" | "derecha" | "medio")`.

`Mate.est`: `media`, `mediana`, `moda` (lista), `cuartiles(d, metodo)`, `varianza(d, muestral)`, `desviacion(d, muestral)`, `regresion(x, y)` → {m, n, r}, `comb(n, k)`, `binomial(n, p, k)`, `binomialAcum`, `densidad(x, mu, de)`, `normalAcum(x, mu, de)`, `normalInversa(p, mu, de)`.

## Interfaz

`explorar(raiz, titulo)` → {lienzo, panel} · `control(panel, {nombre, min, max, paso, valor, decimales, unidad, cambia})` · `lectura(panel, nombre)` devuelve una función que recibe el valor · `observa(panel)` igual, para una frase que cambia · `boton(padre, texto, accion, principal)` · `preguntas(raiz, titulo, lista)` · `seccion(raiz, titulo)` · `el(padre, etiqueta, clase, html)` · `color`: azul, naranja, verde, morado, gris, tinta.

## Plano

`new Mate.Plano(contenedor, opciones)`: `x`, `y` rangos; `iguales` (misma escala en ambos ejes) o `proporcion` (alto/ancho); `ejes: false`; `cuadricula: false`; `soloX: true` para una recta numérica; `pasoX`, `pasoY`; `marcasX: [[valor, "rótulo"]]`; `etiquetaX`, `etiquetaY`; `titulo` para lectores de pantalla; `dibujar(plano)`. Llamar `actualizar()` después de cada cambio.

Dentro de `dibujar`: `funcion(f, {color, grosor, puntos, desde, hasta})`, `recta(m, n, estilo)`, `segmento(x1, y1, x2, y2, estilo)`, `area(f, a, b, {color, opacidad})`, `rectangulo(x1, y1, x2, y2, estilo)`, `poligono([[x, y], ...], {color, relleno, opacidad, grosor})`, `circulo(x, y, r, estilo)`, `anguloRecto(x, y, ux, uy, vx, vy, tamaño)` con vectores unitarios, `texto(x, y, "texto", {dx, dy, ancla, color})` con dx y dy en píxeles, `punto(x, y, {texto, color, hueco, mover, id, nombre, vertical})`.

`mover(x, y)` recibe la posición ya limitada a la ventana; redondear ahí si corresponde y llamar a `ver()`. Funciona con mouse, dedo y flechas del teclado. Dar `id` si la cantidad de puntos cambia.

`funcion` corta el trazo cuando el valor no existe o salta más que la altura de la ventana. Para un salto menor, dibujar cada tramo por separado con `desde` y `hasta`.
