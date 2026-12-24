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

How much energy does a small language model use to answer a Thai prompt? The benchmark records energy alongside response time and output length, so a faster response can be evaluated alongside the energy it took to generate. The Thai and English prompt sets include reference answers for selected accuracy checks. The same tooling supports comparisons across quantization settings, reasoning budgets, and CPU- and GPU-backed runs.

## How a benchmark run works

Choose a prompt set, model, and reasoning setting, then run inference through Foundry Local (`main.py`) or Ollama (`main_ollama.py`). A warm-up request can run before the measured trials to keep the cost of loading the model out of the comparison. The script records an idle baseline and collects hardware measurements during repeated inference runs.

```mermaid
flowchart TD
    accTitle: Small language model energy benchmark workflow
    accDescr: Configure the experiment, optionally warm up the model, measure idle power, and log inference and hardware measurements before exporting an Excel report.
    setup[Choose prompts, model, and runtime] --> warmup[Optional warm-up request]
    warmup --> idle[Measure idle baseline]
    idle --> run[Run repeated inference trials]
    run --> timing[Record timing and token counts]
    run --> hardware[Sample hardware and energy]
    timing --> report[Export the Excel report]
    hardware --> report
```

## Reading the measurements

- **Responsiveness.** Time to first token captures how soon the stream starts, while total inference time and throughput describe the full response. The first streamed token can be a reasoning token. Foundry Local counts stream chunks, while Ollama provides completion-token counts in its response metadata.
- **Energy and resource use.** The report records utilization, memory, power, and energy where the platform exposes those measurements. Net energy estimates how much was used above the idle baseline over the same duration. The monitors use NVML on NVIDIA GPUs, IOReport on Apple Silicon, and RAPL or the Windows Energy Meter where available for CPUs.
- **Run-to-run variation.** The Excel report contains a summary per run, time-series samples for charting, session statistics, and environment details. Those details help explain missing measurements and differences between runs.

For a meaningful CPU–GPU comparison, confirm where the runtime actually runs the model. Selecting a device in the benchmark controls which hardware it monitors. For a remote Ollama endpoint, those monitors describe the machine running the benchmark script. Read the results as comparisons under the recorded conditions, with the hardware, model configuration, and measurement method in view.

The repository includes setup guides, prompts, and commands for reproducing the experiments. [Sustainable Linguistic Computing on GitHub](https://github.com/chrnthnkmutt/sustainable_linguistic_computing)
