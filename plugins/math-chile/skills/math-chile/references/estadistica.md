# Estadística y probabilidad

## Decisiones que hay que declarar en la página

- **Cuartiles.** Hay varias convenciones y dan valores distintos. `Mate.est.cuartiles(datos)` usa la mediana de cada mitad, sin contar la mediana si n es impar. `Mate.est.cuartiles(datos, "lineal")` coincide con CUARTIL.INC de Excel y Google Sheets. Preguntar o revisar cuál usa el texto del curso si la respuesta se va a evaluar.
- **Desviación estándar.** Poblacional divide por n; muestral por n − 1. En el electivo se trabaja la muestral. `Mate.est.desviacion(datos, true)` es la muestral.
- **Diagrama de cajón.** Decir si los bigotes llegan al mínimo y máximo o a 1,5 veces el rango intercuartil.

## Descriptiva

**Tendencia central.** Puntos arrastrables: ver el ejemplo. La media es el punto de equilibrio; la mediana parte los datos en dos. Contraste: un dato atípico. Errores: mediana sin ordenar; promedio de promedios con grupos de distinto tamaño; moda como frecuencia y no como valor.

**Histogramas.** Cambiar el ancho del intervalo con los mismos datos: la forma puede cambiar mucho. Definir intervalos cerrados por la izquierda, [a, b[. Barras juntas, a diferencia del gráfico de barras. Si los anchos son desiguales, la altura es densidad.

**Gráficos que engañan.** Un control que corta el eje Y: la misma diferencia parece enorme. Otros casos: áreas que crecen al cuadrado, períodos elegidos, porcentajes sin total.

**Cajón.** Cada sección contiene cerca del 25% de los datos; una sección larga tiene datos más dispersos, no más datos. Ese es el error más común.

**Correlación.** Nube con puntos arrastrables, recta y r (`Mate.est.regresion`). Contrastes: un punto extremo cambia r por completo; una parábola perfecta puede tener r = 0. r mide relación lineal, y correlación no implica causa. No extrapolar lejos de los datos. Con todos los x iguales, r no existe.

## Probabilidad

**Frecuencia y probabilidad.** Simular lanzamientos y graficar la frecuencia relativa. Se acerca al valor teórico en proporción, aunque la diferencia en cantidad puede crecer. Error: creer que después de cinco caras "toca" sello.

**Reglas.** Suma con unión e intersección en un diagrama de Venn; producto con árbol. Error: sumar probabilidades de eventos que se superponen; confundir independientes con excluyentes.

**Condicional.** Cuadrícula de 100 o 1.000 casos en vez de fórmulas. Contraste: P(A|B) y P(B|A) pueden ser muy distintas. Comparar con frecuencias naturales. No usar diagnósticos médicos como si fueran cifras reales; decir que son datos de ejemplo.

**Combinatoria.** Preguntar primero si importa el orden y si se repite. Comprobar enumerando los casos cuando son pocos.

**Binomial.** Barras con n y p variables. Condiciones: n fijo, dos resultados, p constante, independencia. Contraste: extraer sin reposición de un grupo pequeño no es binomial. Error: confundir "a lo menos 3" con "más de 3". `Mate.est.binomialAcum(n, p, k)` es P(X ≤ k).

**Normal.** Curva con área sombreada entre dos valores que se arrastran. Mover la media traslada; la desviación aplana. La altura es densidad, no probabilidad: P(X = a) = 0. Regla aproximada 68, 95 y 99,7%. Declarar si se usa z = 1,96 o 2. Al aproximar una binomial, usar corrección por continuidad y revisar que np y n(1 − p) sean al menos 5 (algunos textos piden 10).

## Inferencia

**Distribución de la media muestral.** Tomar muchas muestras y ver cómo se angosta el histograma con σ/√n. Para la mitad del error se necesita cuatro veces la muestra.

**Intervalos de confianza.** Dibujar 100 intervalos y colorear los que no contienen μ. Interpretación correcta: el 95% de los intervalos construidos así contiene la media poblacional. Error: decir que hay 95% de probabilidad de que μ esté en este intervalo ya calculado. Usar z si σ es conocida; si no, corresponde t con n − 1 grados de libertad, aunque algunos textos aproximan con z para n grande. La biblioteca trae la normal; la t hay que agregarla y comprobarla contra una tabla.

**Pruebas de hipótesis.** Mover el estadístico y ver la zona de rechazo. No rechazar H₀ no demuestra que sea verdadera. Fijar el nivel de significación y si es de una o dos colas antes de mostrar los datos.

## Generadores

Elegir la media entera y ajustar el último dato para que las cuentas sean amables. Evitar varianza 0 al dividir. Pedir siempre la cantidad de decimales y poner una tolerancia de media unidad del último decimal más un pequeño margen (0,0051 para centésimas).
