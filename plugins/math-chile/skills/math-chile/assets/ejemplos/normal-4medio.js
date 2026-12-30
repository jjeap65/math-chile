// 4° medio, OA 2: modelo normal.
Mate.generadores.normal = function (azar) {
  var mu = azar.entero(10, 18) * 10, de = azar.elige([5, 10, 15, 20]), z = azar.elige([0.5, 1, 1.5, 2]), x = mu + z * de, N = Mate.num, E = Mate.est, r = Mate.redondear(100 * (1 - E.normalAcum(z)), 1);
  return { enunciado: "Una variable sigue una distribución normal con media " + mu + " y desviación estándar " + de + ". ¿Qué porcentaje de los valores supera " + N(x) + "? Usa una tabla o una calculadora y redondea a la décima.", unidad: "%", respuesta: r, tolerancia: 0.11,
    comprobar: function () { return 100 * Mate.integral(function (t) { return E.densidad(t, mu, de); }, x, mu + 9 * de, 2000); },
    errores: [{ valor: Mate.redondear(100 - r, 1), mensaje: "Ese es el porcentaje que queda por debajo. Fíjate qué lado de la curva pide el enunciado." }],
    pistas: ["Dibuja la curva y sombrea lo que se pide.", "z = (x \u2212 media)/desviación."], solucion: ["z = (" + N(x) + " \u2212 " + mu + ")/" + de + " = " + N(z) + ".", "P(Z ≤ " + N(z) + ") ≈ " + N(E.normalAcum(z), 4) + ".", "Por encima queda 1 \u2212 " + N(E.normalAcum(z), 4) + " ≈ " + N(r, 1) + "%."] };
};
Mate.montar = function (raiz) {
  var mu = 165, de = 8, a = 157, b = 173, E = Mate.est, N = Mate.num, C = Mate.color, e = Mate.explorar(raiz, "Arrastra los límites del intervalo"), pr, za, nota;
  var p = new Mate.Plano(e.lienzo, { x: [130, 200], y: [-0.008, 0.1], soloX: true, cuadricula: false, etiquetaX: "cm", titulo: "Curva normal", dibujar: function (g) {
    var f = function (x) { return E.densidad(x, mu, de); };
    g.area(f, a, b, { color: C.naranja, opacidad: 0.35 }); g.funcion(f);
    g.segmento(mu, 0, mu, f(mu), { color: C.gris, puntos: true, grosor: 2 }); g.texto(mu, f(mu), "media", { dy: -10, color: C.gris });
    g.punto(a, 0, { id: "a", nombre: "Límite inferior", mover: function (x) { a = Math.min(Math.round(x), b); ver(); } });
    g.punto(b, 0, { id: "b", nombre: "Límite superior", mover: function (x) { b = Math.max(Math.round(x), a); ver(); } });
  } });
  function ver() { p.actualizar(); var q = E.normalAcum(b, mu, de) - E.normalAcum(a, mu, de); pr(N(100 * q, 1) + "%"); za(N((a - mu) / de) + " y " + N((b - mu) / de)); nota(a === b ? "Un valor exacto no tiene área: su probabilidad es 0. Por eso siempre se pregunta por intervalos." : "Entre " + a + " y " + b + " cm está cerca del " + N(100 * q, 1) + "% de los valores del modelo."); }
  Mate.control(e.panel, { nombre: "Media", min: 155, max: 175, valor: mu, decimales: 0, unidad: " cm", cambia: function (v) { mu = v; ver(); } });
  Mate.control(e.panel, { nombre: "Desviación estándar", min: 5, max: 14, valor: de, decimales: 0, unidad: " cm", cambia: function (v) { de = v; ver(); } });
  pr = Mate.lectura(e.panel, "Área sombreada"); za = Mate.lectura(e.panel, "Valores z"); nota = Mate.observa(e.panel); ver();
  Mate.practica(raiz, { titulo: "Practica", generador: "normal", meta: 4 });
};
