/* Biblioteca de la skill math-chile. La primera mitad es calculo puro y corre
   tambien en Node; la segunda dibuja y solo se usa en el navegador. */
var Mate = (function () {
  "use strict";
  var M = { generadores: {}, montar: function () {} };

  /* ---------- Numeros y texto ---------- */
  M.redondear = function (x, d) {
    var p = Math.pow(10, d === undefined ? 2 : d);
    return Math.sign(x) * Math.round(Math.abs(x) * p * (1 + Number.EPSILON)) / p || 0;
  };
  // Formato chileno: coma decimal y punto de miles.
  M.num = function (x, d) {
    if (!isFinite(x)) return isNaN(x) ? "no existe" : (x < 0 ? "\u2212\u221E" : "\u221E");
    var r = M.redondear(x, d), s = Math.abs(r).toFixed(d === undefined ? 2 : d);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    var p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (r < 0 ? "\u2212" : "") + p.join(",");
  };
  // "= 5" si el valor es exacto con d decimales; "\u2248 3,61" si se redondeo.
  M.igual = function (x, d) { return (Math.abs(M.redondear(x, d) - x) < 1e-9 ? "= " : "\u2248 ") + M.num(x, d); };
  // Acepta 3,5  3.5  1.250  3/4  1 1/2  -2  50%
  M.leer = function (t) {
    t = String(t).trim().replace(/[\u2212\u2013]/g, "-").replace(/\s+/g, " ").replace(/ ?(%|°)$/, "");
    function dec(s) {
      s = s.trim();
      if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", ".");
      else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
      return /^-?(\d+(\.\d*)?|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
    }
    var m = t.match(/^(-?)(\d+) (\d+) ?\/ ?(\d+)$/);
    if (m) return +m[4] ? (m[1] ? -1 : 1) * (+m[2] + m[3] / m[4]) : NaN;
    m = t.split("/");
    if (m.length === 2) { var q = dec(m[1]); return q ? dec(m[0]) / q : NaN; }
    return dec(t);
  };
  M.mcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; };
  M.mcm = function (a, b) { return a && b ? Math.abs(a * b) / M.mcd(a, b) : 0; };
  M.simplificar = function (n, d) { var g = M.mcd(n, d) || 1; if (d < 0) g = -g; return [n / g, d / g]; };
  M.frac = function (n, d) {
    return '<span class="frac" role="img" aria-label="' + n + " sobre " + d + '"><span>' + String(n).replace("-", "\u2212") + "</span><span>" + d + "</span></span>";
  };
  // Polinomio legible: M.poli([1,-3,0,2]) es x³ - 3x² + 2
  M.poli = function (coefs, v) {
    v = v || "x"; var s = "", g = coefs.length - 1;
    coefs.forEach(function (c, i) {
      var e = g - i; if (!c) return;
      var a = Math.abs(c), t = (a === 1 && e ? "" : M.num(a, 3)) + (e ? v + (e > 1 ? "<sup>" + e + "</sup>" : "") : "");
      s += s ? (c < 0 ? " \u2212 " : " + ") + t : (c < 0 ? "\u2212" : "") + t;
    });
    return s || "0";
  };

  /* ---------- Azar reproducible ---------- */
  M.azar = function (semilla) {
    var s = (semilla === undefined ? Math.floor(Math.random() * 4294967296) : semilla) >>> 0;
    function u() { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var A = { real: u,
      entero: function (a, b) { return a + Math.floor(u() * (b - a + 1)); },
      noCero: function (a, b) { var x; do { x = A.entero(a, b); } while (!x); return x; },
      elige: function (l) { return l[Math.floor(u() * l.length)]; },
      mezcla: function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(u() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; },
      normal: function (mu, de) { return mu + de * Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u()); } };
    return A;
  };

  /* ---------- Funciones y calculo ---------- */
  M.raices = function (a, b, c) {
    if (!a) return b ? [-c / b] : [];
    var D = b * b - 4 * a * c;
    if (D < 0) return [];
    if (D === 0) return [-b / (2 * a) || 0];
    var q = -(b + (b < 0 ? -1 : 1) * Math.sqrt(D)) / 2;
    return [q / a || 0, c / q || 0].sort(function (x, y) { return x - y; });
  };
  M.derivada = function (f, x) { var h = 1e-3 * Math.max(1, Math.abs(x)); return (8 * (f(x + h) - f(x - h)) - (f(x + 2 * h) - f(x - 2 * h))) / (12 * h); };
  M.integral = function (f, a, b, n) {
    n = n || 400; var h = (b - a) / n, s = f(a) + f(b);
    for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  };
  M.riemann = function (f, a, b, n, tipo) { // "izquierda" | "derecha" | "medio"
    var h = (b - a) / n, c = tipo === "derecha" ? 1 : tipo === "medio" ? 0.5 : 0, s = 0;
    for (var i = 0; i < n; i++) s += f(a + (i + c) * h) * h;
    return s;
  };

  /* ---------- Estadistica y probabilidad ---------- */
  var E = M.est = {};
  E.orden = function (d) { return d.slice().sort(function (a, b) { return a - b; }); };
  E.media = function (d) { return d.reduce(function (a, b) { return a + b; }, 0) / d.length; };
  E.mediana = function (d) { var o = E.orden(d), n = o.length, m = n >> 1; return n % 2 ? o[m] : (o[m - 1] + o[m]) / 2; };
  E.moda = function (d) { // [] cuando ningun valor se repite
    var c = {}, max = 0; d.forEach(function (x) { c[x] = (c[x] || 0) + 1; max = Math.max(max, c[x]); });
    return max < 2 ? [] : Object.keys(c).filter(function (k) { return c[k] === max; }).map(Number).sort(function (a, b) { return a - b; });
  };
  // Hay varias convenciones. "mitades": mediana de cada mitad, sin contar la mediana si n es impar.
  // "lineal": la de CUARTIL.INC en Excel y Sheets. Declarar siempre cual se usa.
  E.cuartiles = function (d, metodo) {
    var o = E.orden(d), n = o.length;
    if (metodo === "lineal") return [0.25, 0.5, 0.75].map(function (p) { var k = p * (n - 1), i = Math.floor(k); return o[i] + (k - i) * ((o[i + 1] === undefined ? o[i] : o[i + 1]) - o[i]); });
    if (n < 2) return [o[0], o[0], o[0]];
    return [E.mediana(o.slice(0, n >> 1)), E.mediana(o), E.mediana(o.slice(Math.ceil(n / 2)))];
  };
  // muestral = true divide por n - 1; si no, divide por n.
  E.varianza = function (d, muestral) { var m = E.media(d); return d.reduce(function (a, x) { return a + (x - m) * (x - m); }, 0) / (d.length - (muestral ? 1 : 0)); };
  E.desviacion = function (d, muestral) { return Math.sqrt(E.varianza(d, muestral)); };
  E.regresion = function (x, y) {
    var mx = E.media(x), my = E.media(y), sxy = 0, sxx = 0, syy = 0;
    x.forEach(function (v, i) { sxy += (v - mx) * (y[i] - my); sxx += (v - mx) * (v - mx); syy += (y[i] - my) * (y[i] - my); });
    return { m: sxy / sxx, n: my - sxy / sxx * mx, r: sxy / Math.sqrt(sxx * syy) };
  };
  E.comb = function (n, k) { if (k < 0 || k > n) return 0; k = Math.min(k, n - k); var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  E.binomial = function (n, p, k) { return E.comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); };
  E.binomialAcum = function (n, p, k) { var s = 0; for (var i = 0; i <= Math.min(k, n); i++) s += E.binomial(n, p, i); return s; };
  E.densidad = function (x, mu, de) { mu = mu || 0; de = de || 1; return Math.exp(-0.5 * Math.pow((x - mu) / de, 2)) / (de * Math.sqrt(2 * Math.PI)); };
  E.normalAcum = function (x, mu, de) {
    var z = (x - (mu || 0)) / (de || 1); if (z < -8) return 0; if (z > 8) return 1;
    return 0.5 + (z < 0 ? -1 : 1) * M.integral(E.densidad, 0, Math.abs(z), 200);
  };
  E.normalInversa = function (p, mu, de) { var a = -8, b = 8; for (var i = 0; i < 60; i++) { var m = (a + b) / 2; if (E.normalAcum(m) < p) a = m; else b = m; } return (mu || 0) + (de || 1) * (a + b) / 2; };

  if (typeof document === "undefined") return M;

  /* ---------- Interfaz ---------- */
  M.color = { azul: "#1558a8", naranja: "#b8480b", verde: "#1b7046", morado: "#6b3fa0", gris: "#52606d", tinta: "#17222d" };
  M.el = function (padre, etiqueta, clase, html) {
    var e = document.createElement(etiqueta); if (clase) e.className = clase; if (html !== undefined) e.innerHTML = html;
    if (padre) padre.appendChild(e); return e;
  };
  M.seccion = function (padre, titulo) { var s = M.el(padre, "section"); if (titulo) M.el(s, "h2", "", titulo); return s; };
  // Dos columnas: grafico y panel de controles
  M.explorar = function (padre, titulo) {
    var g = M.el(M.seccion(padre, titulo), "div", "explorar");
    return { lienzo: M.el(g, "div", "lienzo"), panel: M.el(g, "div", "panel") };
  };
  M.control = function (padre, o) { // {nombre,min,max,paso,valor,decimales,unidad,cambia}
    var l = M.el(padre, "label", "control"), s = M.el(l, "span", "", "<span>" + o.nombre + "</span>"), out = M.el(s, "output"), i = M.el(l, "input");
    i.type = "range"; i.min = o.min; i.max = o.max; i.step = o.paso || 1; i.value = o.valor;
    function ver() { out.innerHTML = M.num(+i.value, o.decimales === undefined ? 2 : o.decimales) + (o.unidad || ""); }
    i.addEventListener("input", function () { ver(); o.cambia(+i.value); }); ver();
    return { valor: function (v) { if (v !== undefined) { i.value = v; ver(); } return +i.value; }, input: i };
  };
  M.lectura = function (padre, nombre) { var d = M.el(padre, "div", "lectura", "<span>" + nombre + "</span>"), b = M.el(d, "b"); return function (html) { b.innerHTML = html; }; };
  M.observa = function (padre) { var p = M.el(padre, "p", "observa"); p.setAttribute("aria-live", "polite"); return function (html) { p.innerHTML = html; }; };
  M.boton = function (padre, texto, f, principal) { var b = M.el(padre, "button", principal ? "principal" : "", texto); b.type = "button"; if (f) b.addEventListener("click", f); return b; };
  M.preguntas = function (padre, titulo, lista) { var o = M.el(M.seccion(padre, titulo), "ol", "preguntas"); lista.forEach(function (t) { M.el(o, "li", "", t); }); };

  /* ---------- Plano cartesiano en SVG ---------- */
  function svg(padre, tag, at) { var e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (var k in at) if (at[k] !== undefined) e.setAttribute(k, at[k]); if (padre) padre.appendChild(e); return e; }
  M.Plano = function (cont, o) { // {x:[a,b], y:[a,b], proporcion, iguales, ejes, cuadricula, etiquetaX, etiquetaY, titulo, dibujar(p)}
    var p = this; p.o = o; p.moviles = {};
    p.svg = svg(cont, "svg", { role: "group", "aria-label": o.titulo || "Gr\u00E1fico" });
    p.svg.addEventListener("pointerdown", function (e) { var t = e.target.closest("[data-mover]"); if (!t) return; p.activo = t.getAttribute("data-mover"); p.svg.setPointerCapture(e.pointerId); e.preventDefault(); });
    p.svg.addEventListener("pointermove", function (e) {
      if (!p.activo) return; var r = p.svg.getBoundingClientRect();
      p.mover(p.activo, p.aX((e.clientX - r.left) * p.W / r.width), p.aY((e.clientY - r.top) * p.H / r.height));
    });
    ["pointerup", "pointercancel"].forEach(function (n) { p.svg.addEventListener(n, function () { p.activo = null; }); });
    p.svg.addEventListener("keydown", function (e) {
      var id = e.target.getAttribute("data-mover"), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!id || !d) return;
      e.preventDefault(); var m = p.moviles[id]; p.mover(id, m.x + d[0] * m.paso, m.y + d[1] * m.paso);
      var n = p.svg.querySelector('[data-mover="' + id + '"]'); if (n) n.focus();
    });
    var ancho = 0;
    p.medir = function () { var w = Math.round(cont.clientWidth); if (w && w !== ancho) { ancho = w; p.W = w; p.actualizar(); } };
    new ResizeObserver(p.medir).observe(cont); p.medir();
  };
  var P = M.Plano.prototype;
  P.mover = function (id, x, y) { var m = this.moviles[id], o = this.o; if (m) m.cambia(Math.min(o.x[1], Math.max(o.x[0], x)), Math.min(o.y[1], Math.max(o.y[0], y))); };
  P.actualizar = function () {
    var o = this.o, W = this.W || 600, m = o.ejes === false ? 6 : 14, dx = o.x[1] - o.x[0], dy = o.y[1] - o.y[0];
    var H = o.iguales ? (W - 2 * m) * dy / dx + 2 * m : W * (o.proporcion || 0.7);
    this.W = W; this.H = H; this.moviles = {}; this.svg.setAttribute("viewBox", "0 0 " + W + " " + H); this.svg.innerHTML = "";
    this.kx = (W - 2 * m) / dx; this.ky = (H - 2 * m) / dy; this.m = m;
    this.letra = Math.max(13, Math.min(17, W / 38)) * (document.documentElement.classList.contains("proyectar") ? 1.2 : 1);
    if (o.cuadricula !== false || o.ejes !== false) this.fondo();
    if (o.dibujar) o.dibujar(this);
  };
  P.X = function (x) { return this.m + (x - this.o.x[0]) * this.kx; };
  P.Y = function (y) { return this.H - this.m - (y - this.o.y[0]) * this.ky; };
  P.aX = function (px) { return (px - this.m) / this.kx + this.o.x[0]; };
  P.aY = function (py) { return (this.H - this.m - py) / this.ky + this.o.y[0]; };
  M.pasoLindo = function (rango, n) { var b = rango / n, e = Math.pow(10, Math.floor(Math.log10(b))), r = b / e; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * e; };
  P.fondo = function () {
    var p = this, o = p.o, f = p.letra * 0.85, sx = o.pasoX || M.pasoLindo(o.x[1] - o.x[0], p.W / 52), sy = o.pasoY || M.pasoLindo(o.y[1] - o.y[0], p.H / 44);
    var ex = Math.min(p.H - p.m, Math.max(p.m, p.Y(0))), ey = Math.min(p.W - p.m, Math.max(p.m, p.X(0))), i, v, t;
    function marcas(a, b, s) { var l = []; for (i = Math.ceil(a / s - 1e-9); i * s <= b + 1e-9; i++) l.push(i * s); return l; }
    var mx = o.marcasX || marcas(o.x[0], o.x[1], sx).map(function (v) { return [v, M.num(v, 4)]; });
    mx.forEach(function (q) { v = p.X(q[0]);
      if (o.cuadricula !== false) svg(p.svg, "line", { x1: v, x2: v, y1: p.m, y2: p.H - p.m, stroke: "#e3e8ec" });
      if (o.ejes !== false && Math.abs(q[0]) > 1e-9 && v > p.m + 6 && v < p.W - p.m - 16) { t = svg(p.svg, "text", { x: v, y: ex + f + 5 > p.H - 2 ? ex - 6 : ex + f + 3, "font-size": f, "text-anchor": "middle", style: "fill:#52606d" }); t.textContent = q[1]; } });
    if (o.soloX !== true) marcas(o.y[0], o.y[1], sy).forEach(function (q) { v = p.Y(q);
      if (o.cuadricula !== false) svg(p.svg, "line", { y1: v, y2: v, x1: p.m, x2: p.W - p.m, stroke: "#e3e8ec" });
      if (o.ejes !== false && Math.abs(q) > 1e-9 && v > p.m + f && v < p.H - p.m - 4) { var izq = ey - 40 < 0; t = svg(p.svg, "text", { x: ey + (izq ? 6 : -6), y: v + f / 3, "font-size": f, "text-anchor": izq ? "start" : "end", style: "fill:#52606d" }); t.textContent = M.num(q, 4); } });
    if (o.ejes === false) return;
    svg(p.svg, "line", { x1: p.m, x2: p.W - p.m, y1: ex, y2: ex, stroke: "#17222d", "stroke-width": 1.5 });
    if (o.soloX !== true) svg(p.svg, "line", { y1: p.m, y2: p.H - p.m, x1: ey, x2: ey, stroke: "#17222d", "stroke-width": 1.5 });
    if (o.etiquetaX) { t = svg(p.svg, "text", { x: p.W - p.m - 2, y: ex - 7, "font-size": f, "text-anchor": "end" }); t.textContent = o.etiquetaX; }
    if (o.etiquetaY && o.soloX !== true) { t = svg(p.svg, "text", { x: ey + 8, y: p.m + f, "font-size": f }); t.textContent = o.etiquetaY; }
  };
  function trazo(s, d) { return { stroke: s.color || M.color.azul, "stroke-width": s.grosor || d || 3, "stroke-dasharray": s.puntos ? "7 6" : undefined, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }; }
  // Corta el trazo cuando la funcion no existe o salta fuera de la ventana, para no unir asintotas.
  P.funcion = function (f, s) {
    s = s || {}; var p = this, a = s.desde === undefined ? p.o.x[0] : s.desde, b = s.hasta === undefined ? p.o.x[1] : s.hasta, n = Math.max(200, Math.round(p.W)), d = "", sube = false, alto = p.o.y[1] - p.o.y[0], prev = null;
    for (var i = 0; i <= n; i++) {
      var x = a + (b - a) * i / n, y = f(x), ok = isFinite(y) && y > p.o.y[0] - alto && y < p.o.y[1] + alto;
      if (ok && prev !== null && Math.abs(y - prev) > alto) sube = false;
      if (ok) d += (sube ? "L" : "M") + p.X(x).toFixed(1) + " " + p.Y(y).toFixed(1);
      sube = ok; prev = ok ? y : null;
    }
    var at = trazo(s); at.d = d; return svg(p.svg, "path", at);
  };
  P.segmento = function (x1, y1, x2, y2, s) { var at = trazo(s || {}, 2.5); at.x1 = this.X(x1); at.y1 = this.Y(y1); at.x2 = this.X(x2); at.y2 = this.Y(y2); return svg(this.svg, "line", at); };
  P.recta = function (m, n, s) { return this.funcion(function (x) { return m * x + n; }, s); };
  P.poligono = function (pts, s) { s = s || {}; var p = this; return svg(p.svg, "polygon", { points: pts.map(function (q) { return p.X(q[0]) + "," + p.Y(q[1]); }).join(" "), fill: s.relleno || s.color || M.color.azul, "fill-opacity": s.opacidad === undefined ? 0.18 : s.opacidad, stroke: s.color || M.color.azul, "stroke-width": s.grosor === undefined ? 2.5 : s.grosor, "stroke-linejoin": "round" }); };
  P.rectangulo = function (x1, y1, x2, y2, s) { return this.poligono([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], s); };
  P.area = function (f, a, b, s) { var pts = [[a, 0]], n = 120, y = this.o.y; for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; pts.push([x, Math.min(y[1], Math.max(y[0], f(x)))]); } pts.push([b, 0]); s = s || {}; return this.poligono(pts, { color: s.color, opacidad: s.opacidad, grosor: 0 }); };
  P.circulo = function (x, y, r, s) { s = s || {}; return svg(this.svg, "ellipse", { cx: this.X(x), cy: this.Y(y), rx: r * this.kx, ry: r * this.ky, fill: s.relleno || "none", "fill-opacity": s.opacidad || 0.18, stroke: s.color || M.color.azul, "stroke-width": s.grosor || 2.5 }); };
  // dx, dy: desplazamiento en pixeles
  P.texto = function (x, y, t, s) {
    s = s || {}; var e = svg(this.svg, "text", { x: this.X(x) + (s.dx || 0), y: this.Y(y) + (s.dy || 0), "font-size": this.letra * (s.escala || 1), "text-anchor": s.ancla || "middle", "font-weight": s.negrita === false ? 400 : 600, style: "fill:" + (s.color || M.color.tinta) }); e.textContent = t;
    var ancho = e.getComputedTextLength(), a = s.ancla || "middle", px = +e.getAttribute("x"), ini = a === "middle" ? px - ancho / 2 : a === "end" ? px - ancho : px;
    if (ini < 4) e.setAttribute("x", px + 4 - ini); else if (ini + ancho > this.W - 4) e.setAttribute("x", px - (ini + ancho - this.W + 4));
    return e;
  };
  // hueco: punto abierto. mover: function(x, y); se arrastra o se usa con las flechas del teclado.
  P.punto = function (x, y, s) {
    s = s || {}; var c = s.color || M.color.naranja, p = this;
    if (s.mover) { var id = s.id || "p" + Object.keys(p.moviles).length; p.moviles[id] = { cambia: s.mover, x: x, y: y, paso: s.paso || 1 };
      svg(p.svg, "circle", { cx: p.X(x), cy: p.Y(y), r: 18, fill: c, "fill-opacity": 0.1, "data-mover": id, tabindex: 0, role: "slider", "aria-label": s.nombre || "Punto que se puede mover", "aria-valuenow": M.redondear(s.vertical ? y : x, 2), "aria-valuetext": M.num(x) + "; " + M.num(y) }); }
    var e = svg(p.svg, "circle", { cx: p.X(x), cy: p.Y(y), r: s.radio || 6, fill: s.hueco ? "#fff" : c, stroke: c, "stroke-width": 2.5, "pointer-events": "none" });
    if (s.texto) p.texto(x, y, s.texto, { dx: s.dx || 0, dy: s.dy === undefined ? -13 : s.dy, ancla: s.ancla, color: c }); return e;
  };
  P.anguloRecto = function (x, y, ux, uy, vx, vy, t) { var at = trazo({ color: M.color.tinta }, 1.8), a = [[x + ux * t, y + uy * t], [x + (ux + vx) * t, y + (uy + vy) * t], [x + vx * t, y + vy * t]], p = this; at.points = a.map(function (q) { return p.X(q[0]) + "," + p.Y(q[1]); }).join(" "); return svg(p.svg, "polyline", at); };

  /* ---------- Practica con pistas ---------- */
  // El generador devuelve {enunciado, respuesta, comprobar, unidad?, tolerancia?, errores?, pistas, solucion}
  // o, para alternativas, {enunciado, alternativas:[{texto, correcta?, mensaje?}], pistas, solucion}.
  M.practica = function (padre, o) { // {titulo, generador (nombre) o generadores [nombres], meta}
    var s = M.seccion(padre, o.titulo || "Practica"), c = M.el(s, "div", "practica"), cab = M.el(c, "div", "cabeza"), nombres = o.generadores || [o.generador], n = 0, logrados = 0, meta = o.meta || 5, azar = M.azar();
    var tit = M.el(cab, "span", "avance"), av = M.el(cab, "span", "avance"), en = M.el(c, "div", "enunciado"), form = M.el(c, "form"), resp = M.el(form, "div", "responder"), msj = M.el(c, "div", "mensaje"), ay = M.el(c, "ol", "ayudas"), bot = M.el(c, "div", "botones"), ej, pista, cerrado, ayuda;
    msj.setAttribute("role", "status");
    var bp = M.boton(bot, "Dame una pista", function () { M.el(ay, "li", "", ej.pistas[pista++]); if (pista >= ej.pistas.length) bp.disabled = true; });
    var bs = M.boton(bot, "Ver solución", function () { ayuda = true; ay.innerHTML = ""; ej.solucion.forEach(function (t) { M.el(ay, "li", "", t); }); bp.disabled = bs.disabled = true; cerrado = true; });
    M.boton(bot, "Otro ejercicio", nuevo);
    function avance() { av.textContent = logrados >= meta ? "Meta cumplida: " + logrados + " logrados" : "Logrados sin ver la solución: " + logrados + " de " + meta; }
    function decir(ok, t) { msj.className = "mensaje " + (ok ? "bien" : "revisar"); msj.innerHTML = t; }
    function nuevo() {
      ej = M.generadores[nombres[n % nombres.length]](azar); n++; pista = 0; cerrado = false; ayuda = false;
      tit.textContent = "Ejercicio " + n; en.innerHTML = ej.enunciado; ay.innerHTML = ""; msj.innerHTML = ""; msj.className = "mensaje"; bp.disabled = !ej.pistas.length; bs.disabled = false; resp.innerHTML = "";
      if (ej.alternativas) { var fs = M.el(resp, "fieldset", "alternativas"); fs.style.width = "100%"; ej.alternativas = azar.mezcla(ej.alternativas); ej.alternativas.forEach(function (a, i) { M.el(fs, "label", "", '<input type="radio" name="alt" value="' + i + '"><span>' + a.texto + "</span>"); }); }
      else { var l = M.el(resp, "label", "", (ej.pide || "Respuesta") + " "), i = M.el(l, "input"); i.type = "text"; i.autocomplete = "off"; if (ej.unidad) M.el(resp, "span", "", ej.unidad); }
      var b = M.boton(resp, "Comprobar", null, true); b.type = "submit"; avance();
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); var ok, t = "Todavía no. Revisa el procedimiento o pide una pista.";
      if (ej.alternativas) { var m = form.querySelector("input:checked"); if (!m) return decir(false, "Elige una alternativa."); var a = ej.alternativas[+m.value]; ok = !!a.correcta; if (a.mensaje) t = a.mensaje; }
      else { var v = M.leer(form.querySelector("input").value); if (isNaN(v)) return decir(false, "Escribe un número. Sirven formas como 3,5 o 3/4.");
        ok = Math.abs(v - ej.respuesta) <= (ej.tolerancia || 1e-6);
        (ej.errores || []).some(function (x) { if (!ok && Math.abs(v - x.valor) <= (ej.tolerancia || 1e-6)) { t = x.mensaje; return true; } }); }
      if (ok && !cerrado && !ayuda) logrados++;
      if (ok) { cerrado = true; avance(); }
      decir(ok, ok ? "Correcto. " + (ej.cierre || "") : t);
    });
    nuevo();
  };
  return M;
})();
if (typeof module !== "undefined") module.exports = Mate;
