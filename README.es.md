# ARA 1021 — Guía de Calidad del Aire

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Ventilar, filtrar, ejercitar, mascarilla — una ruta práctica de decisión para el aire de hoy.

## Qué hace
Convierte un valor de ICA (con sensibilidad y actividad planeada) en cuatro decisiones prácticas — ventilar, filtrar, ejercicio y mascarilla — cada una con nivel y motivo en lenguaje simple.

## Ejemplo (demo)
```bash
./bin/ara1021 demo
./bin/ara1021 guide exemplo/day.json
```
```text
{
  "date": "2026-12-17",
  "aqi": 132,
  "category": "Unhealthy for sensitive groups",
  "sensitive": true,
  "activity": "run",
  "decisions": [
    {
      "id": "ventilate",
      "level": "avoid",
      "reason": "Keep windows closed; outdoor air would worsen indoor air."
    },
    {
      "id": "filter",
      "level": "go",
      "reason": "Run a HEPA filter in the room you use most."
    },
    {
      "id": "exercise",
      "level": "avoid",
      "reason": "Move the run indoors today."
    },
    {
      "id": "mask",
      "level": "go",
      "reason": "Wear a well-fitted mask outdoors, especially near traffic."
    }
  ],
  "summary": "Unhealthy for sensitive groups air (AQI 132), sensitive profile: ventilate=avoid, filter=go, exercise=avoid, mask=go"
}
```

![Captura de la interfaz](assets/print.png)

## Gráfico generado por el propio código
![grafico](assets/grafico.svg)

## Cómo ejecutar
```bash
./bin/ara1021 serve   # http://127.0.0.1:10210
./bin/ara1021 --version
make check
```
TypeScript, standard library only, zero dependencies. Interface in English, Portuguese and Spanish (selector, saved preference, English by default).

## API
- `GET /api/health` → `{"ok":true,"agente":"ara1021","porta":10210}`
- `GET /api/demo`
- `POST /api/guide` with the JSON shape of `exemplo/day.json`

## Pruebas
```bash
make test
make check   # tests + deterministic grafico.svg diff + demo + example
```

## Privacidad
Local and private: binds only `127.0.0.1:10210`, no external network, no CDN, no telemetry.

## Límites honestos
Límites honestos: estimaciones educativas y locales a partir de los datos que usted aporta. No reemplaza a organismos oficiales de calidad del aire, orientación médica ni de emergencia. Los datos de la demo son ficticios y fijos (2026-12-17). Nada sale de su máquina.

## Licencia
MIT © 2026 allyxzs
