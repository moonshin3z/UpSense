# Contributing to UpSense

[Español abajo](#contribuir-a-upsense)

Thanks for your interest! UpSense is a low-cost classroom air monitor for public schools in Guatemala. Issues and pull requests are welcome in **English or Spanish**.

## Where to help

You don't need the hardware for most tasks:

- **Dashboard** (`dashboard/`): plain HTML, CSS and JavaScript, no build step. Run `python3 sim/simulador.py --rapido` and open http://localhost:8000.
- **Simulator** (`sim/`): Python standard library only. New scenarios are welcome.
- **Science core** (`calibracion/`): the humidity-correction model in Python, JavaScript and C. Any change must keep the three versions in sync (see "Tests" below).
- **Firmware** (`firmware/`): ESP32 with PlatformIO. If you own the parts, compiling and testing on a real device is the most valuable contribution right now.
- **Docs**: translations, clearer setup steps, screenshots.

Look for issues labeled [`good first issue`](https://github.com/moonshin3z/UpSense/labels/good%20first%20issue) if you're new.

## Workflow

1. Open an issue first for anything bigger than a small fix, so we can agree on the approach.
2. Fork the repo and create a branch: `git checkout -b fix/short-description`.
3. Make your change and run the tests below.
4. Open a pull request that explains what changed and how you tested it. Link the issue (`Closes #12`).

## Tests

```bash
sh firmware/test/host/correr.sh          # firmware logic on your PC (needs g++ or clang++)
python3 calibracion/sincronizar.py --revisar # model copies match their sources
cd calibracion
python3 pruebas/probar_c.py              # C model matches Python
node pruebas/probar_js.mjs               # JS model matches Python
```

If you change the model in `calibracion/python/`, regenerate the test vectors with `python3 pruebas/generar_vectores.py` and the C header with `python3 python/exportar_c.py`, then run the parity tests again. The firmware and dashboard use copies of these files, so update them with `python3 calibracion/sincronizar.py`. Use `--revisar` to check them without changing files.

## Style

- Keep the dashboard and simulator **dependency-free**. That is what lets the ESP32 serve the app and anyone run it with a plain Python install.
- Existing code uses Spanish names and comments. Follow the style of the file you're editing.
- Don't rename `ventana_*` files or functions: the parity tests depend on them.
- Never commit real WiFi credentials. Restore the `TU_RED` / `TU_CLAVE` placeholders in `firmware/include/config.h` before you commit.

## Code of conduct

Be kind and assume good intent. Harassment or disrespectful behavior isn't tolerated.

---

# Contribuir a UpSense

¡Gracias por tu interés! Se aceptan issues y pull requests en **español o inglés**.

## Dónde ayudar

Para la mayoría de las tareas no necesitas el equipo:

- **Dashboard** (`dashboard/`): HTML, CSS y JavaScript sin librerías ni build. Corre `python3 sim/simulador.py --rapido` y abre http://localhost:8000.
- **Simulador** (`sim/`): solo la biblioteca estándar de Python. Se agradecen escenarios nuevos.
- **Núcleo científico** (`calibracion/`): el modelo de corrección por humedad en Python, JavaScript y C. Todo cambio debe mantener las tres versiones iguales (ver "Pruebas").
- **Firmware** (`firmware/`): ESP32 con PlatformIO. Si tienes las piezas, compilarlo y probarlo en el equipo es lo más valioso ahora.
- **Documentación**: traducciones, pasos más claros, capturas.

Si es tu primera vez, busca los issues con la etiqueta [`good first issue`](https://github.com/moonshin3z/UpSense/labels/good%20first%20issue).

## Cómo trabajar

1. Para algo más grande que un arreglo pequeño, abre primero un issue y acordamos el enfoque.
2. Haz un fork y crea una rama: `git checkout -b fix/descripcion-corta`.
3. Haz tu cambio y corre las pruebas.
4. Abre un pull request que explique qué cambiaste y cómo lo probaste. Enlaza el issue (`Closes #12`).

## Pruebas

```bash
sh firmware/test/host/correr.sh          # lógica del firmware en tu PC (g++ o clang++)
python3 calibracion/sincronizar.py --revisar # las copias coinciden con sus fuentes
cd calibracion
python3 pruebas/probar_c.py              # el modelo en C coincide con Python
node pruebas/probar_js.mjs               # el modelo en JS coincide con Python
```

Si cambias el modelo en `calibracion/python/`, regenera los vectores con `python3 pruebas/generar_vectores.py` y el header de C con `python3 python/exportar_c.py`, y vuelve a correr las pruebas de paridad. El firmware y el dashboard usan copias de esos archivos: actualízalas con `python3 calibracion/sincronizar.py`. Usa `--revisar` para comprobarlas sin modificar archivos.

## Estilo

- El dashboard y el simulador van **sin dependencias**: así el ESP32 puede servir la app y cualquiera la corre con Python normal.
- Sigue el estilo del archivo que editas; el código usa nombres y comentarios en español.
- No renombres archivos ni funciones `ventana_*`: las pruebas de paridad dependen de ellos.
- Nunca subas tu clave de WiFi real. Vuelve a poner `TU_RED` / `TU_CLAVE` en `firmware/include/config.h` antes de hacer commit.

## Convivencia

Sé amable y asume buena intención. No se tolera el acoso ni las faltas de respeto.
