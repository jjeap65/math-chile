// Electivo Probabilidades y Estadísticas, OA 2: media, dispersión y datos atípicos.
Mate.generadores.variacion = function (azar) {
  var m1 = azar.entero(20, 60), m2 = azar.entero(80, 200), s1, s2, c1, c2;
  do { s1 = azar.entero(3, 15); s2 = azar.entero(8, 40); c1 = s1 / m1; c2 = s2 / m2; } while (Math.abs(c1 - c2) < 0.03 || s1 >= s2);
  var N = Mate.num, uno = c1 > c2;
  return { enunciado: "El grupo A tiene media " + m1 + " y desviación estándar " + s1 + ". El grupo B tiene media " + m2 + " y desviación estándar " + s2 + ". ¿Cuál es más disperso en relación con su media?",
    alternativas: [{ texto: "El grupo A", correcta: uno, mensaje: "Compara el cociente entre la desviación y la media de cada grupo." }, { texto: "El grupo B", correcta: !uno, mensaje: "Tiene la mayor desviación estándar, pero su media también es mayor. Compara en términos relativos." }, { texto: "Falta información para decidir", mensaje: "Con la media y la desviación estándar de cada grupo ya se puede comparar." }],
    pistas: ["Desviaciones en escalas distintas no se comparan directamente.", "Coeficiente de variación = desviación estándar / media."],
    solucion: ["CV de A = " + s1 + "/" + m1 + " " + Mate.igual(100 * c1, 1) + "%.", "CV de B = " + s2 + "/" + m2 + " " + Mate.igual(100 * c2, 1) + "%.", "Es más disperso el grupo " + (uno ? "A" : "B") + "."] };
};
Mate.generadores.desviacion = function (azar) {
  var d, E = Mate.est, N = Mate.num; do { var m = azar.entero(4, 12); d = [0, 0, 0, 0].map(function () { return m + azar.entero(-4, 4); }); d.push(5 * m - d.reduce(function (a, b) { return a + b; }, 0)); } while (d[4] < 0 || E.varianza(d, true) === 0);
  var v = E.varianza(d, true), s = Math.sqrt(v), m = E.media(d);
  return { enunciado: "Calcula la desviación estándar <strong>muestral</strong> de " + d.join("; ") + ". Redondea a la centésima.", respuesta: Mate.redondear(s, 2), tolerancia: 0.0051,
    comprobar: function () { var a = 0, b = 0; d.forEach(function (x) { a += x; b += x * x; }); return Math.sqrt((b - a * a / 5) / 4); },
    errores: [{ valor: Mate.redondear(E.desviacion(d), 2), mensaje: "Dividiste por n. Para una muestra se divide por n \u2212 1." }, { valor: Mate.redondear(v, 2), mensaje: "Esa es la varianza. Falta extraer la raíz cuadrada." }].filter(function (x) { return Math.abs(x.valor - s) > 0.011; }),
    pistas: ["Primero calcula la media.", "Suma los cuadrados de las distancias a la media.", "Como es una muestra, divide por n \u2212 1 = 4 y luego extrae la raíz."],
    solucion: ["Media: " + N(m) + ".", "Suma de cuadrados de las distancias: " + N(v * 4) + ".", "Varianza muestral: " + N(v * 4) + "/4 = " + N(v) + ".", "Desviación estándar: √" + N(v) + " " + Mate.igual(s, 2) + "."] };
};

Mate.montar = function (raiz) {
  var base = [18, 27, 35, 41, 41, 49, 58, 71], d = base.slice(), C = Mate.color, E = Mate.est, N = Mate.num, L = {}, obs;
  var e = Mate.explorar(raiz, "Arrastra los datos: minutos de viaje al colegio");
  var p = new Mate.Plano(e.lienzo, { x: [0, 125], y: [-1.1, 10], proporcion: 0.66, soloX: true, cuadricula: false, etiquetaX: "minutos", titulo: "Puntos con los tiempos de viaje", dibujar: function (g) {
    var alto = {}, m = E.media(d), q = E.cuartiles(d), o = E.orden(d);
    g.segmento(m, 0, m, 6.6, { color: C.naranja, grosor: 2.5 }); g.texto(m, 6.8, "media", { color: C.naranja });
    d.forEach(function (x, i) { alto[x] = (alto[x] || 0) + 1; g.punto(x, 0.45 + (alto[x] - 1) * 0.95, { color: C.azul, id: "d" + i, nombre: "Dato " + (i + 1), mover: function (nx) { d[i] = Math.round(Math.max(0, Math.min(120, nx))); ver(); } }); });
    g.segmento(o[0], 8.7, q[0], 8.7, { color: C.tinta, grosor: 2 }); g.segmento(q[2], 8.7, o[o.length - 1], 8.7, { color: C.tinta, grosor: 2 });
    [o[0], o[o.length - 1]].forEach(function (x) { g.segmento(x, 8.35, x, 9.05, { color: C.tinta, grosor: 2 }); });
    g.rectangulo(q[0], 8, q[2], 9.4, { color: C.tinta, relleno: C.verde, opacidad: 0.25, grosor: 2 }); g.segmento(q[1], 8, q[1], 9.4, { color: C.verde, grosor: 4 });
  } });
  ["Media", "Mediana", "Desviación estándar muestral", "Rango intercuartil", "Coeficiente de variación"].forEach(function (n) { L[n] = Mate.lectura(e.panel, n); });
  obs = Mate.observa(e.panel);
  function ver() {
    p.actualizar(); var m = E.media(d), q = E.cuartiles(d), s = E.desviacion(d, true), dif = m - q[1];
    L.Media(N(m, 1)); L.Mediana(N(q[1], 1)); L["Desviación estándar muestral"](N(s, 1)); L["Rango intercuartil"](N(q[2] - q[0], 1)); L["Coeficiente de variación"](m ? N(100 * s / m, 1) + "%" : "no definido");
    obs(Math.abs(dif) < 2 ? "La media y la mediana están cerca." : dif > 0 ? "La media supera a la mediana: los valores altos la arrastran." : "La media está bajo la mediana: los valores bajos la arrastran.");
  }
  var bot = Mate.el(e.panel, "div", "botones");
  Mate.boton(bot, "Llevar un dato a 120", function () { d[d.indexOf(Math.max.apply(null, d))] = 120; ver(); }, true); Mate.boton(bot, "Volver al inicio", function () { d = base.slice(); ver(); });
  Mate.el(e.panel, "p", "curso", "Cuartiles calculados como la mediana de cada mitad de los datos. Los bigotes llegan al mínimo y al máximo."); ver();
  Mate.preguntas(raiz, "Para discutir", ["Lleva un dato a 120. ¿Qué medidas cambian mucho y cuáles casi no cambian?", "Construye un conjunto con la misma media y menor desviación estándar.", "Si tuvieras que informar el tiempo típico de viaje, ¿usarías la media o la mediana? Argumenta."]);
  Mate.practica(raiz, { titulo: "Practica", generadores: ["desviacion", "variacion"], meta: 4 });
};
