# Stirling Numbers $S(\kappa, 2)$ Across Infinite Cardinals & Ordinals
### Infinite Kripke Frames $A_\kappa$, Generalized Cantor Hypercubes $2^\kappa$, and Quotients $\mathcal{P}(\kappa)/[\kappa]^{<\kappa}$

**Context:** Auxiliary mathematical note extending the Stirling-partition duality of Paper 2 (`paper_rosenberg_stirling_p3/`) from finite $n$ ($S(n, 2) = 2^{n-1} - 1$) to $\omega = \omega_0$ and all infinite cardinals $\kappa = \omega_\alpha$ ($\omega_0, \omega_1, \omega_2, \dots$).

---

## 0. The Path That Led Here

This note captures a natural chain of questions that unfolded right after completing Paper 1 (`paper_s5_sheffer/`), Paper 2 (`paper_rosenberg_stirling_p3/`), and the Paper 3 roadmap (`PAPER_3_ROADMAP.md`):

1. **Finite S5 Hypercubes & Embeddings (Paper 1):** Drawing the Boolean hypercubes $A_1, A_2, A_3, A_4$ and mapping their S5-algebra embeddings $A_m \hookrightarrow A_n$ revealed that $A_2 \hookrightarrow A_4$ splits into $4$ unbalanced $(1{+}3)$ and $3$ balanced $(2{+}2)$ world partitions—the exact building blocks of Ratsa's $M_{24}^*$ and $M_{25}$.
2. **Stirling-Partition Duality (Paper 2):** Comparing Ratsa's S5 theorem with Rosenberg's completeness theorem for $P_k$ exposed Stirling numbers of the second kind $S(n, m)$ acting on opposite sides of Stone duality: equivalence clones $\mathcal{E}_k$ on truth values $E_k$ ($B_k - 2$) versus world-coalescing embeddings $A_m \hookrightarrow A_n$ on possible worlds $W_n$.
3. **Deeper Dive into $S(n, k)$:** Exploring Stirling numbers of the second kind brought up their recurrence, falling-factorial change of basis, matrix inverse with first-kind cycle counts, and an unexpected genuine bosonic appearance in normal-ordering quantum oscillators: $(a^\dagger a)^n = \sum_{k=0}^n S(n,k)(a^\dagger)^k a^k$.
4. **Pushing $S(n, 2)$ to Infinity ("All $\omega$'s"):** Asking what happens to $S(n, 2) = 2^{n-1} - 1$ at $n = \omega$ and across *all* infinite cardinals $\kappa = \omega_\alpha$ turned $S(\kappa, 2)$ into the Continuum Function $2^\kappa$ (and flattened the entire row $S(\kappa, \lambda) = 2^\kappa$, including $S(\kappa, \kappa) = 2^\kappa$), opening three lenses: infinite Kripke frames $A_\kappa$, generalized Cantor cubes $2^\kappa$, and balanced-only quotients $\mathcal{P}(\kappa)/[\kappa]^{<\kappa}$.
5. **Symmetries & Bicardinality:** Modding $S(\gamma, 2)$ out by $\mathrm{Sym}(\gamma)$ recalled the notion of **bicardinality** $(|X|, |M \setminus X|)$—the exact $\mathrm{Sym}(M)$-orbit invariant of neo-logicist abstraction principles (Fine, Cook, Walsh) and the $1$-variable Moody profile on $A_\kappa$—collapsing the wild, ZFC-independent $2^{\aleph_\alpha}$ partitions down to a completely ZFC-absolute chain of order type $\omega + \alpha + 1$ (cardinality $\aleph_0 + |\alpha|$).

---

## 1. $S(\kappa, 2)$ for All Infinite Cardinals $\kappa = \omega_\alpha$

Recall that for any finite $n \ge 2$, the number of $2$-block partitions of an $n$-element set is
$$S(n, 2) = 2^{n-1} - 1.$$

Now let $\kappa = \aleph_\alpha = \omega_\alpha$ be **any infinite cardinal** ($\omega_0, \omega_1, \omega_2, \dots$). A $2$-block partition of $\kappa$ is an unordered pair $\{A, \kappa \setminus A\}$ with $\emptyset \neq A \subsetneq \kappa$. Fixing $0 \in A$ breaks the $\mathbb{Z}_2$ swap symmetry and establishes a bijection with all proper subsets $B \subsetneq \kappa \setminus \{0\}$ (where $|\kappa \setminus \{0\}| = \kappa$):

$$S(\kappa, 2) \;=\; 2^\kappa - 1 \;=\; 2^\kappa.$$

### Surprise Compared to Finite $n$: The Entire Row Flattens!
For finite $n$, the row $S(n, 1), S(n, 2), \dots, S(n, n)$ rises to a peak and drops back to $S(n, n) = 1$.  
For any **infinite** cardinal $\kappa$, the entire row collapses to $2^\kappa$ for every $2 \le \lambda \le \kappa$:

| Block count $\lambda$ | Finite $n$ | Infinite $\kappa = \omega_\alpha$ |
| :--- | :--- | :--- |
| $\lambda = 1$ | $S(n, 1) = 1$ | $S(\kappa, 1) = 1$ |
| $\lambda = 2$ | $S(n, 2) = 2^{n-1} - 1$ | $S(\kappa, 2) = 2^\kappa$ |
| $2 \le \lambda < \kappa$ | $S(n, k)$ | $S(\kappa, \lambda) = 2^\kappa$ |
| $\lambda = \kappa$ | $S(n, n) = 1$ | **$S(\kappa, \kappa) = 2^\kappa$** *(not $1$!)* |
| Row sum (Bell) | $B_n = \sum_{k=1}^n S(n,k)$ | $B_\kappa = 2^\kappa$ |

*Why is $S(\kappa, \kappa) = 2^\kappa$ instead of $1$?* On an infinite set $\kappa$, a partition into $\kappa$ blocks does **not** have to consist solely of singletons: you can split $\kappa = X \sqcup Y$ with $|X| = |Y| = \kappa$, keep every element of $Y$ as a singleton ($\kappa$ blocks), and merge $X$ into one giant block (or partition $X$ in any of $2^\kappa$ ways).

---

## 2. Where Set Theory Gets Wild: $\kappa \mapsto S(\kappa, 2) = 2^\kappa$ Is the Continuum Function

As $\kappa$ ranges over **all infinite cardinals** ($\omega_0, \omega_1, \omega_2, \dots, \omega_\alpha, \dots$), the function
$$\omega_\alpha \;\longmapsto\; S(\omega_\alpha, 2) = 2^{\aleph_\alpha}$$
is literally the **Continuum Function** of ZFC set theory:

1. **Always obeys three ZFC laws:**
   - **Cantor's Theorem:** $S(\kappa, 2) = 2^\kappa > \kappa$.
   - **Monotonicity:** $\kappa_1 \le \kappa_2 \implies S(\kappa_1, 2) \le S(\kappa_2, 2)$.
   - **König's Theorem:** $\mathrm{cf}\bigl(S(\kappa, 2)\bigr) = \mathrm{cf}(2^\kappa) > \kappa$ (e.g., $S(\omega_0, 2)$ can *never* equal $\aleph_\omega$, since $\mathrm{cf}(\aleph_\omega) = \omega_0$).
2. **Under the Generalized Continuum Hypothesis (GCH):**
   $$S(\omega_\alpha, 2) = \aleph_{\alpha + 1} \qquad \text{for every ordinal } \alpha$$
   (so $S(\omega_0, 2) = \aleph_1$, $S(\omega_1, 2) = \aleph_2$, $S(\omega_\omega, 2) = \aleph_{\omega + 1}$, etc.).
3. **Without GCH — Regular vs. Singular Cardinals:**
   - **Regular cardinals ($\omega_0, \omega_1, \omega_2, \dots$):** By **Easton's Theorem (1970)**, *any* monotone function on regular cardinals satisfying König's cofinality bound is consistent with ZFC! For example, it is consistent that $S(\omega_0, 2) = S(\omega_1, 2) = \aleph_2$, or $S(\omega_0, 2) = \aleph_{17}$.
   - **Singular cardinals (e.g. $\aleph_\omega$):** ZFC imposes non-trivial hidden ceilings! For example, **Shelah's PCF Theorem** proves that if $S(\omega_n, 2) = 2^{\aleph_n} < \aleph_\omega$ for all finite $n$, then necessarily $S(\aleph_\omega, 2) = 2^{\aleph_\omega} < \aleph_{\omega_4}$.

---

## 3. Elaboration of the Three Structural Lenses

### Lens A — Infinite S5 Kripke Frames $A_\kappa = \mathcal{P}(\kappa)$
In finite S5 (Papers 1 & 2), $A_n = (\mathcal{P}(W_n), \land, \neg, \square)$ is the $n$-world S5 algebra, and $S(n, 2)$ counts the injective S5-algebra embeddings $A_2 \hookrightarrow A_n$ (up to swapping $\rho \leftrightarrow \sigma$).

For any infinite cardinal $\kappa$, let $W_\kappa = \kappa$ be the complete S5 Kripke frame on $\kappa$ worlds, with modal algebra $A_\kappa = (\mathcal{P}(\kappa), \land, \neg, \square)$ where $\square X = \kappa$ if $X = \kappa$ and $\square X = \emptyset$ otherwise:
- Every $2$-block partition $\{A, \kappa \setminus A\} \in S(\kappa, 2)$ defines an **injective S5-algebra embedding** $\phi : A_2 \hookrightarrow A_\kappa$ via $\phi(\rho) = A$, $\phi(\sigma) = \kappa \setminus A$, $\phi(0) = \emptyset$, $\phi(1) = \kappa$.
- Thus $S(\kappa, 2) = 2^\kappa$ counts the embedded $4$-element S5 squares inside the $\kappa$-dimensional hypercube $A_\kappa$.
- **Why Ratsa's Theorem (1983) Is So Remarkable:** Even though S5 admits the proper class of arbitrarily large algebras $\{A_\kappa\}_{\kappa \in \mathrm{Card}}$ (each containing $2^\kappa$ embedded copies of $A_2$), functional completeness in propositional S5 **collapses completely to finite $n \le 4$** ($A_1, A_2, A_3, A_4$). Every finitary S5 operation evaluated on $m$ inputs in $A_\kappa$ only ever sees at most $2^m$ atoms of the generated finite subalgebra—and Ratsa proved that $26$ relations on $A_1$–$A_4$ already control *all* of them.

---

### Lens B — Generalized Cantor Space $2^\kappa$ (Infinite-Dimensional Hypercubes)
Fixing $0 \in A$ identifies every $2$-partition $\{A, \kappa \setminus A\}$ with a binary indicator function $x \in \{0, 1\}^{\kappa \setminus \{0\}} \setminus \{\mathbf{1}\}$, giving a natural **topological space** for $S(\kappa, 2)$:

$$S(\kappa, 2) \;\cong_{\text{top}}\; 2^\kappa \setminus \{\mathbf{1}\} \;\cong_{\text{top}}\; \bigl(2^\kappa \setminus \{\mathbf{0}, \mathbf{1}\}\bigr) / \mathbb{Z}_2.$$

Here $2^\kappa = \prod_{\alpha < \kappa} \{0, 1\}$ with the product topology is the **generalized Cantor cube** (the $\kappa$-dimensional Boolean hypercube!):
- **At $\kappa = \omega_0$:** $2^{\omega_0}$ is the classical **Cantor set**—compact, Hausdorff, totally disconnected, and **metrizable**.
- **At uncountable $\kappa \ge \omega_1$:**
  - Still **compact, Hausdorff, and totally disconnected** (by Tychonoff's theorem).
  - **No longer metrizable** (topological weight is $\kappa > \aleph_0$, so points do not have countable neighborhood bases).
  - Still satisfies the **countable chain condition (ccc)** (every family of pairwise disjoint open sets is countable, for *every* $\kappa$!).
- **Dual Stone spaces (subtlety at infinite $\kappa$):**
  - The clopen algebra of the generalized Cantor space $2^\kappa$ is the **free Boolean algebra** $\mathrm{Fr}(\kappa)$ on $\kappa$ generators (size $\kappa$).
  - By contrast, the power-set algebra $A_\kappa = \mathcal{P}(\kappa)$ (size $2^\kappa$) has a vastly larger Stone space: the **Stone–Čech compactification $\beta\kappa$** (the space of all ultrafilters on $\kappa$, of cardinality $2^{2^\kappa}$!).

---

### Lens C — Block-Size Stratification & Quotient Algebras $\mathcal{P}(\kappa) / [\kappa]^{<\kappa}$
In Paper 1 & Paper 2, the $S(4, 2) = 7$ partitions of $W_4$ split into:
- **$4$ unbalanced $(1{+}3)$ partitions**, and
- **$3$ balanced $(2{+}2)$ partitions**, which formed Ratsa's $A_4$-relations $M_{24}^*$ (2 of 3) and $M_{25}$ (all 3).

For **any infinite cardinal $\kappa$**, the $2^\kappa$ partitions in $S(\kappa, 2)$ split along the exact same fault line:

1. **Unbalanced partitions ($\mu + \kappa$ with $1 \le \mu < \kappa$):** One block has strictly smaller cardinality $< \kappa$; the other has size $\kappa$.
   - Count: $\kappa^{<\kappa} = \sum_{\mu < \kappa} \kappa^\mu$.
   - For $\kappa = \omega_0$: only **countably many** ($\aleph_0$ finite/cofinite partitions).
   - For uncountable $\kappa$: e.g., at $\kappa = \omega_1$, the unbalanced partitions are the countable/co-countable splits, of size $\aleph_1^{\aleph_0} = 2^{\aleph_0}$ (which can be $< 2^{\aleph_1}$ under GCH, or equal to $2^{\aleph_1}$ in models where $2^{\aleph_0} = 2^{\aleph_1}$!).
2. **Balanced $(\kappa + \kappa)$ partitions:** *Both* blocks have full cardinality $\kappa$.
   - Count: **always $2^\kappa$**.
   - These are precisely the partitions that survive when you quotient $A_\kappa = \mathcal{P}(\kappa)$ by the **ideal of small subsets** $[\kappa]^{<\kappa} = \{X \subseteq \kappa : |X| < \kappa\}$:
     $$\mathcal{P}(\kappa) \big/ [\kappa]^{<\kappa}.$$
   - **Geometric meaning (Stone duality):** The Stone space of $\mathcal{P}(\kappa)/[\kappa]^{<\kappa}$ is the subspace $U(\kappa) \subseteq \beta\kappa \setminus \kappa$ of **uniform ultrafilters** on $\kappa$ (ultrafilters whose members all have full size $\kappa$). Every balanced $(\kappa + \kappa)$ partition corresponds to a non-trivial **clopen $2$-partition of $U(\kappa)$**.
   - At $\kappa = \omega_0$, $[\omega]^{<\omega} = \mathrm{Fin}$, so $\mathcal{P}(\omega)/\mathrm{Fin}$ is the clopen algebra of the Stone–Čech remainder $\beta\omega \setminus \omega$—an object whose automorphism group depends directly on set-theoretic axioms ($2^{2^{\aleph_0}}$ automorphisms under CH, versus only trivial automorphisms induced by bijections on cofinite sets under PFA!).

---

## 4. Bonus: What If "All $\omega$'s" Means *Ordinals* (Order-Sensitive Partitions)?

If we keep the well-ordering on an infinite ordinal $\alpha$ (e.g. $\omega, \omega+1, \omega\cdot 2, \omega^2, \omega^\omega, \omega_1, \dots$) rather than just its cardinality $|\alpha|$:

1. **Unordered set partitions:** Ignore order $\implies S(\alpha, 2) = 2^{|\alpha|}$.
2. **Convex / interval $2$-partitions (Dedekind cuts of $\alpha$):** Split $\alpha = [0, \beta) \cup [\beta, \alpha)$ with $0 < \beta < \alpha$. There are only **$|\alpha|$** such partitions (for $\alpha = \omega$, just $\aleph_0$ cuts instead of $2^{\aleph_0}$).
3. **Order-balanced $(\alpha + \alpha)$ partitions** (both blocks order-isomorphic to $\alpha$):
   > **Proposition.** *A non-zero ordinal $\alpha$ can be partitioned into two disjoint subsets each order-isomorphic to $\alpha$ if and only if $\alpha$ is a **limit ordinal**.*
   - **Proof ($\Rightarrow$):** If $\alpha = \beta + 1$ is a successor ordinal, its unique maximum element $\beta$ belongs to only one block; the other block lies inside the proper initial segment $\beta$, and no ordinal can be order-isomorphic to a subset of a proper initial segment of itself.
   - **Proof ($\Leftarrow$):** Every limit ordinal factors uniquely as $\alpha = \omega \cdot \delta$ ($\delta \ge 1$). Every element has the form $\omega \cdot \xi + n$ ($\xi < \delta, n < \omega$); placing even $n$ in $A$ and odd $n$ in $B$ gives $A \cong B \cong \omega \cdot \delta = \alpha$.

---

## 5. Bicardinality and $\mathrm{Sym}(\gamma)$-Orbits of $S(\gamma, 2)$

In mathematical logic and the theory of abstraction principles (Kit Fine, Roy Cook, Sean Walsh, Sean Ebels-Duggan), the **bicardinality** of a subset $X \subseteq M$ is the ordered pair of cardinals
$$\mathrm{bicard}_M(X) \;=\; \bigl(|X|,\; |M \setminus X|\bigr).$$
Two subsets $X, Y \subseteq M$ are **bicardinally equivalent** ($|X| = |Y|$ and $|M \setminus X| = |M \setminus Y|$) if and only if there is a permutation $\pi \in \mathrm{Sym}(M)$ with $\pi(X) = Y$. Thus bicardinality is the **finest permutation-invariant equivalence relation** on $\mathcal{P}(M)$ (and literally the $1$-variable infinite Moody profile on the S5 hypercube $A_\kappa = \mathcal{P}(\kappa)$).

### Exact Count of $\mathrm{Sym}(\gamma)$-Orbits of $S(\gamma, 2)$ for Arbitrary Ordinals $\gamma$
Modding out $2$-block partitions $\{A, \gamma \setminus A\} \in S(\gamma, 2)$ by $\mathrm{Sym}(\gamma)$ classifies them precisely by **unordered bicardinality** $\{\mu, |\gamma|\}$ ($1 \le \mu \le |\gamma|$):

1. **Finite ordinal $\gamma = n \ge 2$:**
   $$\bigl|S(n, 2) / \mathrm{Sym}(n)\bigr| \;=\; \left\lfloor \frac{n}{2} \right\rfloor$$
   *(e.g., $n = 4$ gives $\lfloor 4/2 \rfloor = 2$ orbits: $\{1, 3\}$ and the balanced $\{2, 2\}$).*

2. **Infinite ordinal $\gamma$ with $|\gamma| = \aleph_\alpha$ ($\alpha \ge 0$ an arbitrary ordinal):**
   The orbits are uniquely indexed by the smaller block size
   $$\mu \;\in\; \{1, 2, 3, \dots\} \cup \{\aleph_\beta : \beta \le \alpha\}.$$
   - **Exact order type** (ordered by $\mu$):
     $$\omega + \alpha + 1$$
     *(finite sizes $1, 2, 3, \dots$, then $\aleph_0, \aleph_1, \dots, \aleph_\alpha$, culminating in the single balanced orbit $\{\aleph_\alpha, \aleph_\alpha\}$).*
   - **Exact cardinality:**
     $$\bigl|S(\gamma, 2) / \mathrm{Sym}(\gamma)\bigr| \;=\; \aleph_0 + |\alpha| \;=\; \max(\aleph_0, |\alpha|).$$
   - *(For **ordered** subsets $\mathcal{P}(\gamma)/\mathrm{Sym}(\gamma)$, i.e. full ordered bicardinality $(|X|, |\gamma \setminus X|)$, finite $n$ gives $n+1$ orbits, while infinite $|\gamma| = \aleph_\alpha$ gives two symmetric wings $(\mu, \aleph_\alpha)$ and $(\aleph_\alpha, \mu)$ flanking the single balanced midpoint $(\aleph_\alpha, \aleph_\alpha)$, still of cardinality $\aleph_0 + |\alpha|$.)*

### Striking Contrast: Non-Absolute Raw Count vs. Absolute Symmetry Orbits
| Quantity on $|\gamma| = \aleph_\alpha$ | Value | ZFC Behavior |
| :--- | :--- | :--- |
| Raw $2$-partitions $S(\aleph_\alpha, 2)$ | $2^{\aleph_\alpha}$ | **Independent of ZFC** (Easton's theorem / GCH) |
| $\mathrm{Sym}$-orbits (unordered bicardinalities) | Order type $\omega + \alpha + 1$, size $\aleph_0 + |\alpha|$ | **100% absolute in ZFC** |

For example, even at the singular cardinal $\aleph_\omega$, there are $2^{\aleph_\omega}$ partitions in $S(\aleph_\omega, 2)$, yet **only countably many** ($\omega \cdot 2 + 1$) $\mathrm{Sym}$-orbits—almost all $2^{\aleph_\omega}$ partitions collapse into the single balanced bicardinality $\{\aleph_\omega, \aleph_\omega\}$.

---

## 6. Summary Map: Finite $A_4$ vs. Infinite $A_\kappa$

| Concept | Finite Hypercube $A_4$ ($n = 4$) | Infinite Hypercube $A_\kappa$ ($\kappa = \aleph_\alpha$) |
| :--- | :--- | :--- |
| Total $2$-partitions $S(n, 2)$ | $2^3 - 1 = 7$ | $2^\kappa$ (the Continuum Function) |
| $\mathrm{Sym}$-orbits (unordered bicardinalities) | $\lfloor 4/2 \rfloor = 2$ | Order type $\omega + \alpha + 1$, size $\aleph_0 + |\alpha|$ (ZFC-absolute) |
| Topological space | Discrete $7$-point set | Generalized Cantor cube $2^\kappa \setminus \{\mathbf{1}\}$ |
| Unbalanced splits | $4$ splits of shape $(1{+}3)$ | $\kappa^{<\kappa}$ splits of shape $(\mu + \kappa)$, $\mu < \kappa$ |
| Balanced splits | $3$ splits of shape $(2{+}2)$ (Ratsa's $M_{24}^*, M_{25}$) | $2^\kappa$ splits of shape $(\kappa + \kappa)$ |
| Quotient killing unbalanced splits | Balance-only core ($M_{25}$) | $\mathcal{P}(\kappa)/[\kappa]^{<\kappa}$ (clopen algebra of uniform ultrafilters $U(\kappa)$) |
| Embedded S5 squares $A_2 \hookrightarrow A_n$ | $7$ embeddings | $2^\kappa$ embeddings (yet S5 completeness collapses to $n \le 4$!) |
