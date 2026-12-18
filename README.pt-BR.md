# ARA 1605 — Acids and Bases Lab

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Veja o erlenmeyer mudar: curvas de titulação com as aproximações rotuladas.

## O que faz

Simula a titulação de um ácido com base forte: pontos da curva de pH, volume e pH de equivalência, pH de meia-equivalência para ácidos fracos (onde pH = pKa) e indicador sugerido. Ácido forte + base forte é exato (25 °C, Kw = 1,0e-14, atividades = concentrações); ácidos fracos (passe `ka`) usam as aproximações clássicas — sqrt(Ka·C) no início, Henderson–Hasselbalch no tampão, hidrólise da base conjugada na equivalência — e a saída diz isso explicitamente.

![Print da interface](assets/print.png)

![Gráfico gerado pelo próprio código](assets/grafico.svg)

## Demo

```sh
./bin/ara1605 demo
./bin/ara1605 titrate exemplo/titulacao.json
```

A demo titula 25 mL de ácido acético 0,1 mol/L (Ka = 1,8e-5) com NaOH 0,1 mol/L: equivalência em 25 mL com pH ≈ 8,7, pH de meia-equivalência ≈ 4,74 (= pKa), fenolftaleína sugerida.

## Como rodar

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

## API (somente local)

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | `{"ok":true,"agente":"ara1605","porta":16050}` |
| `GET /api/demo` | Deterministic offline demo (JSON) |
| `POST /api/titrate` | Main analysis (JSON in, JSON out) |

## Testes

```sh
make check
```

Tests cover the domain core, the three interface languages (same i18n keys in
EN/PT/ES, selector, linked READMEs) and the deterministic chart.

## Privacidade

Local-first: binds only to `127.0.0.1:16050`, standard library only, zero
dependencies, no external network, no CDN, no telemetry, no account.

## Limites honestos

Só ácidos monopróticos, titulante base forte, 25 °C, sem coeficientes de atividade, sem efeitos de carbonato/CO2, faixas de indicador são valores típicos de livro. As aproximações de ácido fraco pioram perto das fronteiras entre regiões e em soluções muito diluídas.

Simulador educacional, não é procedimento de laboratório: titulações reais exigem EPI, vidraria calibrada e supervisão de professor/laboratório; nunca prove nem misture químicos desconhecidos.

## Licença

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
