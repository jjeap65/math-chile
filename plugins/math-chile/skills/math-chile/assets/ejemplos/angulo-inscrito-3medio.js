// 3° medio, OA 4: ángulos en la circunferencia.
Mate.generadores.inscrito = function (azar) {
  var c = 2 * azar.entero(20, 80), aC = azar.elige([true, false]);
  return { enunciado: aC ? "Un ángulo inscrito mide " + c / 2 + "°. ¿Cuánto mide el ángulo del centro que subtiende el mismo arco?" : "Un ángulo del centro mide " + c + "°. ¿Cuánto mide un ángulo inscrito que subtiende el mismo arco?", unidad: "°", respuesta: aC ? c : c / 2, tolerancia: 1e-6,
    comprobar: function () { var t = c * Math.PI / 180, A = [1, 0], B = [Math.cos(t), Math.sin(t)], P = [Math.cos(4), Math.sin(4)], g = Math.abs(Math.atan2(A[1] - P[1], A[0] - P[0]) - Math.atan2(B[1] - P[1], B[0] - P[0])) * 180 / Math.PI; return aC ? 2 * g : g; },
    errores: [{ valor: aC ? c / 4 : 2 * c, mensaje: "La relación va al revés: el ángulo del centro es el mayor." }], pistas: ["Compara ambos ángulos en la figura."], solucion: ["El ángulo del centro es el doble del inscrito: " + c + "° y " + c / 2 + "°."] };
};
Mate.montar = function (raiz) {
  var t = -1.7, c = 100, C = Mate.color, R = Math.PI / 180, e = Mate.explorar(raiz, "Mueve P por la circunferencia"), li, nota;
  function pt(a) { return [4 * Math.cos(a), 4 * Math.sin(a)]; }
  function arcoMenor() { return Math.cos(t - Math.PI / 2) > Math.cos(c * R / 2); }
  var p = new Mate.Plano(e.lienzo, { x: [-5.2, 5.2], y: [-5, 5], iguales: true, ejes: false, cuadricula: false, titulo: "Ángulo inscrito y ángulo del centro", dibujar: function (g) {
    var A = pt(Math.PI / 2 + c * R / 2), B = pt(Math.PI / 2 - c * R / 2), P = pt(t); g.circulo(0, 0, 4, { color: C.gris });
    g.poligono([A, [0, 0], B], { color: C.azul, grosor: 0 }); [A, B].forEach(function (Q) { g.segmento(0, 0, Q[0], Q[1], { color: C.azul }); g.segmento(P[0], P[1], Q[0], Q[1], { color: C.naranja }); });
    g.punto(A[0], A[1], { color: C.tinta, texto: "A", dx: -14 }); g.punto(B[0], B[1], { color: C.tinta, texto: "B", dx: 14 }); g.punto(0, 0, { color: C.azul, texto: "O", dy: 24 });
    g.punto(P[0], P[1], { texto: "P", dy: P[1] > 0 ? -16 : 28, id: "P", nombre: "Punto P", mover: function (x, y) { t = Math.atan2(y, x); ver(); } });
  } });
  function ver() { p.actualizar(); var m = arcoMenor(); li(Mate.num(m ? 180 - c / 2 : c / 2, 1) + "°"); nota(m ? "P pasó al otro arco. Ahora el ángulo mide 180° \u2212 " + Mate.num(c / 2, 1) + "°." : "Mientras P siga en este arco, el ángulo naranja mide siempre la mitad del azul."); }
  Mate.control(e.panel, { nombre: "Ángulo del centro", min: 40, max: 160, paso: 10, valor: c, decimales: 0, unidad: "°", cambia: function (v) { c = v; ver(); } });
  li = Mate.lectura(e.panel, "Ángulo en P"); nota = Mate.observa(e.panel); ver(); Mate.practica(raiz, { titulo: "Practica", generador: "inscrito", meta: 4 });
};
