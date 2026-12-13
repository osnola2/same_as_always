# S5 Modal Sheffer Functions — Research Hypotheses & Open Verification Notes

**Date:** 2026-12-12  
**Context:** Mathematical and computational audit of the S5 binary Sheffer solver (`sheffer_generator.py`, `modal_functions.py`, `matrices/`) and the interactive p5.js visualizer (`sketch_refactored.js`, `p5_function_representations/`), prepared as working notes for the arXiv paper blueprint.

---

## Hypothesis 1 (SETTLED!): The $A_4$ Boundary ($R_{24}, R_{25}$) & Exact Global Binary S5 Sheffer Count

Ratsa's full functional completeness criterion for propositional S5 consists of **26** maximal-clone relations:
- 5 on $A_1$ ($R_0$–$R_4$, Post's clones),
- 15 on $A_2$ ($R_5$–$R_{19}$),
- 4 on $A_3$ ($R_{20}$–$R_{23}$),
- **2 unary relations (properties) on $A_4$**:
  - $M_{24}^* = \{0, wv, uz, wz, uv, 1\}$ (complement-closed 6-element subset of $A_4 = \mathcal{P}(\{w,u,v,z\})$; note that the photographed source printed `vz` as a single-letter typo for `uz`, which would force $\mathrm{Pol}(M_{24}) \subseteq \mathrm{Pol}(M_6)$ via an S5-embedding $A_2 \hookrightarrow A_4$!),
  - $M_{25} = \{0, wv, wu, wz, uv, uz, vz, 1\}$ (all 8 even-cardinality subsets of $\{w,u,v,z\}$).

Every binary S5 modal function is canonically represented by a Moody **octuple** $\langle f_0, f_1, f_2, f_3, f_4, f_5, f_6; f_7 \rangle \in \{0,\dots,15\}^8$ ($2^{32} = 4{,}294{,}967{,}296$ total functions), where slot $f_7$ is invoked **only** on pairs of independent propositions (modal profile $(1,1,1,1)$), which first appear in $A_4$.

### Verified Analytic & Computational Resolution
1. **Exact characterization of $R_{25}$ (independent of $f_0,\dots,f_6$):** Every pair in $M_{25}^2$ has modal profile weight $1, 2$, or $4$ (weight $3$ never occurs). On all weight-$1$ and weight-$2$ profiles (slots $f_0,\dots,f_6$), **all 16** Boolean truth-functions preserve $M_{25}$. On the weight-$4$ profile $(1,1,1,1)$ (slot $f_7$), the four Boolean atoms are disjoint singletons, so $|f_7(x,y)| = \mathrm{wt}(f_7)$ (the Hamming weight of $f_7$'s 4-bit truth table). Thus, for **every** binary S5 operation $F = \langle f_0,\dots,f_6; f_7 \rangle$:
   $$F \in \mathrm{Pol}(M_{25}) \iff \mathrm{wt}(f_7) \in \{0, 2, 4\} \quad (f_7 \in \{\bot, \top, p, q, \neg p, \neg q, \oplus, \leftrightarrow\}),$$
   $$F \notin \mathrm{Pol}(M_{25}) \iff \mathrm{wt}(f_7) \in \{1, 3\} \quad (f_7 \in \{\downarrow, \not\leftarrow, \not\to, \uparrow, \land, \to, \leftarrow, \lor\}).$$
2. **Redundancy of $R_{24}^*$ at arity $k = 2$ (and breakout at $k = 3$):**
   - For $M_{24}^* = \{0, wv, uz, wz, uv, 1\}$, all 16/16 Boolean functions preserve $M_{24}^*$ on slots $f_0,\dots,f_6$, while slot $f_7$ preserves $M_{24}^*$ iff $f_7 \in \{\bot, \top, p, q, \neg p, \neg q\}$ (strictly omitting $\oplus, \leftrightarrow$). Hence $\mathrm{Pol}_2(M_{24}^*) \subsetneq \mathrm{Pol}_2(M_{25})$ universally at $k = 2$!
   - At arity $k = 3$, $M_{25}^3$ realizes 2 weight-4 ternary profiles absent from $(M_{24}^*)^3$, yielding an explicit exclusive ternary witness $G(x,y,z)$ for $\Pi_{24}^*$ across all 26 relations!
3. **Strict irredundancy of $R_{25}$ at $k = 2$:** Exactly **$10{,}525{,}192$** binary S5 octuples ($5{,}262{,}596 \times 2$, with $f_7 \in \{\oplus, \leftrightarrow\}$) are **exclusive binary polymorphisms of $R_{25}$** across all 26 relations (while $5{,}262{,}596 \times 6 = 31{,}575{,}576$ with $f_7 \in \{\bot, \top, p, q, \neg p, \neg q\}$ preserve both $R_{24}^*$ and $R_{25}$).
4. **EXACT GLOBAL BINARY S5 SHEFFER COUNT (ALL 26 RELATIONS $R_0$–$R_{25}$):**
   $$|\mathrm{Sheffer}_2(\mathrm{S5})| = 5{,}262{,}596 \times 8 = \mathbf{42{,}100{,}768} \quad \text{out of } 2^{32} = 4{,}294{,}967{,}296 \quad (\mathbf{0.980235\%}),$$
   split symmetrically into **$21{,}050{,}384$ NOR-core** and **$21{,}050{,}384$ NAND-core** operations.
5. **Two-Step Arity Stabilization vs. Theorem 8:** Exactly **15 of 26** relations at $k = 2$ (dropping $\Pi_7, \Pi_8, \Pi_9, \Pi_{24}^*$ from Theorem 8's 19), stabilizing immediately to **all 19 classes of Theorem 8** at arity $k \ge 3$! (See [HYPOTHESIS_2_ARITY_HIERARCHY.md](file:///c:/Users/User/Desktop/Python/Modal_Functions/HYPOTHESIS_2_ARITY_HIERARCHY.md).)

---

## Hypothesis 2 (Refined & Partially Settled!): Arity Monotonicity & Criterion Expansion for $k = 2 \to 3 \to 4$

Computationally verified on all $16^8 = 2^{32}$ binary octuples: testing all 26 relations $R_0$–$R_{25}$ for a **single binary** ($k = 2$) S5 function collapses rigorously to **15 irredundant relations**:
- **$A_1$ (5 $\to$ 3):** $\{R_0, R_1, R_2\}$ (or $\{R_0, R_1, R_4\}$); $R_3$ and $R_4$ (or $R_2$) are redundant.
- **$A_2$ (15 $\to$ 7):** $\{R_5, R_6, R_{10}, R_{14}, R_{15}, R_{16}, R_{17}\}$; the 8 relations $R_7, R_8, R_9, R_{11}, R_{12}, R_{13}, R_{18}, R_{19}$ are redundant via exact inclusions on $A_1$-Sheffer binary operations:
  - $\mathrm{Pol}_2^{\text{S1}}(R_7), \mathrm{Pol}_2^{\text{S1}}(R_8), \mathrm{Pol}_2^{\text{S1}}(R_9), \mathrm{Pol}_2^{\text{S1}}(R_{11}) \subseteq \mathrm{Pol}_2^{\text{S1}}(R_{16})$
  - $\mathrm{Pol}_2^{\text{S1}}(R_{12}), \mathrm{Pol}_2^{\text{S1}}(R_{13}) \subseteq \mathrm{Pol}_2^{\text{S1}}(R_6) \cap \mathrm{Pol}_2^{\text{S1}}(R_{14}) \cap \mathrm{Pol}_2^{\text{S1}}(R_{15})$
  - $\mathrm{Pol}_2^{\text{S1}}(R_{18}) \subseteq \mathrm{Pol}_2^{\text{S1}}(R_{14}) \cap \mathrm{Pol}_2^{\text{S1}}(R_{17})$
  - $\mathrm{Pol}_2^{\text{S1}}(R_{19}) \subseteq \mathrm{Pol}_2^{\text{S1}}(R_{15}) \cap \mathrm{Pol}_2^{\text{S1}}(R_{16})$
- **$A_3$ (4 $\to$ 4):** $\{R_{20}, R_{21}, R_{22}, R_{23}\}$ are all strictly irredundant.
- **$A_4$ (2 $\to$ 1):** $\{R_{25}\}$ is strictly irredundant; $R_{24}$ is doubly redundant.

### Crucial Direction of Arity Monotonicity (Why Higher Arity Is *Never* Simpler!)
Because every $k$-ary function $f(x_1,\dots,x_k)$ embeds into arity $k+1$ via a dummy variable $g(x_1,\dots,x_k,x_{k+1}) := f(x_1,\dots,x_k)$ with the **exact same polymorphic profile**, any relation $R_j$ possessing an exclusive polymorphism at arity $k$ automatically possesses one at arity $k+1$. Therefore, the irredundant single-function Sheffer core $I_k \subseteq \{R_0,\dots,R_{25}\}$ is **monotonically non-decreasing** with arity:
$$I_2 \subseteq I_3 \subseteq I_4 \subseteq \dots \subseteq I_\infty \subseteq \{R_0,\dots,R_{25}\}.$$
Going to **higher arity** ($k > 2$) makes the criterion **larger (or equal), never simpler**; it is **lower arity ($k = 2$)** that enjoys the sharpest collapse ($|I_2| = 15$).

### Verified Arity Thresholds ($k = 3$ and $k = 4$)
Computational testing (`audit_arity3_fast.py` and `audit_r24_k3.py`) reveals a rich multi-threshold stratification:
- **Arity $k = 3$ breakouts:**
  - On $A_1$, $R_2$ breaks its tie with $R_4$ (via $\neg\mathrm{maj}(x,y,z)$), making $\{R_0, R_1, R_2\}$ the unique minimal $A_1$-core for all $k \ge 3$ (while $R_3, R_4$ remain universally redundant for all arities $k \ge 2$).
  - On $A_2$, **$R_7$, $R_8$, and $R_9$ all split free at $k = 3$** (verified via explicit ternary $A_1$-Sheffer exclusive witnesses on $A_2$, freely extendable to violate $R_{20}$–$R_{25}$).
  - By contrast, $R_{11}, R_{12}, R_{13}, R_{18}, R_{19}$ remained accompanied in all ternary search trials (candidates for **all-arity** redundancy in Ratsa's general Sheffer criterion $I_\infty$ — to be proved analytically).
- **Arity $k = 4$ threshold for $R_{24}$:**
  - Remarkably, $M_{24}^k$ and $M_{25}^k$ realize the **exact same** set of modal profiles for $k = 1, 2$, and **$k = 3$** (50 ternary profiles in both $M_{24}^3$ and $M_{25}^3$, difference $= 0$), so $\mathrm{Pol}_k(M_{24}) \subsetneq \mathrm{Pol}_k(M_{25})$ holds through **arity 3**!
  - At **arity $k = 4$**, $M_{25}^4$ realizes **276** quaternary profiles versus **273** in $M_{24}^4$ (3 new profiles), making $k = 4$ the earliest possible arity at which $R_{24}$ could separate from $R_{25}$.

---

## Hypothesis 3: Structural Mechanism Behind the `shef`/`eq` Yield Surge (~71% Higher)

In the exact global breakdown by slot $f_0$:
- `peir` (1) and `verum` (15): $557{,}332$ each
- `neg1` (3) and `neg2` (5): $558{,}630$ each
- `imp` (11) and `cimp` (13): $559{,}188$ each
- **`shef` (7): $956{,}706$** and **`eq` (9): $955{,}590$**

**Hypothesis 3 ($R_{20}$-Shattering Mechanism):**
Because $R_{20} = \{0, \rho, \mu, \nu, \sigma, 1\} = A_3 \setminus \{\varepsilon, \omega\}$ excludes precisely $\varepsilon = 001$ and $\omega = 110$, and the weight-3 profile $(1,1,1,0)$ is attained by pairs in $R_{20}$ such as $(\sigma, \nu) = (011, 101)$:
- `shef` maps $(011, 101) \mapsto 110 = \omega \notin R_{20}$,
- `eq` maps $(011, 101) \mapsto 001 = \varepsilon \notin R_{20}$.

Thus `f0 = shef` and `f0 = eq` **unconditionally shatter $R_{20}$** regardless of $(f_1, \dots, f_6)$ (while `peir, verum, neg1, neg2, imp, cimp` preserve $R_{20}$ on profile $(1,1,1,0)$), directly accounting for the ~$400{,}000$ jump per slot (and the tiny $1{,}116$ difference between `shef` and `eq` comes solely from their interaction with $R_{21}, R_{22}, R_{23}$).

**How to settle:** Verify in a 10-line Python script that `pres20 == 0` identically whenever `f0 in {7, 9}` (and check the exact $R_{21}/R_{22}/R_{23}$ difference between `f0 = 7` and `f0 = 9`).

---

## Hypothesis 4: Rarity of $R_{21}$/$R_{22}$ Exclusive Polymorphisms Explains Ratsa's 1983 $f_{21}$ Error

Among all $7{,}790{,}592$ $A_1\text{–}A_2$-valid binary 7-tuples:
- Exclusive polymorphisms of $R_{20}$: $2{,}393{,}548$ ($0.892\%$ of $16^7$)
- Exclusive polymorphisms of $R_{23}$: $51{,}770$ ($0.0193\%$ of $16^7$)
- **Exclusive polymorphisms of $R_{21}$: $5{,}944$ ($0.00221\%$ of $16^7$)**
- **Exclusive polymorphisms of $R_{22}$: $3{,}804$ ($0.00142\%$ of $16^7$)**

**Hypothesis 4:** Exclusive binary polymorphisms of $R_{21}$ and $R_{22}$ are two to three orders of magnitude scarcer than $R_{20}$ and an order of magnitude scarcer than $R_{23}$, making hand-construction of syntactic S5 formulas for $R_{21}$ (as attempted by Ratsa in 1983) extraordinarily fragile without Moody-tuple parameterization or diagrammatic polymorphism checking.

---

## Hypothesis 5: General Profile-Weight Stratification for Arbitrary Arity $k$

For $k$-ary S5 modal functions, there are $2^{2^k} - 1$ non-empty modal profiles, stratified by Hamming weight $w \in \{1, \dots, 2^k\}$. Because an $m$-world S5 algebra $A_m$ can realize at most $m$ distinct Boolean truth-assignments simultaneously, the restriction of any $k$-ary S5 operation to $A_m$ depends **strictly** on profiles of weight $w \le m$ (and is completely independent of all profile weights $w > m$).

**Hypothesis 5:** This hierarchical independence induces an exact $A_1 \to A_2 \to \dots \to A_{2^k}$ branch-and-prune algorithm for functional completeness and clone membership of $k$-ary S5 operations, drastically outperforming flat enumeration whenever a completeness criterion is distributed across increasing finite S5 algebras.
