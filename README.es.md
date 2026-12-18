# ARA 1605 — Acids and Bases Lab

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Mira cómo cambia el matraz: curvas de titulación con las aproximaciones etiquetadas.

## Qué hace

Simula la titulación de un ácido con una base fuerte: puntos de la curva de pH, volumen y pH de equivalencia, pH de semiequivalencia para ácidos débiles (donde pH = pKa) e indicador sugerido. Ácido fuerte + base fuerte es exacto (25 °C, Kw = 1,0e-14, actividades = concentraciones); los ácidos débiles (pasa `ka`) usan las aproximaciones clásicas — sqrt(Ka·C) al inicio, Henderson–Hasselbalch en el tampón, hidrólisis de la base conjugada en la equivalencia — y la salida lo dice explícitamente.

![Captura de la interfaz](assets/print.png)

![Gráfico generado por el propio código](assets/grafico.svg)

## Demo

```sh
./bin/ara1605 demo
./bin/ara1605 titrate exemplo/titulacao.json
```

La demo titula 25 mL de ácido acético 0,1 mol/L (Ka = 1,8e-5) con NaOH 0,1 mol/L: equivalencia en 25 mL con pH ≈ 8,7, pH de semiequivalencia ≈ 4,74 (= pKa), fenolftaleína sugerida.

## Cómo ejecutarlo

```sh
make test
make demo
make serve   # http://127.0.0.1:16050
```

The web interface is fully trilingual (English by default, Português and
Español in the EN/PT/ES selector; the choice is saved in localStorage).
A interface web é trilíngue completa (inglês padrão, português e espanhol no
seletor EN/PT/ES, preferência salva). La interfaz web es trilingüe completa
(inglés por defecto, portugués y español en el selector EN/PT/ES).

## API (solo local)

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | `{"ok":true,"agente":"ara1605","porta":16050}` |
| `GET /api/demo` | Deterministic offline demo (JSON) |
| `POST /api/titrate` | Main analysis (JSON in, JSON out) |

## Pruebas

```sh
make check
```

Tests cover the domain core, the three interface languages (same i18n keys in
EN/PT/ES, selector, linked READMEs) and the deterministic chart.

## Privacidad

Local-first: binds only to `127.0.0.1:16050`, standard library only, zero
dependencies, no external network, no CDN, no telemetry, no account.

## Límites honestos

Solo ácidos monopróticos, titulante base fuerte, 25 °C, sin coeficientes de actividad, sin efectos de carbonato/CO2, rangos de indicador típicos de libro. Las aproximaciones de ácido débil empeoran cerca de los límites entre regiones y en soluciones muy diluidas.

Simulador educativo, no es procedimiento de laboratorio: las titulaciones reales exigen EPP, material calibrado y supervisión docente/de laboratorio; nunca pruebes ni mezcles químicos desconocidos.

## Licencia

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
