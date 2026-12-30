// 2° medio, OA 3: función cuadrática.
Mate.generadores.vertice = function (azar) {
  var a = azar.elige([-2, -1, 1, 2]), h = azar.noCero(-4, 4), k = azar.entero(-6, 6), b = -2 * a * h, c = a * h * h + k;
  return { enunciado: "Sea f(x) = " + Mate.poli([a, b, c]) + ". ¿Cuál es la coordenada x del vértice?", pide: "x =", respuesta: h,
    comprobar: function () { // la derivada numerica se anula en el vertice
      var f = function (x) { return a * x * x + b * x + c; }, lo = -20, hi = 20; for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if ((f(m + 1e-3) - f(m - 1e-3)) * a < 0) lo = m; else hi = m; } return Mate.redondear((lo + hi) / 2, 4); },
    errores: [{ valor: -h, mensaje: "Revisa el signo: la fórmula es x = \u2212b/(2a) y aquí b = " + Mate.num(b) + "." }].concat([{ valor: -b / a, mensaje: "Dividiste por a. El eje de simetría está en \u2212b/(2a), a medio camino entre los puntos de igual altura." }]),
    pistas: ["El vértice está sobre el eje de simetría.", "El eje de simetría es x = \u2212b/(2a)."],
    solucion: ["a = " + Mate.num(a) + " y b = " + Mate.num(b) + ".", "x = \u2212b/(2a) = " + Mate.num(-b) + "/" + (a < 0 ? "(" + Mate.num(2 * a) + ")" : Mate.num(2 * a)) + " = " + Mate.num(h) + "."] };
};
Mate.generadores.discriminante = function (azar) {
  var a = azar.elige([-2, -1, 1, 2]), b = azar.entero(-6, 6), c = azar.entero(-5, 9), D = b * b - 4 * a * c;
  if (azar.real() < 0.33) { var h = azar.noCero(-3, 3); b = -2 * a * h; c = a * h * h; D = 0; }
  var n = D > 0 ? 2 : D === 0 ? 1 : 0;
  return { enunciado: "¿En cuántos puntos corta al eje X la parábola f(x) = " + Mate.poli([a, b, c]) + "?",
    alternativas: [{ texto: "En ninguno", correcta: n === 0, mensaje: "El discriminante no es negativo, así que sí hay contacto con el eje X." },
      { texto: "En uno", correcta: n === 1, mensaje: "Eso ocurre solo si el discriminante es 0." }, { texto: "En dos", correcta: n === 2, mensaje: "Eso ocurre solo si el discriminante es positivo." }],
    pistas: ["Buscas las soluciones de f(x) = 0.", "Calcula el discriminante b² \u2212 4ac y fíjate en su signo."],
    solucion: ["b² \u2212 4ac = " + Mate.num(D) + ".", n === 2 ? "Es positivo: dos cortes." : n === 1 ? "Es cero: un solo punto, el vértice." : "Es negativo: no corta al eje X."] };
};

Mate.montar = function (raiz) {
  var a = 1, b = -2, c = -3, C = Mate.color, N = Mate.num, e = Mate.explorar(raiz, "Mueve los coeficientes");
  var p = new Mate.Plano(e.lienzo, { x: [-8, 8], y: [-10, 10], proporcion: 0.8, etiquetaX: "x", etiquetaY: "f(x)", titulo: "Gráfico de la función", dibujar: function (g) {
    var f = function (x) { return a * x * x + b * x + c; };
    if (a) { var h = -b / (2 * a); g.segmento(h, -10, h, 10, { color: C.gris, puntos: true, grosor: 2 }); }
    g.funcion(f);
    Mate.raices(a, b, c).forEach(function (r) { if (Math.abs(r) <= 8) g.punto(r, 0, { color: C.verde }); });
    if (Math.abs(c) <= 10) g.punto(0, c, { color: C.morado });
    if (a && Math.abs(h) <= 8 && Math.abs(f(h)) <= 10) g.punto(h, f(h), { texto: "V", dy: a > 0 ? 24 : -13 });
  } });
  var fx, ve, d, ce, obs;
  function ver() {
    p.actualizar(); var D = b * b - 4 * a * c, r = Mate.raices(a, b, c); fx(Mate.poli([a, b, c]));
    if (!a) { ve("no tiene"); d("no aplica"); ce(r.length ? N(r[0]) : "ninguno"); return obs("Con a = 0 desaparece el término cuadrático: el gráfico es una recta, no una parábola."); }
    var h = -b / (2 * a); ve("(" + N(h) + "; " + N(a * h * h + b * h + c) + ")"); d(N(D)); ce(r.length ? r.map(function (x) { return N(x); }).join(" y ") : "no tiene");
    obs((a > 0 ? "Se abre hacia arriba: el vértice es un mínimo. " : "Se abre hacia abajo: el vértice es un máximo. ") + (r.length === 2 ? "Los dos ceros están a igual distancia del eje de simetría." : r.length ? "El vértice toca el eje X." : "No corta al eje X."));
  }
  Mate.control(e.panel, { nombre: "a", min: -3, max: 3, paso: 0.5, valor: a, decimales: 1, cambia: function (v) { a = v; ver(); } });
  Mate.control(e.panel, { nombre: "b", min: -8, max: 8, paso: 1, valor: b, decimales: 0, cambia: function (v) { b = v; ver(); } });
  Mate.control(e.panel, { nombre: "c", min: -9, max: 9, paso: 1, valor: c, decimales: 0, cambia: function (v) { c = v; ver(); } });
  fx = Mate.lectura(e.panel, "f(x)"); ve = Mate.lectura(e.panel, "Vértice"); d = Mate.lectura(e.panel, "Discriminante"); ce = Mate.lectura(e.panel, "Ceros"); obs = Mate.observa(e.panel); ver();
  Mate.preguntas(raiz, "Para investigar", ["Deja a = 1 y c = 0 fijos y cambia solo b. ¿Qué camino recorre el vértice?", "Encuentra tres parábolas distintas con ceros en \u22121 y 3. ¿Qué tienen en común sus coeficientes?", "¿Qué valores de c hacen que x² \u2212 4x + c no corte al eje X?"]);
  Mate.practica(raiz, { titulo: "Practica", generadores: ["vertice", "discriminante"], meta: 6 });
};
