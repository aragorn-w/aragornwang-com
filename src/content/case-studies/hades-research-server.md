---
title: 'Hades: Self-Built Multi-GPU Research Server'
org: 'Personal project (self-funded)'
year: 2026
stack: ['Linux', 'CUDA', 'PyTorch', 'Multi-GPU']
public_code: false
---

**Problem.** All of my research experiments, including every meta-SAE training run, run on a multi-GPU server that I built myself: Hades.

**Approach.** In July 2026 I chose the parts, assembled the machine and set it up myself, and paid for it from my own savings. As built, it had a 32-core AMD Threadripper 7970X, five RTX 3090 GPUs (120 GB of VRAM), 128 GB of DDR5 RAM and about 8 TB of SSD storage.

**Outcome.** One of the five GPUs began corrupting data intermittently. I moved the card onto a known-good slot-and-riser assembly and onto known-good power cables, and the fault followed it each time, so the card itself was faulty; it came out of service on September 21, 2026. I then validated the remaining four cards with 80 GiB of pinned host-to-device round trips each, with zero mismatches, and a VRAM integrity pass over five test patterns. Hades has run on those four cards since.
