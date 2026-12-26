---
layout: default
permalink: /
author_profile: true
---

I am **Hongyu Gu** (顾泓宇), an undergraduate in Applied Mathematics at the School of the Gifted Young, [University of Science and Technology of China](https://en.ustc.edu.cn/) (USTC). I study nonlinear PDEs, inverse problems, scientific machine learning, and the mathematical foundations of AI.
{: .intro}

I am an algorithm intern on the [Sciencepedia team at DP Technology](#internships). I have also worked with Prof. [Jun Zou](https://research.cuhk.edu.hk/en/persons/jun-zou/) at [The Chinese University of Hong Kong (CUHK)](#cuhk) on conductivity imaging and with Prof. [George Karniadakis](https://appliedmath.brown.edu/people/george-em-karniadakis) at [Brown University](#brown) on neural operators for turbulent flows.
{: .intro}

## <span aria-hidden="true">🔥</span> News
{: #news}

- <span class="date">2026.12</span> Our papers on [reasoning in Transformers](https://arxiv.org/abs/2609.13747) and the [Large Knowledge Model](https://arxiv.org/abs/2609.27297) were accepted at **ICLR 2027**.
- <span class="date">2026.12</span> My paper on [the transverse instability of Townes line solitons](https://doi.org/10.1016/j.physleta.2026.132197) appeared in *Physics Letters A*.
- <span class="date">2026.11</span> Our work on [graph collaborative filtering](https://arxiv.org/abs/2612.09108) was accepted at **AAAI 2027**.
- <span class="date">2026.10</span> My paper on [a sharp stability threshold for solitary waves](https://doi.org/10.1111/sapm.70330) appeared in *Studies in Applied Mathematics*.
- <span class="date">2026.06</span> I joined the [CRUNCH Group at Brown University](#brown) as a summer research assistant.
- <span class="date">2026.04</span> I started working with [Prof. Jun Zou at CUHK](#cuhk) on inverse problems for PDEs.
- <span class="date">2026.02</span> I joined [DP Technology](#internships) as an algorithm intern on the Sciencepedia team.

## <span aria-hidden="true">📝</span> Publications
{: #publications}

{% if site.data.publications.published.size > 0 %}
{% include publications.html papers=site.data.publications.published %}
{% endif %}

{% if site.data.publications.manuscripts.size > 0 %}
### Manuscripts

{% include publications.html papers=site.data.publications.manuscripts %}
{% endif %}

## <span aria-hidden="true">🔬</span> Research Experience
{: #experience}

### The Chinese University of Hong Kong (CUHK)
{: #cuhk}

**Research Assistant** · Prof. [Jun Zou](https://research.cuhk.edu.hk/en/persons/jun-zou/) · Apr – Dec 2026

- I built and maintained [IDSM-easy-to-begin](https://github.com/atom525/IDSM-easy-to-begin), an open-source toolkit for reconstructing electrical conductivity inside a domain from measurements on its boundary.
- I implemented the direct sampling method (DSM) and its iterative variant (IDSM) so that both solvers could be tested on the same simulated boundary data.
- I also investigated how Transformers can learn the map from boundary measurements to conductivity fields.

### Brown University · CRUNCH Group
{: #brown}

**Research Assistant** · Prof. [George Karniadakis](https://appliedmath.brown.edu/people/george-em-karniadakis) · Jun – Sep 2026

- I generated paired simulations of Kolmogorov flow at several viscosities. Each pair shared initial conditions, with three snapshots on a 64 × 64 grid and twelve on a 256 × 256 grid.
- I adapted DeepOMamba to test two ways of using coarse trajectories to predict fine-scale flow. One model learned a correction to a coarse prediction, while the other learned both resolutions jointly.
- I added uncertainty estimates to assess where the forecasts were reliable.

### Selected Research Projects
{: #projects}

- **[Stability of nonlinear Schrödinger solitary waves](https://doi.org/10.1111/sapm.70330)** · Sole author · Oct 2025 – Sep 2026<br>
  I proved a sharp condition on the nonlinear exponents that guarantees orbital stability at every positive frequency, including the threshold case. Beyond the threshold, I constructed open sets of parameters that give rise to instability.
- **[Transverse instability of Townes line solitons](https://doi.org/10.1016/j.physleta.2026.132197)** · Sole author · Dec 2025 – Aug 2026<br>
  I constructed a Jordan chain of length four and used it to show that the growth rate of long-wave perturbations scales with the square root of the transverse wave number.
- **[Cumulative superposition in Transformers](https://arxiv.org/abs/2609.13747)** · First author · Apr – Sep 2026<br>
  I studied which intermediate results a Transformer should retain for later queries. For queries of bounded concentration, I proved that weighting all previously reached states equally minimizes the worst-case latent width needed for reliable reasoning.
- **[Graph collaborative filtering with EQUIP](https://arxiv.org/abs/2612.09108)** · Co-first author · Dec 2025 – Jun 2026<br>
  We studied how graph propagation affects optimization and ranking. Replacing the propagation operator in LightGCN with EQUIP improved MRR@10 by 25–36% across four datasets.

## <span aria-hidden="true">💻</span> Internships
{: #internships}

### DP Technology · Sciencepedia Team
{: #dp-technology}

**Algorithm Intern** · Feb 2026 – Present

- As a core developer of [Gaia](https://github.com/SiliconEinstein/Gaia) and Gaia-Discovery, I co-designed a domain-specific language for expressing scientific hypotheses and the evidence connecting them.
- I implemented belief propagation on causal graphs and used Bayesian models to update the probabilities of competing hypotheses as new evidence arrived.
- I linked scientific literature to structured knowledge for the [Large Knowledge Model](https://arxiv.org/abs/2609.27297) and co-authored the paper accepted at ICLR 2027. I also explored automated mathematical discovery in Lean 4.

## <span aria-hidden="true">🎖️</span> Honors and Awards
{: #honors-and-awards}

- <span class="date">2026</span> **Gold Medal**, Kaggle CSIRO Image2Biomass Prediction (16th of 3,802).
- <span class="date">2026</span> **Silver Medal**, Kaggle NVIDIA Nemotron Model Reasoning Challenge (65th of 4,354).
- <span class="date">2025</span> **First Prize**, Chinese Mathematics Competition (top 5%).
- <span class="date">2025</span> **National Second Prize**, China Undergraduate Mathematical Contest in Modeling (top 1.9%).
- <span class="date">2024</span> Outstanding Student Scholarship, USTC.

## <span aria-hidden="true">📖</span> Education
{: #education}

- <span class="date">Sep 2023 – Present</span> **University of Science and Technology of China**, School of the Gifted Young.<br>
  B.S. in Applied Mathematics, expected July 2027.

## <span aria-hidden="true">📚</span> Study Materials
{: #study-materials}

I keep a [collection of study materials in Chinese]({{ site.author.notes }}), organized by subject.

- [Analysis and partial differential equations]({{ site.author.notes }}categories/math-analysis/)
- [Geometry and topology]({{ site.author.notes }}categories/math-geometry/)
- [Probability and stochastic processes]({{ site.author.notes }}categories/math-probability/)
- [Physics]({{ site.author.notes }}categories/physics/) and [computer science]({{ site.author.notes }}categories/ai-cs/)
