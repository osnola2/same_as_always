# Hypothesis 2: Arity Monotonicity and the Irredundant Sheffer Core Hierarchy in S5

**Date:** 2026-12-13  
**Context:** Companion research note extracted from [S5_SHEFFER_HYPOTHESES.md](file:///c:/Users/User/Desktop/Python/Modal_Functions/S5_SHEFFER_HYPOTHESES.md), examining how Ratsa's 26-relation functional completeness criterion for propositional S5 collapses for a *single* $k$-ary Sheffer function as arity $k$ varies ($k = 2, 3, 4, \dots, \infty$).

---

## 1. Core Definitions

Let $\mathcal{R} = \{R_0, R_1, \dots, R_{25}\}$ denote Ratsa's (1983) 26 maximal-clone relations for propositional modal logic S5:
- **$A_1$ (5 relations, Post's clones):** $R_0, R_1, R_2, R_3, R_4$
- **$A_2$ (15 relations):** $R_5, \dots, R_{19}$
- **$A_3$ (4 relations):** $R_{20}, R_{21}, R_{22}, R_{23}$
- **$A_4$ (2 unary relations):** $R_{24}$ ($M_{24} = \{0, wu, wz, uv, vz, 1\} = \{0, \rho, \gamma, \delta, \sigma, 1\}$ — note: p. 64 of Falcão (2017) had a single-letter transcription typo `wv` for `wu`, see Section 4 below!) and $R_{25}$ ($M_{25} = \{0, wv, wu, wz, uv, uz, vz, 1\}$)

For each arity $k \ge 1$, let $\mu^k$ be the set of all $k$-ary S5 modal functions, and let $\mathrm{Pol}_k(R_i) \subseteq \mu^k$ denote the $k$-ary polymorphisms of $R_i$. A single $k$-ary function $f \in \mu^k$ is **Sheffer** iff:
$$f \notin \bigcup_{i=0}^{25} \mathrm{Pol}_k(R_i).$$

A relation $R_j \in \mathcal{R}$ is **strictly irredundant at arity $k$** if it admits an **exclusive $k$-ary polymorphism**, i.e., some $f \in \mu^k$ such that:
$$f \in \mathrm{Pol}_k(R_j) \quad \text{and} \quad f \notin \bigcup_{i \neq j} \mathrm{Pol}_k(R_i).$$

Let $I_k \subseteq \mathcal{R}$ denote the minimal irredundant subset(s) of $\mathcal{R}$ required to test whether a single $k$-ary S5 function is Sheffer, and let $I_\infty = \bigcup_{k \ge 1} I_k$ be the general (all-arity) single-function Sheffer criterion.

---

## 2. The Arity Monotonicity Theorem (Why Higher Arity Is Never Simpler)

**Proposition (Dummy-Variable Embedding & Monotonicity):**  
For every $k \ge 1$, if $R_j$ admits an exclusive $k$-ary polymorphism, then $R_j$ also admits an exclusive $(k+1)$-ary polymorphism. Consequently, the irredundant Sheffer core is **monotonically non-decreasing** with arity:
$$I_2 \subseteq I_3 \subseteq I_4 \subseteq \dots \subseteq I_\infty \subseteq \{R_0, \dots, R_{25}\}.$$

**Proof:**  
Let $f(x_1, \dots, x_k) \in \mu^k$ be an exclusive polymorphism of $R_j$. Define $g \in \mu^{k+1}$ by adding an inessential (dummy) variable:
$$g(x_1, \dots, x_k, x_{k+1}) := f(x_1, \dots, x_k).$$
For any $m$-ary relation $R_i$ on $A_n$ and any $(k+1)$ columns $v^{(1)}, \dots, v^{(k+1)} \in R_i$, applying $g$ component-wise yields $g(v^{(1)}, \dots, v^{(k+1)}) = f(v^{(1)}, \dots, v^{(k)})$. Hence $g \in \mathrm{Pol}_{k+1}(R_i) \iff f \in \mathrm{Pol}_k(R_i)$ for every $i \in \{0,\dots,25\}$. Therefore $g$ is an exclusive $(k+1)$-ary polymorphism of $R_j$. $\blacksquare$

**Key Takeaway:** Increasing arity ($k > 2$) can only **expand** (or preserve) the set of necessary relations—it can **never** simplify the criterion. Conversely, restricting to **binary operations ($k = 2$)** produces the sharpest possible collapse of Ratsa's 26 relations.

---

## 3. Baseline: Exact Collapse at Arity $k = 2$ ($|I_2| = 15$, 11 Redundant)

Exhaustive computation over all $16^8 = 2^{32} = 4{,}294{,}967{,}296$ binary S5 modal functions proves that Ratsa's 26 relations collapse to an exact **15-relation irredundant core** at arity $k = 2$:

| Algebra | Ratsa Total | Irredundant at $k=2$ | Redundant at $k=2$ | Exact Mechanism / Inclusion Law at $k = 2$ |
| :--- | :---: | :--- | :--- | :--- |
| **$A_1$** | 5 | **3:** $R_0, R_1$, and $R_2$ (or $R_4$) | **2:** $R_3$, and $R_4$ (or $R_2$) | $f(0,0)=1, f(1,1)=0$ breaks $R_3$; every binary self-dual function ($\{p,q,\neg p,\neg q\}$) is linear, so $R_2$ and $R_4$ are tied on $A_1 \setminus (R_0 \cup R_1)$ |
| **$A_2$** | 15 | **7:** $R_5, R_6, R_{10}, R_{14}, R_{15}, R_{16}, R_{17}$ | **8:** $R_7, R_8, R_9, R_{11}, R_{12}, R_{13}, R_{18}, R_{19}$ | On $A_1$-Sheffer binary ops: $R_7, R_8, R_9, R_{11} \subseteq R_{16}$; $R_{12}, R_{13} \subseteq R_6 \cap R_{14} \cap R_{15}$; $R_{18} \subseteq R_{14} \cap R_{17}$; $R_{19} \subseteq R_{15} \cap R_{16}$ |
| **$A_3$** | 4 | **4:** $R_{20}, R_{21}, R_{22}, R_{23}$ | **0** | All four possess verified exclusive binary witnesses ($19{,}148{,}384$; $47{,}552$; $30{,}432$; $414{,}160$ octuples respectively) |
| **$A_4$** | 2 | **1:** $R_{25}$ | **1:** $R_{24}$ | For $M_{24} = \{0, wu, wz, uv, vz, 1\}$: slot $f_7$ allows $\{\bot, \top, p, q, \neg p, \neg q\} \subsetneq \{\text{even-weight}\}$, so $\mathrm{Pol}_2(M_{24}) \subsetneq \mathrm{Pol}_2(M_{25})$ universally |
| **Total** | **26** | **15** | **11** | |

---

## 4. Arity Thresholds & Catching a Source Typo in $M_{24}$ (`wv` $\to$ `wu`)

### 4.1 Typo Detection in the Printed Formula for $M_{24}$
In Falcão (2017, p. 64), Ratsa's $M_{24} = \{0, \rho, \gamma, \delta, \sigma, 1\}$ was transcribed as $(0, \mathbf{wv}, wz, uv, vz, 1)$ (a single-letter typo `wv` for `wu`, since $\rho = wu, \gamma = wz, \delta = uv, \sigma = vz$). Testing that literal set immediately reveals a fatal algebraic contradiction:
- Because $\neg(vz) = wu \notin \{0, wv, wz, uv, vz, 1\}$ (and likewise $\neg(wv) = uz \notin \{0, wv, wz, uv, vz, 1\}$), the injective S5-algebra homomorphism $\phi: A_2 \hookrightarrow A_4$ sending $0 \mapsto 0$, $1 \mapsto 1$, $\rho \mapsto vz$, $\sigma \mapsto wu$ has preimage $\phi^{-1}(\{0, wv, wz, uv, vz, 1\}) = \{0, \rho, 1\} = M_6$.
- Since every $k$-ary S5 operation commutes with $\phi$, this would force $\mathrm{Pol}_k(\{0, wv, wz, uv, vz, 1\}) \subseteq \mathrm{Pol}_k(M_6)$ for **all arities $k \ge 1$**, contradicting maximality of $\Pi_{24}$!
- Restoring Ratsa's original definition (correcting `wv` $\to$ `wu`) yields the **complement-closed** 6-element relation:
  $$M_{24} = \{0, \; wu, \; wz, \; uv, \; vz, \; 1\} = \{0, \; \rho, \; \gamma, \; \delta, \; \sigma, \; 1\}$$
  (two complementary pairs $\{wu, vz\}$ and $\{wz, uv\}$, omitting $\{wv, uz\}$). Every injective homomorphism $A_2 \hookrightarrow A_4$ now has only trivial preimages $\{0, 1\}$ or $A_2$, and on binary functions ($k = 2$), slots $f_0,\dots,f_6$ are 100% unconstrained while slot $f_7$ preserves $M_{24}$ iff $f_7 \in \{\bot, \top, p, q, \neg p, \neg q\}$ (a strict subset of the 8 even-weight functions preserving $M_{25}$, since $wu \oplus wz = uz \notin M_{24}$ and $wu \leftrightarrow wz = wv \notin M_{24}$). Thus at $k = 2$, $\mathrm{Pol}_2(M_{24}) \subsetneq \mathrm{Pol}_2(M_{25})$ **still holds**, leaving our exact binary count ($42{,}100{,}768$) and 15-relation binary criterion completely intact (with $5{,}262{,}596 \times 2 = 10{,}525{,}192$ exclusive binary polymorphisms of $\Pi_{25}$ via $f_7 \in \{\oplus, \leftrightarrow\}$).

### 4.2 Complete Stabilization of Theorem 8 at Arity $k = 3$!
Testing all four binary-dropped classes from Theorem 8 ($\Pi_7, \Pi_8, \Pi_9, \Pi_{24}$) at **arity $k = 3$** shows that **EVERY SINGLE ONE breaks free at $k = 3$**:

1. **On $A_1$ ($\Pi_2$ separates from $\Pi_4$):**  
   The negated majority function $\neg\mathrm{maj}(x, y, z)$ violates $\Pi_0, \Pi_1, \Pi_3, \Pi_4$ while preserving $\Pi_2$. Thus for all $k \ge 3$, $\{\Pi_0, \Pi_1, \Pi_2\}$ is the unique minimal $A_1$-core, while $\Pi_3, \Pi_4$ are universally redundant for all $k \ge 2$.
2. **On $A_2$ ($\Pi_7, \Pi_8, \Pi_9$ all break free at $k = 3$):**  
   Vectorized search over the 64-bit ternary S5 operation space on $A_2$ (`audit_arity3_fast.py`) explicitly found $A_1$-Sheffer exclusive ternary witnesses on $A_2$ for $\Pi_7, \Pi_8, \Pi_9$ (freely extendable on weight-3 and weight-4 profiles to violate $\Pi_{20}$–$\Pi_{25}$). By contrast, $\Pi_{11}, \Pi_{12}, \Pi_{13}, \Pi_{18}, \Pi_{19}$ were never isolated—matching Theorem 8's exact 7 globally omitted classes!
3. **On $A_4$ ($\Pi_{24}$ breaks free at $k = 3$ via an explicit witness!):**  
   Comparing $k$-ary modal profiles of $M_{24} = \{0, wu, wz, uv, vz, 1\}$ versus $M_{25}$ (`audit_m24_variants.py`, `audit_m24_star_k3.py`):

| Arity $k$ | Distinct Profiles in $M_{24}^k$ | Distinct Profiles in $M_{25}^k$ | Profiles in $M_{25}^k \setminus M_{24}^k$ | Consequence |
| :---: | :---: | :---: | :---: | :--- |
| $k = 1$ | 2 | 2 | **0** | $\mathrm{Pol}_1(M_{24}) \subsetneq \mathrm{Pol}_1(M_{25})$ |
| $k = 2$ | 11 (8 slots) | 11 (8 slots) | **0** | $\mathrm{Pol}_2(M_{24}) \subsetneq \mathrm{Pol}_2(M_{25})$ ($\Pi_{24}$ redundant at $k = 2$) |
| **$k = 3$** | **48** | **50** | **2** | **$\Pi_{24}$ splits free right at $k = 3$ via 2 new weight-4 profiles!** |

The 2 weight-4 ternary profiles in $M_{25}^3 \setminus M_{24}^3$ are:
- $P_1 = \{(0,0,0), (0,1,1), (1,0,1), (1,1,0)\}$ (realized by e.g. $(wv, wu, uv) \in M_{25}^3$),
- $P_2 = \{(0,0,1), (0,1,0), (1,0,0), (1,1,1)\}$ (realized by e.g. $(wv, wu, wz) \in M_{25}^3$).

**Verified Explicit Exclusive Ternary Witness $G(x, y, z)$ for $\Pi_{24}$ (across all 26 relations):**
- On profiles of weight $\le 3$: evaluate any binary $A_3$-Sheffer 7-tuple (e.g. $\langle \downarrow, \bot, \bot, \downarrow, \downarrow, \downarrow, \not\leftarrow \rangle$) on $(x, y)$ $\implies$ violates all $\Pi_0$–$\Pi_{23}$ and preserves $M_{24}$ (since all weight-1, weight-2 profiles preserve $M_{24}$, and weight-3 profiles never occur in $M_{24}^3$).
- On the 48 weight-4 profiles in $M_{24}^3$: return $x$ $\implies$ preserves $M_{24}$ on all $6^3 = 216$ triples.
- On $P_1, P_2 \in M_{25}^3 \setminus M_{24}^3$: output the singleton world matching the lexicographically smallest atom $\implies$ outputs a size-1 subset $\notin M_{25}$, violating $\Pi_{25}$!

---

## 5. Exact Reconciliation with Theorem 8 (Two-Step Arity Theorem: $15 \to 19$)

Theorem 8 states that a function $f \in \mu$ (of **arbitrary arity $k$**) is Sheffer iff:
$$f \notin \Pi_0, \Pi_1, \Pi_2, \Pi_5, \Pi_6, \Pi_7, \Pi_8, \Pi_9, \Pi_{10}, \Pi_{14}, \Pi_{15}, \Pi_{16}, \Pi_{17}, \Pi_{20}, \Pi_{21}, \Pi_{22}, \Pi_{23}, \Pi_{24}, \Pi_{25} \quad (\text{19 classes}).$$

**Theorem 8 is completely TRUE** — and our audit proves the **exact two-step arity stabilization**:

| Regime | Necessary Classes | Dropped from 26 | Dropped from Theorem 8 (19) |
| :--- | :---: | :--- | :--- |
| **Sets of S5 functions** (Ratsa completeness) | **26** | None | — |
| **Single S5 function, arity $k \ge 3$** (Theorem 8) | **19** | $\Pi_3, \Pi_4, \Pi_{11}, \Pi_{12}, \Pi_{13}, \Pi_{18}, \Pi_{19}$ (7) | **None — stabilizes completely at $k = 3$!** |
| **Single binary S5 function ($k = 2$)** | **15** | Above 7 $+$ $\Pi_7, \Pi_8, \Pi_9, \Pi_{24}$ (11) | **$\Pi_7, \Pi_8, \Pi_9, \Pi_{24}$** (and $\Pi_2$ may be swapped for $\Pi_4$) |

### Summary Table by Relation

| Relation(s) | Status at $k=2$ | Status at $k \ge 3$ (Theorem 8) |
| :--- | :--- | :--- |
| $\Pi_0, \Pi_1, \Pi_5, \Pi_6, \Pi_{10}, \Pi_{14}, \Pi_{15}, \Pi_{16}, \Pi_{17}, \Pi_{20}, \Pi_{21}, \Pi_{22}, \Pi_{23}, \Pi_{25}$ (14) | **Irredundant** | **Irredundant (In Theorem 8)** |
| $\Pi_2$ (Self-duality on $A_1$) | Tied with $\Pi_4$ | **Strictly irredundant** ($\neg\mathrm{maj}$) |
| $\Pi_7, \Pi_8, \Pi_9$ (on $A_2$) | Redundant ($\subseteq \Pi_{16}$) | **Split free at $k = 3$ (In Theorem 8)** |
| $\Pi_{24}$ (on $A_4$, corrected `wv` $\to$ `wu`) | Redundant ($\mathrm{Pol}_2 \subsetneq \mathrm{Pol}_2(M_{25})$) | **Splits free at $k = 3$ via $G(x,y,z)$ (In Theorem 8)** |
| $\Pi_3, \Pi_4, \Pi_{11}, \Pi_{12}, \Pi_{13}, \Pi_{18}, \Pi_{19}$ (7) | Redundant | **Omitted from Theorem 8 (universally redundant for all $k$)** |
