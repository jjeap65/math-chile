// 6° básico, OA 6: adición y sustracción de fracciones.
Mate.generadores.fracciones = function (azar) {
  var b, d, a, c, suma = azar.elige([true, false]);
  do { b = azar.elige([2, 3, 4, 5, 6, 8]); d = azar.elige([2, 3, 4, 5, 6, 8, 10, 12]); } while (b === d);
  a = azar.entero(1, b - 1); c = azar.entero(1, d - 1);
  if (!suma && a / b < c / d) { var t = [a, b]; a = c; b = d; c = t[0]; d = t[1]; }
  if (!suma && a * d === c * b) return Mate.generadores.fracciones(azar);
  var m = Mate.mcm(b, d), n1 = a * m / b, n2 = c * m / d, n = suma ? n1 + n2 : n1 - n2, r = Mate.simplificar(n, m), signo = suma ? "+" : "\u2212", F = Mate.frac;
  var ej = {
    enunciado: "Calcula " + F(a, b) + " " + signo + " " + F(c, d) + ".",
    pide: "Resultado (por ejemplo 5/6 o 1 1/2)",
    respuesta: n / m,
    comprobar: function () { return suma ? a / b + c / d : a / b - c / d; },
    errores: [],
    pistas: ["Las partes tienen distinto tamaño. ¿En cuántas partes iguales puedes dividir ambas barras?",
      "Un denominador común de " + b + " y " + d + " es " + m + ".",
      F(a, b) + " = " + F(n1, m) + " y " + F(c, d) + " = " + F(n2, m) + "."],
    solucion: ["Denominador común: " + m + ".", F(a, b) + " = " + F(n1, m) + " y " + F(c, d) + " = " + F(n2, m) + ".",
      F(n1, m) + " " + signo + " " + F(n2, m) + " = " + F(n, m) + (r[1] !== m ? " = " + (r[1] === 1 ? r[0] : F(r[0], r[1])) : "") + "."]
  };
  var mal = suma ? (a + c) / (b + d) : (b !== d ? (a - c) / (b - d) : NaN);
  if (isFinite(mal) && Math.abs(mal - ej.respuesta) > 1e-6) ej.errores.push({ valor: mal, mensaje: "Parece que operaste numeradores y denominadores por separado. El denominador dice el tamaño de cada parte, y para juntar partes deben ser del mismo tamaño." });
  return ej;
};

Mate.montar = function (raiz) {
  var v = { a: 1, b: 2, c: 1, d: 3 }, comun = false, C = Mate.color, F = Mate.frac;
  var e = Mate.explorar(raiz, "Junta las dos fracciones");
  var p = new Mate.Plano(e.lienzo, { x: [0, 2], y: [0, 3.3], proporcion: 0.62, ejes: false, cuadricula: false, titulo: "Barras de fracciones", dibujar: function (g) {
    var m = Mate.mcm(v.b, v.d);
    function barra(y, largo, partes) { for (var i = 0; i < largo * partes; i++) g.rectangulo(i / partes, y, (i + 1) / partes, y + 0.6, { color: C.gris, relleno: "#ffffff", opacidad: 1, grosor: 1.2 }); }
    function pinta(y, desde, n, partes, color) { for (var i = 0; i < n; i++) g.rectangulo(desde + i / partes, y, desde + (i + 1) / partes, y + 0.6, { color: color, opacidad: 0.5, grosor: 1.2 }); }
    var n1 = v.a * m / v.b, n2 = v.c * m / v.d;
    barra(2.45, 1, comun ? m : v.b); pinta(2.45, 0, comun ? n1 : v.a, comun ? m : v.b, C.azul);
    barra(1.4, 1, comun ? m : v.d); pinta(1.4, 0, comun ? n2 : v.c, comun ? m : v.d, C.naranja);
    barra(0.35, 2, comun ? m : 1); pinta(0.35, 0, comun ? n1 : v.a, comun ? m : v.b, C.azul); pinta(0.35, v.a / v.b, comun ? n2 : v.c, comun ? m : v.d, C.naranja);
    g.texto(1.05, 2.65, comun ? n1 + "/" + m : v.a + "/" + v.b, { ancla: "start", color: C.azul });
    g.texto(1.05, 1.6, comun ? n2 + "/" + m : v.c + "/" + v.d, { ancla: "start", color: C.naranja });
    g.texto(1, 0.06, "1", {}); g.texto(0, 0.06, "0", {}); g.texto(2, 0.06, "2", {});
  } });
  var ctl = {}, obs, lee;
  function ver() {
    if (v.a > v.b) { v.a = v.b; ctl.a.valor(v.a); } if (v.c > v.d) { v.c = v.d; ctl.c.valor(v.c); }
    var m = Mate.mcm(v.b, v.d), n = v.a * m / v.b + v.c * m / v.d; p.actualizar();
    lee(comun ? F(n, m) : "?");
    obs(comun ? "Ahora todas las partes miden " + F(1, m) + " y se pueden contar: " + v.a * m / v.b + " + " + v.c * m / v.d + " = " + n + "." : v.b === v.d ? "Las partes ya son del mismo tamaño." : "Las partes azules y naranjas tienen distinto tamaño, así que no basta con contarlas.");
  }
  function c(k, nombre, min, max) { ctl[k] = Mate.control(e.panel, { nombre: nombre, min: min, max: max, valor: v[k], decimales: 0, cambia: function (x) { v[k] = x; ver(); } }); }
  c("a", "Numerador azul", 1, 8); c("b", "Denominador azul", 2, 8); c("c", "Numerador naranja", 1, 8); c("d", "Denominador naranja", 2, 8);
  var b = Mate.boton(e.panel, "Dividir en partes iguales", function () { comun = !comun; b.textContent = comun ? "Volver a las partes originales" : "Dividir en partes iguales"; ver(); }, true);
  lee = Mate.lectura(e.panel, "Suma"); obs = Mate.observa(e.panel); ver();
  Mate.practica(raiz, { titulo: "Practica", generador: "fracciones", meta: 5 });
};
