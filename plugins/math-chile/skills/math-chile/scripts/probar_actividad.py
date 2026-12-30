#!/usr/bin/env python3
"""Prueba una actividad creada con crear_actividad.py.

Uso: python3 probar_actividad.py actividad.js salida.html [--capturas carpeta]

1. Genera 400 ejercicios por generador y compara cada respuesta con su cálculo independiente (Node).
2. Abre la página, mueve cada control a sus extremos, responde ejercicios y mira errores y desbordes (Playwright).
Si falta Node o Playwright, avisa qué quedó sin probar y termina con código 2.
"""
import argparse, shutil, subprocess, sys
from pathlib import Path

BIBLIOTECA = Path(__file__).resolve().parent.parent / "assets" / "mate.js"
NUCLEO = r"""
function revisar(Mate, veces) {
  var f = {}, total = 0, malo = /undefined|NaN|\[object|Infinity|null/;
  Object.keys(Mate.generadores).forEach(function (g) {
    var azar = Mate.azar(2024);
    function falla(t, e) { var k = g + ": " + t.replace(/-?[\d.]+(e-?\d+)?/g, "#"); if (!f[k]) f[k] = t + " | " + String(e && e.enunciado).replace(/<[^>]+>/g, " "); }
    for (var i = 0; i < veces; i++) {
      var e; try { e = Mate.generadores[g](azar); } catch (x) { falla("lanza " + x.message); break; } total++;
      if (malo.test([e.enunciado, e.unidad || ""].concat(e.pistas || [], e.solucion || [], (e.errores || []).map(function (x) { return x.mensaje; })).join(" "))) falla("texto con undefined o NaN", e);
      if (!e.pistas || !e.solucion || !e.solucion.length) falla("faltan pistas o solución", e);
      if (e.alternativas) {
        if (e.alternativas.filter(function (a) { return a.correcta; }).length !== 1) falla("debe haber exactamente una alternativa correcta", e);
        if (new Set(e.alternativas.map(function (a) { return a.texto; })).size !== e.alternativas.length) falla("alternativas repetidas", e);
      } else {
        var t = e.tolerancia || 1e-6;
        if (typeof e.respuesta !== "number" || !isFinite(e.respuesta)) falla("respuesta no numérica", e);
        if (!e.comprobar) falla("falta comprobar()", e); else { var c = e.comprobar(); if (!(Math.abs(c - e.respuesta) <= t)) falla("respuesta " + e.respuesta + " distinta de comprobar() " + c, e); }
        (e.errores || []).forEach(function (x) { if (Math.abs(x.valor - e.respuesta) <= t) falla("un error frecuente coincide con la respuesta correcta", e); });
      }
    }
  });
  return { total: total, fallas: Object.keys(f).map(function (k) { return k.split(":")[0] + ": " + f[k]; }) };
}
"""

def con_node(js):
    if not shutil.which("node"):
        return None
    codigo = f"""const fs=require('fs'),vm=require('vm');const c=vm.createContext({{console}});
for(const a of process.argv.slice(1))vm.runInContext(fs.readFileSync(a,'utf8'),c);
vm.runInContext({NUCLEO!r},c);const r=vm.runInContext('revisar(Mate,400)',c);
console.log('Ejercicios revisados: '+r.total);r.fallas.forEach(x=>console.log('FALLA '+x));process.exit(r.fallas.length?1:0)"""
    r = subprocess.run(["node", "-e", codigo, str(BIBLIOTECA), js], capture_output=True, text=True)
    print((r.stdout + r.stderr).strip())
    return r.returncode == 0

def con_navegador(pagina, capturas):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        return None
    fallas = []
    with sync_playwright() as pw:
        nav = None
        for op in ({}, {"channel": "chrome"}):
            try:
                nav = pw.chromium.launch(**op); break
            except Exception:
                pass
        if not nav:
            return None
        for nombre, w, h in (("computador", 1280, 800), ("celular", 390, 800)):
            pg = nav.new_page(viewport={"width": w, "height": h})
            pg.on("pageerror", lambda e: fallas.append(f"{nombre}: error {e}"))
            pg.on("console", lambda m: fallas.append(f"{nombre}: consola {m.text}") if m.type == "error" else None)
            pg.on("request", lambda r: fallas.append(f"{nombre}: pide {r.url}") if r.url.startswith("http") else None)
            pg.goto(Path(pagina).resolve().as_uri())
            if capturas:
                Path(capturas).mkdir(parents=True, exist_ok=True)
                pg.screenshot(path=f"{capturas}/{Path(pagina).stem}-{nombre}.png", full_page=True)
            def sano(cuando):
                if pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1"): fallas.append(f"{nombre}: se desborda a lo ancho {cuando}")
                if pg.evaluate("/undefined|NaN|\\[object/.test(document.querySelector('main').innerText) || /NaN|Infinity/.test([...document.querySelectorAll('svg')].map(s=>s.innerHTML).join(''))"): fallas.append(f"{nombre}: aparece undefined o NaN {cuando}")
            sano("al abrir")
            rangos = pg.locator("input[type=range]")
            for extremo in ("min", "max", "medio"):
                for i in range(rangos.count()):
                    rangos.nth(i).evaluate("(e,x)=>{e.value=x==='medio'?(+e.min+ +e.max)/2:e[x];e.dispatchEvent(new Event('input'))}", extremo)
                    sano(f"con el control {i + 1} en {extremo}")
            for b in pg.locator(".explorar button").all():
                b.click(); sano("al usar un botón")
            pg.locator("#proyectar").click(); sano("con texto grande"); pg.locator("#proyectar").click()
            pr = pg.locator(".practica")
            for i in range(pr.count()):
                p = pr.nth(i)
                for _ in range(4):
                    alt = p.locator("input[type=radio]")
                    if alt.count(): alt.first.check()
                    else: p.locator("input[type=text]").fill("-98765")
                    p.get_by_role("button", name="Comprobar").click()
                    if not p.locator(".mensaje").inner_text(): fallas.append(f"{nombre}: la práctica no responde")
                    p.get_by_role("button", name="Ver solución").click(); sano("al ver la solución")
                    p.get_by_role("button", name="Otro ejercicio").click()
            pg.close()
        nav.close()
    fallas = list(dict.fromkeys(fallas))
    for f in fallas: print("FALLA", f)
    if not fallas: print("Navegador: sin errores en computador ni celular")
    return not fallas

if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("actividad"); a.add_argument("pagina"); a.add_argument("--capturas")
    o = a.parse_args()
    n, b = con_node(o.actividad), con_navegador(o.pagina, o.capturas)
    if n is None: print("SIN PROBAR: respuestas de los ejercicios (no hay Node)")
    if b is None: print("SIN PROBAR: funcionamiento en navegador (no hay Playwright)")
    sys.exit(1 if n is False or b is False else 2 if None in (n, b) else 0)
