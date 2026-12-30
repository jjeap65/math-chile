# Funciones, precálculo y cálculo

## Funciones

**Función afín.** Mover pendiente y coeficiente de posición por separado, con un triángulo de avance y subida. Contraste: afín con n distinto de 0 no es proporcional. Error: leer la pendiente como x/y; confundir el corte con el eje Y y el corte con el eje X.

**Cuadrática.** Ver el ejemplo. Forma canónica a(x − h)² + k para trasladar. Error: signo de h.

**Transformaciones.** f(x) base tenue y a · f(b(x − h)) + k encima. Contraste: los cambios dentro del paréntesis actúan "al revés" (x − 3 mueve a la derecha; b = 2 comprime). Con b y h juntos, declarar que h se lee en la forma factorizada b(x − h).

**Composición.** Dos máquinas en serie, o seguir un punto por ambos gráficos con la recta y = x. Contraste: f(g(x)) y g(f(x)) suelen diferir. Borde: el recorrido de g debe caber en el dominio de f.

**Inversa.** Gráfico y su reflejo en y = x. Contraste: x² necesita dominio restringido. Error: f⁻¹(x) = 1/f(x).

**Exponencial y logaritmo.** Comparar lineal, cuadrática y exponencial en una ventana que se amplía. Decir si el parámetro es factor (1,05) o tasa (5%). Error: creer que duplicar la tasa reduce exactamente a la mitad el tiempo de duplicación.

**Trigonometría.** En 2° medio, triángulo rectángulo con ángulo variable: los lados cambian con el tamaño, la razón no. En 4° medio y precálculo, circunferencia unitaria junto al gráfico, con el mismo ángulo. Errores: calculadora en radianes; sen(2x) = 2 sen(x); tomar el cateto opuesto fijo sin mirar el ángulo. En JavaScript los ángulos van en radianes. Para rotular el eje, `marcasX: [[Math.PI/2, "π/2"], ...]`.

**Racionales.** Asíntota y hueco son distintos: (x² − 1)/(x − 1) tiene un hueco en x = 1. Marcar huecos con `punto(..., {hueco: true})`.

## Límites

- Acercarse por ambos lados con una tabla y el gráfico a la vez. El valor del límite no depende de f(a): mostrar un caso donde f(a) existe y es otro, y uno donde no existe.
- Los cuatro casos que conviene contrastar: coincide, hueco, salto, crece sin cota.
- Límite no acotado: escribir que la función tiende a infinito, y aclarar que el límite no existe como número real.
- Con x muy pequeño, el computador pierde precisión: (1 − cos x)/x² da 0 cerca de 1e−9 aunque el límite es 1/2. No bajar de 1e−4 en tablas numéricas.
- Sucesiones: puntos sueltos, sin unirlos.

## Derivadas

- Secante que se vuelve tangente: ver el ejemplo. Con h = 0 el cociente no se calcula; se muestra la posición límite.
- f y f′ en dos gráficos alineados con el mismo x. Leer f′ como pendiente, no como altura.
- Contrastes: |x| en 0; x³ en 0, donde f′ = 0 sin máximo ni mínimo; x⁴ en 0, donde f″ = 0 sin inflexión.
- Optimización: figura y gráfico de la función a la vez, con el dominio que permite el contexto. Revisar los extremos del intervalo.
- Errores: (f · g)′ = f′ · g′; olvidar la derivada interior en la cadena; confundir f(a) con f′(a).
- Generar los ejercicios desde puntos críticos enteros y comprobar con `Mate.derivada`.

## Integrales

- Rectángulos de Riemann con n variable y elección de izquierda, derecha o punto medio (`Mate.riemann`). Para una función creciente, izquierda queda por debajo y derecha por encima.
- Área con signo: bajo el eje resta. Mostrar aparte la integral y el área geométrica con un caso como sen(x) entre 0 y 2π.
- Función acumulada: mover el extremo derecho y graficar A(x) debajo; su pendiente es f(x).
- Errores: olvidar la constante en la primitiva; restar F(a) − F(b); integrar a través de una discontinuidad (1/x² entre −1 y 1).
- Comprobar con `Mate.integral`, que asume una función continua en el intervalo.
