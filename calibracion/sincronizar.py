#!/usr/bin/env python3
"""Sincroniza las copias del modelo usadas por el firmware y el dashboard."""

import argparse
import shutil
from pathlib import Path


RAIZ = Path(__file__).resolve().parent.parent
COPIAS = (
    ("calibracion/c/ventana_calib.h", "firmware/include/ventana_calib.h"),
    ("calibracion/c/ventana_modelo.h", "firmware/include/ventana_modelo.h"),
    ("calibracion/js/ventana-calib.js", "dashboard/ventana-calib.js"),
    ("calibracion/modelos/modelo.json", "dashboard/modelo.json"),
)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--revisar",
        action="store_true",
        help="comprueba las copias sin modificarlas",
    )
    args = parser.parse_args()

    desactualizadas = []
    for origen_relativo, destino_relativo in COPIAS:
        origen = RAIZ / origen_relativo
        destino = RAIZ / destino_relativo

        if destino.exists() and origen.read_bytes() == destino.read_bytes():
            continue

        desactualizadas.append(destino_relativo)
        if not args.revisar:
            shutil.copyfile(origen, destino)
            print(f"Actualizada: {destino_relativo}")

    if args.revisar and desactualizadas:
        for destino in desactualizadas:
            print(f"Copia desactualizada: {destino}")
        print("Corre: python3 calibracion/sincronizar.py")
        return 1

    if not desactualizadas:
        print("Las copias del modelo están sincronizadas.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
