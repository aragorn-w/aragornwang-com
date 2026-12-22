---
title: 'Hades: Self-Built Multi-GPU Research Server'
org: 'Personal project (self-funded)'
year: 2026
stack: ['Linux', 'CUDA', 'PyTorch', 'Multi-GPU']
public_code: false
---

**Problem.** I expected my research to need significant compute: experiments on large language models, run many times and finished in a reasonable amount of time. I also wanted full control over data privacy, compute capacity and customization, which rented third-party GPUs would not give me.

**Approach.** In July 2026 I chose the parts, assembled the machine and set it up myself, and paid for it from my own savings. As built, it had a 32-core AMD Threadripper 7970X, five RTX 3090 GPUs (120 GB of VRAM), 128 GB of DDR5 RAM and about 8 TB of SSD storage.

**Outcome.** Hades now runs all of my research experiments on hardware I control, with nothing rented: every training run for my sole-author meta-SAE paper, on SAEs from GPT-2 small up to Gemma 3 27B, ran on it. The training runs reported in the paper took about 376 GPU-hours, finished in about 106 hours of wall-clock time. Because I built and maintain it myself, I can also repair it. When one of the five GPUs began corrupting data intermittently, I moved the card onto a known-good slot-and-riser assembly and onto known-good power cables, and the fault followed it each time, so the card itself was faulty; it came out of service on September 21, 2026. I then validated the remaining four cards with 80 GiB of pinned host-to-device round trips each, with zero mismatches, and a VRAM integrity pass over five test patterns, and Hades has run on those four cards since.
