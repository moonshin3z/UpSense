# UpSense

[Leer en español](README.md)

**$600 accuracy for $65.** A cheap air sensor that thinks like an expensive one: it tells the teacher when to open or close the classroom window.

UpSense is a classroom air monitor that costs about US$65. It measures CO₂, particulate matter and humidity, and turns them into one instruction: *open the window*, *open it a little*, *close it*, or *open for five minutes, then close*. The instruction shows on an LED strip that the whole class can see and on a web page.

**Web app (works without the hardware, using sample data):** https://ventana-aula.vercel.app

**Demo video:** https://youtube.com/shorts/rBpN5EhJVPQ

![UpSense on a laptop](docs/capturas/upsense-compu.png)

## The problem

In Guatemala, many schools sit next to busy roads and areas where trash or fields are burned. Teachers have to choose between two risks. With the window closed, the air the children already breathed builds up. With it open, smoke comes in. Cheap particulate sensors help, but they have a flaw: **they mistake water droplets for smoke**. On rainy or foggy mornings they raise false alarms and tell the teacher to close the window exactly when the room needs air.

## The science behind it

UpSense takes two recent findings and turns them into a device a teacher can use without any technical knowledge.

| Finding | What we use |
|---|---|
| **Sitarek, Emerling & Schmidt (2026).** *Sensors* 26(21):6718. [doi:10.3390/s26216718](https://doi.org/10.3390/s26216718) | The error that humidity introduces in cheap optical sensors can be corrected in software from temperature, humidity and pressure, with lightweight models that fit on a microcontroller. |
| **Vouriot et al. (2024).** *Journal of the Royal Society Interface*. [doi:10.1098/rsif.2024.0270](https://doi.org/10.1098/rsif.2024.0270) | A CO₂ sensor can estimate what fraction of the air was already exhaled by others, and from it the relative risk of airborne infection. |

On a simulated foggy morning, the uncorrected sensor gave **173 minutes of false alarm**. UpSense gave **12**.

> **Important:** the correction model is trained on **synthetic** data. It still needs validation against a reference station. The protocol is in [calibracion/docs/protocolo_datos_reales.md](calibracion/docs/protocolo_datos_reales.md) (Spanish).

## How it works

1. **Measure.** An MH-Z19C (CO₂), a PMS5003 (particles) and a BME280 (temperature, humidity, pressure) connected to an ESP32.
2. **Correct and decide.** The ESP32 corrects the particle reading for humidity. If humidity goes above 95% or jumps suddenly (steam, mopping, rain), it pauses the particle reading and decides on CO₂ alone. Then it picks an instruction. Everything runs on the device, with no internet.
3. **Tell.** An 8-LED strip changes color, and the web page shows the same thing in detail.

| Light | Instruction |
|---|---|
| Green | All good |
| Amber (half strip) | Open the window a little |
| Red | Open the window |
| Purple | Close the window (smoke coming in) |
| Blinking orange | Open for five minutes, then close |

## How it differs

Monitors that say when to ventilate already exist, such as the IQAir AirVisual Pro or the Airthings View Plus, but they cost US$330 to 600 per classroom. Large school programs (England, Bavaria, Madrid) measure only CO₂. AirGradient, the closest project and also open, already corrects for humidity, but it shows colors, not an instruction.

UpSense aims to give a public school the same thing for about US$65: one plain instruction in Spanish for the teacher, a light the whole class can see, and a humidity correction that can be tuned with measurements from Guatemala.

Note: UpSense has a single particle sensor, inside the classroom. It does not measure outdoor air. It infers that smoke is coming in when particles rise and humidity doesn't explain the rise.

## Repository layout

```
dashboard/     Static web app (HTML, CSS and JS, no libraries). Served by the ESP32 or any host.
firmware/      ESP32 code (PlatformIO, Arduino).
  include/config.h   ← your WiFi network and pins go here
sim/           Python simulator of the device: try the app without hardware.
calibracion/   Science core: correction model, training, Python = JS = C parity tests.
docs/          Assembly guide, wiring diagrams and screenshots.
```

Most code comments and identifiers are in Spanish. Some internal files and functions keep the project's first name, "Ventana" (`ventana_calib.h`, `ventana-calib.js`, `ventana_calibrar()`), so the parity tests across Python, JavaScript and C keep working.

## Try it without hardware

Open https://ventana-aula.vercel.app, or run it locally:

```bash
python3 sim/simulador.py --rapido     # opens http://localhost:8000 (1 real second = 1 simulated minute)
python3 sim/simulador.py --escenario humo
```

## Run the tests

```bash
sh firmware/test/host/correr.sh          # firmware logic on your PC (g++ or clang++)
cd calibracion
python3 pruebas/probar_c.py              # C model matches Python
node pruebas/probar_js.mjs               # JS model matches Python
```

## Build it

**Parts:** 38-pin ESP32 DevKit, PMS5003, MH-Z19C, BME280, 8-LED WS2812B strip, 330 Ω resistor, 1000 µF capacitor, two lever connectors (Wago-style), dupont wires and a USB data cable.

Everything is powered from the ESP32's USB port. The step-by-step guide, with the wiring table and warnings, is in [docs/armado-sueltos.md](docs/armado-sueltos.md) (Spanish).

![Wiring diagram](docs/conexiones-sueltas.png)

| Sensor | Sensor pin | ESP32 |
|---|---|---|
| PMS5003 | VCC / GND / TX / RX | 5V / GND / GPIO16 / GPIO17 (optional) |
| MH-Z19C | Vin / GND / TX / RX | 5V / GND / GPIO26 / GPIO27 |
| BME280 | VCC / GND / SDA / SCL | **3V3** / GND / GPIO21 / GPIO22 |
| WS2812B strip | DIN / 5V / GND | GPIO4 through 330 Ω / 5V / GND, with 1000 µF between 5V and GND |

The BME280 runs **only on 3.3 V**. Place it next to the PMS5003 air inlet, away from the ESP32's heat.

## Flash the ESP32

You need [PlatformIO](https://platformio.org/).

```bash
cd firmware
cp include/config.local.h.example include/config.local.h
# Edit include/config.local.h with your network name and password
pio run -t upload       # uploads the firmware
pio run -t uploadfs     # uploads the web app (../dashboard) to the ESP32's flash
pio device monitor      # shows the IP and the readings
```

Git ignores `config.local.h` so your WiFi password is not published by accident. The firmware still uses the `TU_RED` / `TU_CLAVE` defaults from `config.h` when the local file is absent.

## Use it

- **With WiFi:** open `http://aire.local` or the IP shown on the serial monitor.
- **Without WiFi:** the device creates its own network, **MonitorAire** (password `aire1234`). Connect to it and open `http://192.168.4.1`.
- The MH-Z19C takes about 3 minutes to warm up.
- In the app, **Proyectar en pantalla completa** (full-screen projection) leaves only the instruction, for the classroom projector.
- **Datos** lets you load a CSV (for example, a measurement taken next to a reference station) and see what UpSense would have recommended.

## Project status

Prototype built for Hackathon Open2 (DeepTech track, "From paper to product"), Guatemala, November 2026.

- The web app works and is published.
- The firmware **has not yet been compiled or tested on the device**. The sensor readers and the traffic-light logic do have tests on the PC (`firmware/test/host/correr.sh`).
- The correction model is trained on synthetic data.

First user: a 3rd to 6th grade teacher at a small school next to a busy road in Guatemala City.

## Contributing

Contributions are welcome, in Spanish or English. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

## License

[MIT](LICENSE): you can use, copy and modify the code freely, as long as you keep the license notice.
