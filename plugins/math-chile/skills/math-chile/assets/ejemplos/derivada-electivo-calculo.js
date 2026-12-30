// Electivo Límites, Derivadas e Integrales, OA 3: de la secante a la tangente.
Mate.generadores.pendiente = function (azar) {
  var a = azar.noCero(-3, 3), b = azar.noCero(-5, 5), c = azar.entero(-6, 6), x = azar.noCero(-3, 3), N = Mate.num, r = 2 * a * x + b;
  function par(v) { return v < 0 ? "(" + N(v) + ")" : N(v); }
  return { enunciado: "Sea f(x) = " + Mate.poli([a, b, c]) + ". ¿Cuál es la pendiente de la recta tangente en x = " + N(x) + "?", respuesta: r,
    comprobar: function () { return Mate.derivada(function (t) { return a * t * t + b * t + c; }, x); },
    errores: [{ valor: a * x * x + b * x + c, mensaje: "Calculaste f(" + N(x) + "), la altura del punto. La pendiente la da la derivada." }, { valor: 2 * a * x, mensaje: "Falta derivar el término lineal." }, { valor: a * x + b, mensaje: "Revisa la derivada del término cuadrático: el exponente baja multiplicando." }].filter(function (q, i, l) { return q.valor !== r && l.findIndex(function (z) { return z.valor === q.valor; }) === i; }),
    pistas: ["La pendiente de la tangente en un punto es la derivada evaluada ahí.", "f\u2032(x) = " + Mate.poli([2 * a, b]) + "."],
    solucion: ["f\u2032(x) = " + Mate.poli([2 * a, b]) + ".", "f\u2032(" + N(x) + ") = " + N(2 * a) + " · " + par(x) + (b < 0 ? " \u2212 " : " + ") + N(Math.abs(b)) + " = " + N(r) + "."] };
};

Mate.montar = function (raiz) {
  var fs = [{ t: "x²/4", f: function (x) { return x * x / 4; } }, { t: "x³/8 \u2212 x", f: function (x) { return x * x * x / 8 - x; } }, { t: "|x|", f: Math.abs, quiebre: 0 }];
  var k = 0, x0 = 2, h = 2, C = Mate.color, N = Mate.num, e = Mate.explorar(raiz, "Acerca Q a P"), ps, ob, ctl = {};
  var p = new Mate.Plano(e.lienzo, { x: [-5, 5], y: [-3, 5], iguales: true, etiquetaX: "x", etiquetaY: "f(x)", titulo: "Curva con recta secante", dibujar: function (g) {
    var f = fs[k].f, y0 = f(x0), m = h ? (f(x0 + h) - y0) / h : null;
    g.funcion(f, { color: C.azul });
    if (m !== null) { g.recta(m, y0 - m * x0, { color: C.naranja, grosor: 2.5 }); g.punto(x0 + h, f(x0 + h), { texto: "Q" }); }
    else if (x0 !== fs[k].quiebre) { m = Mate.derivada(f, x0); g.recta(m, y0 - m * x0, { color: C.verde, grosor: 3 }); }
    g.punto(x0, y0, { color: C.tinta, texto: "P", dy: 26 });
  } });
  function ver() {
    p.actualizar(); var f = fs[k].f;
    if (h) { ps(N((f(x0 + h) - f(x0)) / h, 4)); return ob("La recta naranja pasa por P y Q. Su pendiente es [f(x + h) \u2212 f(x)] / h. Prueba con h positivo y negativo."); }
    if (x0 === fs[k].quiebre) { ps("no existe"); return ob("Con h > 0 la pendiente es 1 y con h < 0 es \u22121. Los límites laterales difieren, así que no hay derivada en x = 0."); }
    ps(N(Mate.derivada(f, x0), 4)); ob("Con h = 0 el cociente queda 0/0 y no se puede calcular. La recta verde es la posición límite de las secantes: la tangente en P.");
  }
  var bot = Mate.el(e.panel, "div", "botones"), bs = fs.map(function (q, i) { return Mate.boton(bot, q.t, function () { k = i; marcar(); ver(); }); });
  function marcar() { bs.forEach(function (b, i) { b.className = i === k ? "principal" : ""; b.setAttribute("aria-pressed", i === k); }); }
  Mate.control(e.panel, { nombre: "x de P", min: -3, max: 3, paso: 0.5, valor: x0, decimales: 1, cambia: function (v) { x0 = v; ver(); } });
  Mate.control(e.panel, { nombre: "h (distancia horizontal a Q)", min: -2, max: 2, paso: 0.05, valor: h, cambia: function (v) { h = Math.abs(v) < 1e-9 ? 0 : v; ver(); } });
  ps = Mate.lectura(e.panel, "Pendiente"); ob = Mate.observa(e.panel); marcar(); ver();
  Mate.preguntas(raiz, "Para argumentar", ["En f(x) = x²/4, ¿a qué valor se acercan las pendientes cuando h se acerca a 0 en x = 2? ¿Y en x = \u22122?", "Compara lo que ocurre en x = 0 para x²/4 y para |x|.", "¿Por qué no basta con reemplazar h = 0 en el cociente?"]);
  Mate.practica(raiz, { titulo: "Calcula pendientes", generador: "pendiente", meta: 5 });
};
