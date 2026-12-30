// 8° básico, OA 12: teorema de Pitágoras.
Mate.generadores.pitagoras = function (azar) {
  var a = azar.entero(3, 12), b = azar.entero(3, 12), hip = azar.elige([true, false]), N = Mate.num;
  var c = Math.sqrt(a * a + b * b), r, ctx;
  if (hip) {
    r = Mate.redondear(c, 1);
    ctx = azar.elige([
      "Una cancha rectangular mide " + a * 10 + " m por " + b * 10 + " m. ¿Cuántos metros mide su diagonal?",
      "Una rampa sube " + a * 10 + " cm en un tramo horizontal de " + b * 10 + " cm. ¿Cuántos centímetros mide la rampa?"]);
    r = Mate.redondear(10 * c, 1);
    return { enunciado: ctx + " Redondea a la décima.", unidad: ctx.indexOf("rampa") > 0 ? "cm" : "m", respuesta: r, tolerancia: 0.051,
      comprobar: function () { return Math.hypot(a * 10, b * 10); },
      errores: [{ valor: 10 * (a + b), mensaje: "Sumaste los catetos. El camino recto entre dos esquinas es más corto que recorrer los dos lados." },
        { valor: 100 * (a * a + b * b), mensaje: "Ese es el área del cuadrado construido sobre la hipotenusa. Falta un paso para llegar al lado." }],
      pistas: ["Dibuja el triángulo rectángulo. ¿Buscas un cateto o la hipotenusa?", "El cuadrado de la hipotenusa es la suma de los cuadrados de los catetos."],
      solucion: ["Se busca la hipotenusa: c² = " + a * 10 + "² + " + b * 10 + "² = " + N(100 * (a * a + b * b), 0) + ".", "c = √" + N(100 * (a * a + b * b), 0) + " " + Mate.igual(10 * c, 1) + "."] };
  }
  var h = Math.max(a, b) + azar.entero(1, 4), k = Math.max(a, b); r = Mate.redondear(Math.sqrt(h * h - k * k), 1);
  return { enunciado: "Una escalera de " + h + " m se apoya en un muro. Su pie está a " + Mate.num(k, 0) + " m del muro, sobre suelo horizontal. ¿A qué altura llega? Redondea a la décima.", unidad: "m", respuesta: r, tolerancia: 0.051,
    comprobar: function () { return h * Math.sin(Math.acos(k / h)); },
    errores: [{ valor: Mate.redondear(Math.hypot(h, k), 1), mensaje: "La altura no puede ser mayor que la escalera. ¿Qué lado del triángulo es la escalera?" }, { valor: h - k, mensaje: "Restaste los largos. La relación es entre los cuadrados de los lados." }],
    pistas: ["La escalera está frente al ángulo recto.", "Si conoces la hipotenusa y un cateto, el otro cateto cumple a² = c² \u2212 b²."],
    solucion: ["La escalera es la hipotenusa: altura² = " + h + "² \u2212 " + k + "² = " + (h * h - k * k) + ".", "altura = √" + (h * h - k * k) + " " + Mate.igual(Math.sqrt(h * h - k * k), 1) + " m."] };
};

Mate.montar = function (raiz) {
  var a = 3, b = 4, ang = 90, C = Mate.color, e = Mate.explorar(raiz, "Tres cuadrados y un triángulo");
  var p = new Mate.Plano(e.lienzo, { x: [-7.6, 10], y: [-5.6, 12.2], iguales: true, ejes: false, titulo: "Triángulo con un cuadrado sobre cada lado", dibujar: function (g) {
    var t = ang * Math.PI / 180, B = [b, 0], A = [a * Math.cos(t), a * Math.sin(t)], O = [0, 0];
    function cuadrado(P, Q, color, letra, area) { // hacia afuera del triangulo
      var dx = Q[0] - P[0], dy = Q[1] - P[1], R = [Q[0] + dy, Q[1] - dx], S = [P[0] + dy, P[1] - dx];
      g.poligono([P, Q, R, S], { color: color }); g.texto((P[0] + R[0]) / 2, (P[1] + R[1]) / 2, letra + "² = " + Mate.num(area, 1), { color: color, dy: 5 });
    }
    cuadrado(O, B, C.azul, "b", b * b); cuadrado(A, O, C.naranja, "a", a * a); cuadrado(B, A, C.verde, "c", (B[0] - A[0]) * (B[0] - A[0]) + A[1] * A[1]);
    g.poligono([O, B, A], { color: C.tinta, relleno: "#ffffff", opacidad: 1 });
    if (ang === 90) g.anguloRecto(0, 0, 1, 0, 0, 1, 0.5);
  } });
  var s, c2, obs;
  function ver() {
    p.actualizar(); var q = a * a + b * b - 2 * a * b * Math.cos(ang * Math.PI / 180); s(Mate.num(a * a + b * b, 1)); c2(Mate.num(q, 1));
    obs(ang === 90 ? "Con ángulo recto, los dos cuadrados menores cubren exactamente la misma área que el mayor. Entonces c = √" + (a * a + b * b) + " " + Mate.igual(Math.sqrt(q), 2) + "." : ang < 90 ? "Con un ángulo agudo, a² + b² es mayor que c². La igualdad se pierde." : "Con un ángulo obtuso, a² + b² es menor que c². La igualdad se pierde.");
  }
  Mate.control(e.panel, { nombre: "Lado a", min: 1, max: 5, valor: a, decimales: 0, cambia: function (v) { a = v; ver(); } });
  Mate.control(e.panel, { nombre: "Lado b", min: 1, max: 5, valor: b, decimales: 0, cambia: function (v) { b = v; ver(); } });
  Mate.control(e.panel, { nombre: "Ángulo entre a y b", min: 60, max: 120, paso: 5, valor: ang, decimales: 0, unidad: "°", cambia: function (v) { ang = v; ver(); } });
  s = Mate.lectura(e.panel, "a² + b²"); c2 = Mate.lectura(e.panel, "c²"); obs = Mate.observa(e.panel); ver();
  Mate.practica(raiz, { titulo: "Aplica el teorema", generador: "pitagoras", meta: 4 });
};
