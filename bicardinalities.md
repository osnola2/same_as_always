# Bicardinalities and $\mathrm{Sym}(\gamma)$-Orbits of $S(\gamma, 2)$
### Permutation Invariance, Abstraction Principles, and Infinite Moody Profiles

**Companion Notes:** `STIRLING_INFINITE_CARDINALS.md`, `PAPER_3_ROADMAP.md`, `paper_rosenberg_stirling_p3/`, `paper_s5_sheffer/`.

---

## 1. The Path That Led Here

These notes record the chain of ideas that carried us from finite modal S5 hypercubes all the way to bicardinality on arbitrary ordinals:

1. **Finite S5 Hypercubes & Embeddings (Paper 1):** Drawing the Boolean hypercubes $A_1, A_2, A_3, A_4$ and mapping their S5-algebra embeddings $A_m \hookrightarrow A_n$ revealed that the $7$ embeddings $A_2 \hookrightarrow A_4$ split into $4$ unbalanced $(1{+}3)$ and $3$ balanced $(2{+}2)$ world partitions—the exact building blocks of Ratsa's $M_{24}^*$ and $M_{25}$.
2. **Stirling-Partition Duality (Paper 2):** Comparing Ratsa's S5 theorem with Rosenberg's completeness theorem for $P_k$ exposed Stirling numbers of the second kind $S(n, m)$ acting on opposite sides of Stone duality: equivalence clones $\mathcal{E}_k$ on truth values $E_k$ ($B_k - 2$) versus world-coalescing embeddings $A_m \hookrightarrow A_n$ on possible worlds $W_n$.
3. **Deeper Dive into $S(n, k)$:** Exploring Stirling numbers of the second kind surfaced their recurrence, falling-factorial change of basis, matrix inverse with first-kind cycle counts, and an unexpected genuine bosonic appearance in normal-ordering quantum oscillators: $(a^\dagger a)^n = \sum_{k=0}^n S(n,k)(a^\dagger)^k a^k$.
4. **Pushing $S(n, 2)$ to Infinity (`STIRLING_INFINITE_CARDINALS.md`):** Extending $S(n, 2) = 2^{n-1} - 1$ to $n = \omega$ and across all infinite cardinals $\kappa = \omega_\alpha$ turned $S(\kappa, 2)$ into the Continuum Function $2^\kappa$ (and flattened the entire row $S(\kappa, \lambda) = 2^\kappa$, including $S(\kappa, \kappa) = 2^\kappa$), opening three lenses: infinite Kripke frames $A_\kappa$, generalized Cantor cubes $2^\kappa$, and balanced-only quotients $\mathcal{P}(\kappa)/[\kappa]^{<\kappa}$.
5. **Modding Out by Permutations $\longrightarrow$ Bicardinality:** Recalling how many $\mathrm{Sym}(\gamma)$-orbits of $2$-block partitions exist for an arbitrary ordinal $\gamma$ led straight to **bicardinality**—the exact invariant classifying $\mathrm{Sym}(M)$-orbits on $\mathcal{P}(M)$ and collapsing the ZFC-independent continuum $2^{\aleph_\alpha}$ down to a ZFC-absolute well-ordered chain of order type $\omega + \alpha + 1$.

---

## 2. What Is Bicardinality?

Given a domain $M$, the **bicardinality** of a subset $X \subseteq M$ is the ordered pair of cardinals tracking both $X$ and its complement:
$$\mathrm{bicard}_M(X) \;=\; \bigl(|X|,\; |M \setminus X|\bigr).$$

Two subsets $X, Y \subseteq M$ are **bicardinally equivalent** iff
$$|X| = |Y| \qquad \text{and} \qquad |M \setminus X| = |M \setminus Y|.$$

### Key Properties
- **Exact characterization of $\mathrm{Sym}(M)$-orbits:**
  $$X \text{ and } Y \text{ have the same bicardinality} \iff \exists\, \pi \in \mathrm{Sym}(M)\text{ such that }\pi(X) = Y.$$
- **Why finite and infinite domains differ:**
  - On a **finite** set $M$ of size $n$, $|X| = |Y|$ automatically forces $|M \setminus X| = n - |X| = |M \setminus Y|$, so cardinality and bicardinality coincide.
  - On an **infinite** set $M$ (e.g. $M = \omega$), ordinary cardinality forgets the complement: $\omega$, $\omega \setminus \{0\}$, and $2\omega$ (the evens) all have cardinality $\aleph_0$, yet have distinct bicardinalities $(\aleph_0, 0)$, $(\aleph_0, 1)$, and $(\aleph_0, \aleph_0)$—so no permutation of $\omega$ maps one to another.
- **Role in Mathematical Logic & Abstraction Principles:** In neo-logicism and model-theoretic logic (Kit Fine's *The Limits of Abstraction*, Roy T. Cook, Sean Walsh, Sean Ebels-Duggan), bicardinality is the **finest permutation-invariant equivalence relation** on $\mathcal{P}(M)$. Every permutation-invariant unary abstraction principle (including Hume's Principle, $|X| = |Y|$) is a **coarsening of bicardinality**.
- **Role in Modal Logic S5 (Infinite Moody Profiles):** On the infinite S5 hypercube $A_\kappa = \mathcal{P}(\kappa)$, $\mathrm{Aut}(A_\kappa) = \mathrm{Sym}(\kappa)$. Thus the **bicardinality** $(|X|, |\kappa \setminus X|)$ is literally the **$1$-variable Moody profile** of $X \in A_\kappa$ (and for $m$ variables $(X_1, \dots, X_m) \in A_\kappa^m$, the $\mathrm{Sym}(\kappa)$-orbit is the $2^m$-tuple of cardinalities of all Venn/Boolean atoms!).

---

## 3. Counting $\mathrm{Sym}(\gamma)$-Orbits of $S(\gamma, 2)$ for Any Ordinal $\gamma$

Modding out $2$-block partitions $\{A, \gamma \setminus A\} \in S(\gamma, 2)$ by $\mathrm{Sym}(\gamma)$ classifies them precisely by **unordered bicardinality** $\{\mu, |\gamma|\}$ with $1 \le \mu \le |\gamma|$:

### Case 1 — Finite Ordinal $\gamma = n \ge 2$
$$\bigl|S(n, 2) / \mathrm{Sym}(n)\bigr| \;=\; \left\lfloor \frac{n}{2} \right\rfloor.$$
- $n = 2$: $1$ orbit ($\{1, 1\}$)
- $n = 3$: $1$ orbit ($\{1, 2\}$)
- $n = 4$: $2$ orbits ($\{1, 3\}$ unbalanced, $\{2, 2\}$ balanced)
- $n = 5$: $2$ orbits ($\{1, 4\}$, $\{2, 3\}$)
- $n = 6$: $3$ orbits ($\{1, 5\}$, $\{2, 4\}$, $\{3, 3\}$)

### Case 2 — Infinite Ordinal $\gamma$ with $|\gamma| = \aleph_\alpha$ ($\alpha \ge 0$ Arbitrary)
Every orbit is uniquely determined by its smaller block size
$$\mu \;\in\; \{1, 2, 3, \dots\} \cup \{\aleph_\beta : \beta \le \alpha\}.$$

- **Exact order type** (ordered by smaller block size $\mu$):
  $$\omega + \alpha + 1$$
  *(finite block sizes $1, 2, 3, \dots$, followed by $\aleph_0, \aleph_1, \dots, \aleph_\alpha$, culminating in the single balanced orbit $\{\aleph_\alpha, \aleph_\alpha\}$).*
- **Exact cardinality:**
  $$\bigl|S(\gamma, 2) / \mathrm{Sym}(\gamma)\bigr| \;=\; \aleph_0 + |\alpha| \;=\; \max(\aleph_0, |\alpha|).$$

| Ordinal / Cardinal $|\gamma|$ | Index $\alpha$ | Order Type of Orbits | Orbit Cardinality | Raw $S(\gamma, 2)$ |
| :--- | :--- | :--- | :--- | :--- |
| $\aleph_0 = \omega$ | $0$ | $\omega + 1$ | $\aleph_0$ | $2^{\aleph_0} = \mathfrak{c}$ |
| $\aleph_1 = \omega_1$ | $1$ | $\omega + 2$ | $\aleph_0$ | $2^{\aleph_1}$ |
| $\aleph_\omega$ | $\omega$ | $\omega \cdot 2 + 1$ | $\aleph_0$ | $2^{\aleph_\omega}$ |
| $\aleph_{\omega_1}$ | $\omega_1$ | $\omega_1 + 1$ | $\aleph_1$ | $2^{\aleph_{\omega_1}}$ |

*(For **ordered** subsets $\mathcal{P}(\gamma)/\mathrm{Sym}(\gamma)$, i.e. full ordered bicardinality $(|X|, |\gamma \setminus X|)$: finite $n$ gives $n+1$ orbits, while infinite $|\gamma| = \aleph_\alpha$ gives two symmetric wings $(\mu, \aleph_\alpha)$ and $(\aleph_\alpha, \mu)$ flanking the unique balanced midpoint $(\aleph_\alpha, \aleph_\alpha)$—still of cardinality $\aleph_0 + |\alpha|$.)*

---

## 4. The Punchline: ZFC Independence vs. ZFC Absoluteness

| Quantity on $|\gamma| = \aleph_\alpha$ | Value | ZFC Behavior |
| :--- | :--- | :--- |
| Raw $2$-partitions $S(\aleph_\alpha, 2)$ | $2^{\aleph_\alpha}$ | **Independent of ZFC** (Easton's theorem / GCH) |
| $\mathrm{Sym}$-orbits (unordered bicardinalities) | Order type $\omega + \alpha + 1$, size $\aleph_0 + |\alpha|$ | **100% absolute in ZFC** |

Even at $\aleph_\omega$, there are $2^{\aleph_\omega}$ distinct $2$-block partitions, yet **only countably many** ($\omega \cdot 2 + 1$) $\mathrm{Sym}$-orbits: almost all $2^{\aleph_\omega}$ partitions collapse into the single balanced bicardinality $\{\aleph_\omega, \aleph_\omega\}$.
