# Summary: Visualizing Polymorphisms and Counter-Polymorphisms in S5 Modal Logic

**Author:** Pedro Falcão  
**Key Subject:** Clone Theory, S5 Modal Logic, Functional Completeness, Diagrammatic Proofs, and Sheffer Functions.

---

## Abstract & Core Thesis
The paper establishes a graphical (diagrammatic) method using complete bipartite graphs to determine whether a given modal operation is a **polymorphism** or **counter-polymorphism** of a given logical relation. 

Using this technique, the author identifies and refutes a significant mathematical error in M. F. Ratsa's foundational 1983 paper *"On functional completeness in the modal logic S5"*, which claimed that a specific formula $f_{21}$ was an *exclusive polymorphism* of the relation $R_{21}$. The author provides both the formal refutation (a counterexample) and constructs a correct alternative formula using **Moody truth-functions** (component-wise binary operations).

---

## 1. Mathematical Framework: Possible Worlds as Cubes
Modal S5 propositions are mapped to elements of structures $A_n$, which can be visualized as $n$-dimensional cubes or represented algebraically as binary bitstrings of length $n$:

| Structure | Interpretations & Worlds | Elements (Bitstring representation) |
| :--- | :--- | :--- |
| **$A_1$** (1 World) | Classical Propositional Logic | $0$ (`0`), $1$ (`1`) |
| **$A_2$** (2 Worlds) | 4 S5 Unary Propositions | $0$ (`00`), $\rho$ (`10`), $\sigma$ (`01`), $1$ (`11`) |
| **$A_3$** (3 Worlds) | 8 S5 Binary Worlds | $0$ (`000`), $\rho$ (`100`), $\mu$ (`010`), $\varepsilon$ (`001`), $\omega$ (`110`), $\nu$ (`101`), $\sigma$ (`011`), $1$ (`111`) |

### Boolean & Modal Operations on Bitstrings
For bitstrings $B = (b_1, \dots, b_n)$ and $S = (s_1, \dots, s_n)$:
* **Bitwise Conjunction ($B \land S$):** $(b_1 \land s_1, \dots, b_n \land s_n)$
* **Bitwise Negation ($\neg B$):** $(\neg b_1, \dots, \neg b_n)$
* **Necessity Operator ($\square B$):** $(1, \dots, 1)$ if $B = (1, \dots, 1)$, otherwise $(0, \dots, 0)$.

---

## 2. Polymorphisms and Clones
In universal algebra and clone theory, relations are used to characterize closed sets of operations (clones).

```mermaid
graph TD
    A[S5 Modal Clones] --> B[Polymorphisms: f preserves relation R]
    A --> C[Counter-Polymorphisms: f violates relation R]
    B --> D[Maximal Clones]
    D --> E[Post Clones on A1]
    D --> F[Ratsa Clones on A2 & A3]
```

### Definitions
1. **Polymorphism:** An $n$-ary operation $f$ preserves an $m$-ary relation $R$ if, for any $n$ tuples that satisfy $R$, applying $f$ component-wise across those tuples yields a new tuple that also satisfies $R$.
2. **Counter-Polymorphism:** If there is any set of tuples in $R$ which, under $f$, yields a tuple *not* in $R$, then $f$ is a counter-polymorphism of $R$ (written $f \notin Pol(R)$).
3. **Exclusive Polymorphism:** An operation $f$ is an *exclusive polymorphism* of a relation $R_i$ with respect to a completeness criterion $R^*$ if $f$ is a polymorphism of $R_i$ but a counter-polymorphism of all other relations $R_j \in R^* \setminus \{R_i\}$.

---

## 3. Ratsa's Relations (Functional Completeness Criterion)
Ratsa proved that a set of S5 modal operations is **functionally complete** if and only if it contains operations that fail to preserve (i.e., are counter-polymorphisms of) the following 26 relations:

### Classical Relations on $A_1$ (Post's Clones)
* $R_0 = \neg p$ (Preservation of 0)
* $R_1 = p$ (Preservation of 1)
* $R_2 = p \veebar q$ (Self-duality)
* $R_3 = p \to q$ (Monotonicity)
* $R_4 = (p \leftrightarrow q) \leftrightarrow (r \leftrightarrow s)$ (Linearity)

### Modal Relations on $A_2$
Formulated using Roderick Batchelor's notation for contingent/rigid profiles:
* $R_5 = \bigtriangledown^{-} p$ (Contingently false)
* $R_6 = \neg \bigtriangledown^{-} p$ (Not contingently false)
* $R_7 = \bigtriangledown p$ (Contingency)
* $R_{8} = \square(p \leftrightarrow \square q)$
* $R_{9} = \square(p \leftrightarrow \Diamond q)$
* $R_{10} = (\square p \land q) \lor (\neg \Diamond p \land \neg q)$
* $R_{11} = \square(p \leftrightarrow \square q) \lor \square(p \leftrightarrow \Diamond q)$
* $R_{12} = \square(p \leftrightarrow \square q) \lor \square(\neg p \leftrightarrow \Diamond q)$
* $R_{13} = \square(\neg p \leftrightarrow \square q) \lor \square(p \leftrightarrow \Diamond q)$
* $R_{14} = \square(\bigtriangledown^+ p \leftrightarrow \bigtriangledown^+ q)$
* $R_{15} = \triangle p \leftrightarrow \triangle q$ (Rigid-to-rigid equivalence)
* $R_{16} = (p \leftrightarrow q) \lor (\bigtriangledown p \leftrightarrow \bigtriangledown q)$
* $R_{17} = \triangle p \lor \triangle q$
* $R_{18} = \triangle p \land \triangle r \land ((p \leftrightarrow r) \lor \triangle q)$
* $R_{19} = \triangle p \land \triangle r \land ((p \leftrightarrow r) \lor \bigtriangledown q)$

### Modal Relations on $A_3$
Defined directly via matrices of satisfying tuples:
* $R_{20} = \{ 0, \rho, \mu, \nu, \sigma, 1 \}$
* $R_{21} = \{ \langle 0, 0 \rangle, \langle \rho, \sigma \rangle, \langle \mu, \sigma \rangle, \langle \varepsilon, \rho \rangle, \langle \omega, \rho \rangle, \langle \nu, \rho \rangle, \langle \sigma, 1 \rangle, \langle 1, 1 \rangle \}$
* $R_{22} = \{ \langle 0, 0 \rangle, \langle \rho, \rho \rangle, \langle \mu, \nu \rangle, \langle \varepsilon, \omega \rangle, \langle \omega, \varepsilon \rangle, \langle \nu, \mu \rangle, \langle \sigma, \sigma \rangle, \langle 1, 1 \rangle \}$
* $R_{23} = \{ \langle 0, 0 \rangle, \langle \rho, \sigma \rangle, \langle \mu, \omega \rangle, \langle \varepsilon, \nu \rangle, \langle \omega, \mu \rangle, \langle \nu, \varepsilon \rangle, \langle \sigma, \rho \rangle, \langle 1, 1 \rangle \}$

---

## 4. Refutation of Ratsa's Claim
Ratsa claimed that the formula $f_{21}$ defined below is an exclusive polymorphism of $R_{21}$:
$$f_{21} = (V(p, q) \to ((p \to q) \land \neg \square q)) \land (((p \leftrightarrow S(p, q)) \land (q \to S(p, q))) \lor V(p, q))$$

### The Formal Counterexample
Falcão refutes this by showing that $f_{21}$ is **not** a polymorphism of $R_{21}$. 
The tuples $\langle \rho, \sigma \rangle$ and $\langle \mu, \sigma \rangle$ satisfy the relation $R_{21}$. If $f_{21}$ were a polymorphism, applying it row-wise to these tuples should yield a tuple that also satisfies $R_{21}$.

Evaluating $f_{21}$ row-wise on these inputs:
1. **Row 1:** $f_{21}(\rho, \mu) = \varepsilon$
2. **Row 2:** $f_{21}(\sigma, \sigma) = 1$

This yields the output tuple $\langle \varepsilon, 1 \rangle$. However:
$$\langle \varepsilon, 1 \rangle \notin R_{21}$$

> [!WARNING]
> **Conclusion of Refutation:** Because applying $f_{21}$ row-wise to elements of $R_{21}$ yields the tuple $\langle \varepsilon, 1 \rangle$, which is not in $R_{21}$, the operation $f_{21}$ is a **counter-polymorphism** of $R_{21}$. Thus, Ratsa's claim that $f_{21}$ is an exclusive polymorphism of $R_{21}$ is refuted (as it is not even a standard polymorphism).

---

## 5. The Correct Alternative: Moody Truth-Functions
To replace the faulty $f_{21}$, Falcão uses **Moody truth-functions**. Since S5 propositions on $A_3$ have 8 possible values, their semantic combinations depend on the **modal profile** of the pairs of inputs.

The author successfully proves that the S5 modal operation represented by the Moody truth-function octuple (7-tuple on $A_3$):
$$\langle \top, \land, \leftrightarrow, \uparrow, \land, \downarrow, \to \rangle$$
constitutes a **correct, mathematically sound exclusive polymorphism of $R_{21}$**.

This operation:
1. Preserves the relation $R_{21}$ under all component-wise evaluations.
2. Violates all other relations in Ratsa's functional completeness criterion, fulfilling the requirement of clone theory.
