# From Modal S5 Clones to Equivariant Quantum Circuits & Homomorphic Encryption
### Research Genesis & Study Roadmap for Paper 3

**Author:** Pedro Falcão  
**Date:** December 15, 2026  
**Companion Papers:**
- **Paper 1 (`paper_s5_sheffer/`):** *Exact Enumeration, Arity-Stratified Criterion Reduction, and Interactive Visualization of Binary Sheffer Functions in Modal Logic S5* (14 pp., committed at `5df834a`)
- **Paper 2 (`paper_rosenberg_stirling_p3/`):** *Stirling Partitions, Rosenberg's Maximal Clones, and Why Binary Sheffer Criteria Collapse in S5 but Not in $P_3$* (8 pp., committed at `0d3d1c4`)

---

## 1. How We Got Here: The Intellectual Arc

Paper 3 grew directly out of following a single unifying thread—**how symmetries constrain and stratify functional completeness**—through a sequence of discoveries, a productive reality check, and a structural breakthrough:

### Step 1 — Paper 1: Moody Stratification & Binary Collapse in Modal Logic S5
- Starting from Ratsa's (1983) classification of **26 maximal pre-complete clones** on the four finite Boolean hypercubes $A_1 \subset A_2 \subset A_3 \subset A_4$, we refactored the solver around **Moody truth-function octuples** and profile-weight stratification.
- Sweeping all $2^{32} = 4{,}294{,}967{,}296$ binary S5 functions in ~19 seconds revealed the exact count of **$42{,}100{,}768$ binary Sheffer functions** ($0.980235\%$) and a surprising **binary arity collapse**: Ratsa's 19-class all-arity Sheffer criterion (Theorem 8) collapses strictly to **15 classes** at binary arity $k=2$, then jumps back to all **19 classes** at ternary arity $k=3$ (including the complement-closed $M_{24}^*$ on the 4D hypercube $A_4$).
- Visualizing the hypercubes $A_1$–$A_4$ and their S5-algebra embeddings $A_m \hookrightarrow A_n$ made clear *why* the search space compressed so dramatically: S5 operations must commute with every world permutation ($\mathrm{Aut}(A_n) \cong S_n$) and every world-coalescing embedding.

### Step 2 — Paper 2: Rosenberg's Theorem, $P_3$, and Stirling-Partition Duality
- Comparing Ratsa's theorem to **Rosenberg's (1965/1970) completeness theorem** for $k$-valued logics $P_k$ exposed a **Stirling-partition duality**: Stirling numbers of the second kind $S(n, m)$ simultaneously count Rosenberg's equivalence clones $\mathcal{E}_k$ ($|\mathcal{E}_k| = B_k - 2$) on truth values $E_k$ and injective S5-algebra embeddings $A_m \hookrightarrow A_n$ on possible worlds $W_n$.
- Exhaustively auditing all $3^9 = 19{,}683$ binary operations of $P_3$ against all **18** Rosenberg–Jablonskii clones (including the ternary Słupecki relation $M_{18} = B_3$) yielded **$3{,}774$ binary Sheffer functions** ($90$ of $729$ commutative) and **zero binary arity gap** ($|I_2| = |I_\infty| = 10$, matching Rousseau's theorem immediately at $k=2$).
- **Key lesson:** World-coalescing *symmetry invariance* is the exact reason S5 exhibits a binary arity gap ($15 \to 19$) whereas unconstrained $P_3$ does not ($10 = 10$).

### Step 3 — A Creative Detour & Honest Filter
- Noticing the number **26** in Ratsa's S5 theorem prompted a bold curiosity check: *could Ratsa's 26 clones connect to the 26 critical dimensions of bosonic string theory?*
- Checking the underlying mechanisms ruled out a direct bridge: Ratsa's $26 = 5 + 12 + 7 + 2$ counts polymorphism clones on $A_1$–$A_4$, whereas bosonic string theory's $D = 26 = 2 + 24$ arises from Virasoro $bc$-ghost conformal anomaly cancellation ($c_{\mathrm{gh}} = -26$, $\zeta(-1) = -1/12$).
- Setting aside the numerical coincidence sharpened two genuinely valid geometric and algebraic instincts:
  1. **"Qubits look like inclinations on a hypercube"** — the $n$-qubit computational basis $\{|0\rangle, |1\rangle\}^{\otimes n}$ is literally the $n$-dimensional Boolean hypercube $A_n$, while quantum states and measurement contexts are continuous unitary "inclinations" of $A_n$ (Bloch sphere / Birkhoff–von Neumann orthomodular lattices / Schumacher–Westmoreland Modal Quantum Theory).
  2. **"Symmetries and polymorphisms are close friends"** — automorphisms $\mathrm{Aut}(R)$ are unary bijective polymorphisms, clones $\mathrm{Pol}(R)$ are higher-arity symmetries (Pol–Inv Galois duality), and centralizers of symmetry groups ($\mathcal{S}$ in Rosenberg, $S_n$ in Moody stratification) are polymorphism algebras.

### Step 4 — Qubit Architecture $\longrightarrow$ The Paper 3 Breakthrough
- Asking whether these clone-theoretic and symmetry ideas matter for **qubit architecture** surfaced four real touchpoints:
  1. **Native gate universality** ("quantum Sheffer theory") vs. classically simulable barriers (Clifford group $\leftrightarrow$ affine clone $\mathcal{L}$; local gates $\mathrm{SU}(2)^{\otimes n} \leftrightarrow$ Słupecki/essentially unary clone $M_{18}$; matchgates).
  2. **Reversible classical arity gap:** On 2 bits, every reversible gate is affine ($|\mathrm{AGL}(2,2)| = |S_4| = 24$), forcing a hard binary-to-ternary jump to Toffoli at $k=3$—mirroring S5's $k=2 \to k=3$ jump.
  3. **Fault-tolerant transversal gates & Eastin–Knill:** Transversal gates commute with code symmetries (polymorphism-like), trapping them inside a non-universal subgroup (typically Clifford) until magic-state injection or code switching breaks the barrier—just like adjoining $1$ to Ł$_3$ breaks $M_5 = \{0,2\}$.
  4. **Equivariant quantum circuits (EQCs):** Circuits deliberately restricted to the centralizer $C(G)$ of a symmetry group $G$.
- Combining **(4) Equivariant Quantum Circuits** with **Homomorphic Encryption** revealed the exact algebraic unifying thesis for **Paper 3**.

---

## 2. Core Thesis of Paper 3

**Working Theme:** *Centralizers, Normalizers, and Polymorphism Obstructions: Unifying Equivariant Quantum Circuits and Quantum Homomorphic Encryption*

Let a group $G$ act on an $n$-qubit Hilbert space $\mathcal{H} = (\mathbb{C}^2)^{\otimes n}$ via a unitary representation $R : G \to \mathrm{U}(\mathcal{H})$. Viewing $R(g)$ simultaneously as a **symmetry** (in equivariant quantum computing) and as an **encryption key / twirl** (in quantum homomorphic encryption, e.g. the Pauli Quantum One-Time Pad $X^a Z^b$) reveals a **three-tier algebraic ladder**:

| Algebraic Layer | Condition on Circuit $U$ | Equivariant QC Meaning | Homomorphic Encryption Meaning | Clone-Theory Analogue |
| :--- | :--- | :--- | :--- | :--- |
| **1. Centralizer $C(G)$** | $U R(g) = R(g) U$ | Strictly $G$-equivariant circuit | **Zero-key-update** homomorphic gate: $\mathrm{Enc}_g(U|\psi\rangle) = U\,\mathrm{Enc}_g(|\psi\rangle)$ | Centralizer / permutation-preserving clone ($\mathcal{S}$, e.g. $M_{16}$) |
| **2. Normalizer $N(G)$** | $U R(g) U^\dagger = R(\phi_U(g))$ | **Twisted-equivariant** (covariant) circuit | **Free linear key-update** gate: for $G = \mathcal{P}_n$ (Pauli group), $N(\mathcal{P}_n) = \mathcal{C}_n$ (**Clifford group**) | Affine / linear clone ($\mathcal{L}$, e.g. Post $L$, Rosenberg $M_{17}$) |
| **3. Beyond $N(G)$** | $U R(g) U^\dagger \notin R(G)$ | Symmetry-breaking gate (e.g., $T$ gate) | Key-dependent Clifford error ($T X T^\dagger \propto S X$); requires **encrypted gadgets / LWE** (QFHE) | Breaking the final pre-complete barrier to **Sheffer universality** |

### Three Structural Pillars to Formalize

1. **The Schur's-Lemma Privacy–Expressivity Trade-Off:**
   - Information-theoretic encryption of arbitrary states via $G$-twirling ($\frac{1}{|G|}\sum_{g \in G} R(g)\rho R(g)^\dagger = I/2^n$) requires $R$ to be **irreducible** (like the full Pauli group $\mathcal{P}_n$).
   - By **Schur's Lemma**, irreducibility forces the strict centralizer $C(G)$ to collapse to trivial global phases $\{e^{i\theta} I\}$—meaning **full encryption and non-trivial zero-key-update equivariant computation are mutually exclusive**.
   - Conversely, encrypting with a **reducible** group $G$ splits $\mathcal{H} \cong \bigoplus_\lambda (\mathcal{V}_\lambda \otimes \mathcal{M}_\lambda)$: every $G$-equivariant circuit $U \in C(G)$ executes homomorphically with **zero key update**, while leaking precisely the irrep label $\lambda$ (the $G$-invariants).

2. **Escaping Schur's Lemma via the Normalizer (Clifford QHE):**
   - Stepping from the centralizer $C(\mathcal{P}_n)$ to the normalizer $N(\mathcal{P}_n) = \mathcal{C}_n$ preserves full Pauli hiding while unlocking free homomorphic evaluation of the entire Clifford group via classical linear key updates $(a,b) \mapsto M_U(a,b)$.
   - Yet $N(\mathcal{P}_n)$ is still classically simulable (Gottesman–Knill), mirroring how linear/additively homomorphic classical schemes (Paillier, raw LWE) remain trapped inside the affine clone until bootstrapping or non-Clifford evaluation gadgets break out to universality.

3. **Pol–Inv Framing of Homomorphic Encryption:**
   - Any homomorphic encryption scheme satisfies $\mathrm{Dec}(\mathrm{Eval}_f(c_1,\dots,c_k)) = f(\mathrm{Dec}(c_1),\dots,\mathrm{Dec}(c_k))$, meaning $(f, \mathrm{Eval}_f)$ is literally a **polymorphism** of the decryption relation $R_{\mathrm{enc}} = \{(x, c) : \mathrm{Dec}(c) = x\}$.
   - This places classical FHE, Clifford/non-Clifford QHE, equivariant quantum circuits, and Post/Rosenberg/Ratsa clone hierarchies under one relational algebra roof.

---

## 3. Open Research Questions to Investigate

Before drafting Paper 3, these are the concrete questions worth studying and testing computationally:

1. **Quantitative Privacy vs. Expressivity for Reducible Groups $G$:**  
   For concrete groups acting on $n$ qubits (e.g., $S_n$ qubit permutations, $U(1)$ Hamming-weight conservation, cyclic subgroups, or Pauli subgroups $H \subsetneq \mathcal{P}_n$), what is the exact trade-off between **leaked classical information** (irrep entropy $H(\lambda)$) and **free equivariant expressivity** ($\dim C(G)$)?
2. **Generalized Clifford Groups ($N(G)$ for Non-Pauli $G$):**  
   If a client uses a non-Pauli encryption group $G$, what is its normalizer $N(G)$? When is $N(G)$ still classically simulable (like $\mathcal{C}_n$), and when does $N(G)$ already achieve quantum universality inside the isotypic blocks?
3. **Delegated / Private Equivariant QML:**  
   Can a client delegate a $G$-equivariant variational circuit to an untrusted server by combining a **partial $G$-twirl** (for zero-overhead equivariant layers) with **normalizer/QOTP masking** only on symmetry-breaking layers?
4. **Discrete / Finite-Field & Qutrit ($d=3$) Benchmarks:**  
   Can we build an exact small-$n$ Python simulator (2–4 qubits or 2–3 qutrits) computing $C(G)$, $N(G)$, irrep leakage, and gate-universality barriers explicitly—continuing the exact-verification style of Papers 1 and 2?

---

## 4. Curated Study Plan

### A. Equivariant Quantum Circuits & Representation Theory
- **Meyer et al. (2023):** *Exploiting Symmetry in Variational Quantum Machine Learning*, PRX Quantum 4, 010328.
- **Nguyen et al. (2024):** *Theory for Equivariant Quantum Neural Networks*, PRX Quantum 5, 020328.
- **Ragone et al. (2023/2024):** *Representation Theory for Geometric Quantum Machine Learning* (arXiv:2210.07980).

### B. Quantum Homomorphic Encryption (QOTP, Clifford Normalizer, Gadgets, QFHE)
- **Broadbent & Jeffery (2015):** *Quantum Homomorphic Encryption for Circuits of Low T-gate Complexity*, CRYPTO 2015 (LNCS 9216, pp. 609–629).
- **Dulek, Schaffner & Speelman (2016):** *Quantum Homomorphic Encryption for Polynomial-Sized Circuits*, CRYPTO 2016 (LNCS 9816, pp. 3–32).
- **Mahadev (2018 / 2020):** *Classical Homomorphic Encryption for Quantum Circuits*, FOCS 2018 / SIAM J. Comput. 2020.

### C. Gate Universality, Fault Tolerance & Clone-Theory Bridges
- **Eastin & Knill (2009):** *Restrictions on Transversal Encoded Quantum Gate Sets*, Phys. Rev. Lett. 102, 110502.
- **Sawicki & Karnas (2017):** *Universality of Single-Qudit Gates* / *Criteria for Universality of Quantum Gates*, Ann. Henri Poincaré / PRA.
- **Lau (2006):** *Function Algebras on Finite Sets* (Pol–Inv Galois theory, centralizers of monoids and permutation groups).
