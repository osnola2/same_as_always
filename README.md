# S5 Modal Functions, Stratified Sheffer Solver & Interactive Visualizer

## Overview
This repository hosts the algebraic solvers, research notes, interactive p5.js polymorphism visualizers, and two companion arXiv manuscripts (`paper_s5_sheffer/` and `paper_rosenberg_stirling_p3/`) investigating **binary Sheffer functions and arity-stratified completeness criteria** in **modal logic S5** and **three-valued logic $P_3$**.

Using profile-weight stratification across the finite S5 algebra chain $A_1 \subset A_2 \subset A_3 \subset A_4$, [sheffer_generator.py](sheffer_generator.py) exhaustively enumerates all **$2^{32} = 4{,}294{,}967{,}296$** binary S5 operations against Ratsa's 26 maximal clones ($R_0$–$R_{25}$) in **~20 seconds** on standard hardware.

---

## Headline Verified Results

| Stratification Stage | Search Space | Surviving Configurations | Runtime |
| :--- | ---: | ---: | ---: |
| **Stage 1 ($A_1$, Line)** — Post's 5 clones ($R_0$–$R_4$) | $16$ Boolean cores | **$2$** ($\downarrow$ NOR, $\uparrow$ NAND) | `< 0.001 s` |
| **Stage 2 ($A_2$, Square)** — Ratsa's 15 clones ($R_5$–$R_{19}$) | $8{,}192$ configs | **$1{,}902$** ($951$ each) | `0.77 s` |
| **Stage 3 ($A_3$, Cube)** — Ratsa's 4 clones ($R_{20}$–$R_{23}$) | $268{,}435{,}456$ 7-tuples | **$5{,}262{,}596$** ($2{,}631{,}298$ each) | `19.56 s` |
| **Stage 4 ($A_4$, 4-Cube)** — Ratsa's 2 clones ($R_{24}^*, R_{25}$) | $4{,}294{,}967{,}296$ octuples | **$42{,}100{,}768$** ($0.980235\%$) | `< 0.001 s` |

- **Exact Global Binary S5 Sheffer Count:** **$42{,}100{,}768$** out of $2^{32}$ ($21{,}050{,}384$ NOR-core + $21{,}050{,}384$ NAND-core).
- **Two-Step Arity Refinement of Theorem 8:** For *binary* ($k = 2$) S5 functions, Ratsa's 26 clones (and Theorem 8's 19-class all-arity Sheffer criterion) collapse strictly to **15 irredundant relations** (dropping $\Pi_7, \Pi_8, \Pi_9, \Pi_{24}^*$); all 4 break free at arity **$k = 3$**, where Theorem 8 stabilizes completely (see [HYPOTHESIS_2_ARITY_HIERARCHY.md](HYPOTHESIS_2_ARITY_HIERARCHY.md)).
- **Legacy Cross-Check:** Reproduces the original partial-box counts (`[0, 11482, 0, 11658]` for `f0 in 0..3`) with 100% exact fidelity.
- **Companion $P_3$ / Rosenberg Census (`paper_rosenberg_stirling_p3/`):** Exhaustively auditing all $3^9 = 19{,}683$ binary operations on $E_3$ against all **18** Rosenberg–Jablonskii maximal clones yields exactly **$3{,}774$** binary Sheffer functions ($19.1739\%$, including **$90$** of $729$ commutative ones) and confirms **zero binary arity gap** ($|I_2| = |I_\infty| = 10$ across Rousseau's core), in sharp contrast to S5's $19 \to 15$ binary collapse.

---

## Quick Start

```powershell
# Run the full 4-stage 26-relation global sweep (all 2^32 binary S5 functions, ~20s):
python sheffer_generator.py

# Verify 100% equivalence between all 26 clones and the 15-relation minimal binary core:
python sheffer_generator.py --compare-core15 --save-json s5_sheffer_summary.json
```

To launch the interactive bipartite-graph & polymorphism visualizer, open `p5_function_representations/index.html` in a browser (via a local static server).

---

## Key Repository Components

```text
Modal_Functions/
├── sheffer_generator.py              # 4-stage profile-weight stratified solver (all 26 clones)
├── modal_functions.py                # Moody octuple generators (rmodfun_1..rmodfun_4)
├── modal_profiles_v_2.py             # Cached modal profile evaluators (modpro_1..modpro_4)
├── pol_check.py                      # Universal-algebra polymorphism verifier
├── s5_sheffer_summary.json           # Verified global enumeration summary
├── S5_SHEFFER_HYPOTHESES.md          # Research hypotheses & verified resolutions
├── HYPOTHESIS_2_ARITY_HIERARCHY.md   # Exact arity hierarchy (k=2: 15 -> k>=3: 19)
├── basic_functions/                  # Bitwise Boolean connectives on A_1..A_4 (tau1..tau4)
├── matrices/                         # Ratsa's 26 relation matrices on A_1..A_4 (K_1..K_4)
├── p5_function_representations/      # Interactive S5 p5.js + Web Audio polymorphism explorer
├── luk3_visualization/               # Interactive P_3 / L_3 K_{3,3} bipartite-graph explorer
├── paper_s5_sheffer/                 # Paper 1: S5 Sheffer enumeration & arity collapse (14 pp.)
├── paper_rosenberg_stirling_p3/      # Paper 2: Stirling duality, Rosenberg/P_3 vs. S5 (8 pp.)
└── legacy_past/                      # Archived pre-refactoring solver scripts
```
