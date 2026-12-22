---
company: 'Independent'
role: 'Machine Learning Researcher'
location: 'Denver, CO'
start: 2026-08-01
end: present
order: 0
tags:
  - 'Sparse Autoencoders'
  - 'Meta-SAEs'
  - 'Reproducibility'
  - 'Gemma 3'
---

Sole author of [On Meta-SAE Reproducibility: Seed Agreement Across Width and Model Size](/papers/metasae-width.pdf) (preprint, under review).

- Trained meta-SAEs on the sparse autoencoders of models from GPT-2 Small up to Gemma 3 27B, eight seeds for every setup, all on [Hades](/projects#case-studies), the multi-GPU server I built. Code: [github.com/aragorn-w/metasae-width](https://github.com/aragorn-w/metasae-width)
- Tested whether meta-SAE latents (sparse autoencoders trained on another SAE's decoder) recur across 8 training seeds, on GPT-2 Small and five Gemma Scope 2 SAEs for Gemma 3 from 270M to 27B, at widths from 1/4 to 1/128 of the parent.
- Found that the most reproducible width depends on model size: 1/4 is best for 270M and 1B, while 1/32 to 1/128 all beat 1/4 for 4B to 27B, with 1.8 to 3.3 times the recurring fraction.
- Judged agreement against noise twins (Gaussian rows matching the parent decoder's mean and covariance); without them, raw agreement picks the 270M model's worst width.
