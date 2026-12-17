# ARA 1021 — Guia de Qualidade do Ar

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Ventilar, filtrar, exercitar, máscara — uma trilha prática de decisão para o ar de hoje.

## O que faz
Transforma um valor de IQA (com sensibilidade e atividade planejada) em quatro decisões práticas — ventilar, filtrar, exercício e máscara — cada uma com nível e motivo em linguagem simples.

## Exemplo (demo)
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

![Print da interface](assets/print.png)

## Gráfico gerado pelo próprio código
![grafico](assets/grafico.svg)

## Como rodar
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

## Testes
```bash
make test
make check   # tests + deterministic grafico.svg diff + demo + example
```

## Privacidade
Local and private: binds only `127.0.0.1:10210`, no external network, no CDN, no telemetry.

## Limites honestos
Limites honestos: estimativas educativas e locais a partir dos dados que você fornece. Não substitui órgãos oficiais de qualidade do ar, orientação médica ou de emergência. Dados da demo são fictícios e fixos (2026-12-17). Nada sai da sua máquina.

## Licença
MIT © 2026 allyxzs
