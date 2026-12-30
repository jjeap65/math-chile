#!/usr/bin/env python3
"""Une plantilla, biblioteca y actividad en un solo HTML autocontenido.

Uso: python3 crear_actividad.py actividad.js salida.html --titulo "..." --curso "8° básico" --objetivo "..."
"""
import argparse, html, re, sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"
# Emojis, comillas angulares y guiones largos: no van en el material.
PROHIBIDOS = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B50\u2B55\uFE0F\u00AB\u00BB\u2014\u2015]")

def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("actividad"); a.add_argument("salida")
    for campo in ("titulo", "curso", "objetivo"):
        a.add_argument("--" + campo, required=True)
    o = a.parse_args()
    js = Path(o.actividad).read_text(encoding="utf-8")
    fallas = []
    for m in PROHIBIDOS.finditer(js + o.titulo + o.curso + o.objetivo):
        fallas.append(f"carácter no permitido: {m.group()!r} (U+{ord(m.group()):04X})")
    if re.search(r"https?://(?!www\.w3\.org)|\bimport\s*\(|\bfetch\s*\(|\beval\s*\(|new Function", js):
        fallas.append("la actividad usa red, import o eval; debe ser autocontenida")
    if "</script" in js.lower():
        fallas.append("la actividad contiene </script>, que corta la página")
    if "Mate.montar" not in js:
        fallas.append("falta definir Mate.montar = function (raiz) { ... }")
    if fallas:
        sys.exit("No se creó la actividad:\n- " + "\n- ".join(fallas))
    piezas = {"TITULO": html.escape(o.titulo), "CURSO": html.escape(o.curso), "OBJETIVO": html.escape(o.objetivo),
              "BIBLIOTECA": (ASSETS / "mate.js").read_text(encoding="utf-8"), "ACTIVIDAD": js}
    pagina = re.sub(r"\{\{([A-Z]+)\}\}", lambda m: piezas[m.group(1)], (ASSETS / "plantilla.html").read_text(encoding="utf-8"))
    Path(o.salida).write_text(pagina, encoding="utf-8")
    print(f"Creada: {o.salida} ({len(pagina) // 1024} KB)")

if __name__ == "__main__":
    main()
