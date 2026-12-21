---
title: "Sustainable Linguistic Computing"
year: "2026"
order: 12
role: Research
stack: [Python, Ollama, Foundry Local, NVML, Apple Silicon]
tags: [slm, energy, benchmark, research]
summary: "Tools and results for measuring the energy use of small language models across hardware, languages and reasoning settings, with Thai as the test language."
cover: https://raw.githubusercontent.com/chrnthnkmutt/sustainable_linguistic_computing/main/Gemini_Generated_Image_a3eb54865d3cc41d.jpeg
repo: https://github.com/chrnthnkmutt/sustainable_linguistic_computing
---

Code and results behind the paper *Sustainable Linguistic Computing: An Exploratory Cross-Platform Energy Benchmark of a Small Language Model Using Thai as the Test Language*, presented at eNergetics 2026.

The repository runs reproducible inference benchmarks and exports every run to Excel, so models, hardware, languages and reasoning settings can be compared on the same footing.

## What it measures

- Inference duration, time to first token, generated tokens and throughput
- CPU and GPU utilisation, power and energy
- Net energy relative to an idle baseline
- Process and GPU memory, model placement and reasoning activity

## How it works

- `main.py` serves a model through the Foundry Local SDK; `main_ollama.py` uses Ollama's OpenAI-compatible API, local or remote.
- Monitors cover NVIDIA GPUs (NVML), Apple Silicon (IOReport via zeus-apple-silicon), Linux RAPL and the Windows Energy Meter.
- Thai and English prompt sets with reference answers; benchmarks for quantisation, reasoning budgets, CPU vs GPU and accuracy.

Results are comparative, not universal power ratings.
