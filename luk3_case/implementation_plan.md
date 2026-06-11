# Implementation Plan: Adapting to Finite-Valued Łukasiewicz Logic (Ł₃)

This plan outlines the adaptation of our S5 modal function solver and interactive visualization platform to finite-valued Łukasiewicz logic, specifically the 3-valued Łukasiewicz logic ($Ł_3$) over the truth-value domain $V_3 = \{0, 1, 2\}$ (representing $0, \frac{1}{2}, 1$).

## User Review Required

> [!IMPORTANT]
> **Rosenberg Classification of Maximal Clones on $E_3$**
> In many-valued logic, a set of connectives is functionally complete (Sheffer) if and only if it does not preserve any of the maximal clones. For $E_3 = \{0, 1, 2\}$, there are exactly **17 maximal clones** (relations):
> 1. **Singletons (3 relations)**: $\{0\}$, $\{1\}$, $\{2\}$ (preservation of constants).
> 2. **Doubletons (3 relations)**: $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$ (preservation of doubleton subsets).
> 3. **Equivalence Relations (3 relations)**: Partitions $\{\{0, 1\}, \{2\}\}$, $\{\{0, 2\}, \{1\}\}$, $\{\{1, 2\}, \{0\}\}$.
> 4. **Central Relations (3 relations)**: Binary central relations with centers $\{0\}$, $\{1\}$, $\{2\}$.
> 5. **Partial Orders (3 relations)**: Linear orders isomorphic to $0 < 1 < 2$.
> 6. **Permutation/Self-Duality (1 relation)**: The 3-cycle $0 \to 1 \to 2 \to 0$.
> 7. **Affine/Linearity (1 relation)**: The quaternary relation $x + y = z + w \pmod 3$.
>
> We will implement all 17 maximal clones in Python and Javascript to verify functional completeness with absolute mathematical rigor.

## Open Questions

> [!NOTE]
> **Basic Connective Basis Selection**
> Should we represent the found Sheffer functions using the classical Łukasiewicz basis $\{\neg, \to\}$ or a more expressive set containing strong/weak conjunctions and disjunctions $\{\neg, \to, \otimes, \oplus, \land, \lor\}$? 
> We plan to support the full set $\{\neg, \to, \otimes, \oplus, \land, \lor\}$ to make the representation highly readable and intuitive.

---

## Proposed Changes

### 1. Mathematical Components (Python Solver)

#### [NEW] [basic_functions_luk3.py](file:///c:/Users/User/Desktop/Python/Modal_Functions/basic_functions/basic_functions_luk3.py)
Implements basic $Ł_3$ operations on domain $\{0, 1, 2\}$:
- Negation: $\neg x = 2 - x$
- Implication: $x \to y = \min(2, 2 - x + y)$
- Strong Disjunction: $x \oplus y = \min(2, x + y)$
- Strong Conjunction: $x \otimes y = \max(0, x + y - 2)$
- Weak Disjunction (Lattice Max): $x \lor y = \max(x, y)$
- Weak Conjunction (Lattice Min): $x \land y = \min(x, y)$
- Equivalence: $x \leftrightarrow y = (x \to y) \land (y \to x)$

#### [NEW] [matrices_luk3.py](file:///c:/Users/User/Desktop/Python/Modal_Functions/matrices/matrices_luk3.py)
Defines the 17 maximal clone relation matrices on $\{0, 1, 2\}$:
- Singleton and Doubleton subsets (1-ary relations).
- Equivalence, Central, and Order relations (2-ary relations).
- Permutation cycle (2-ary relation).
- Quaternary affine relation (4-ary relation, generated programmatically using a list comprehension).

#### [NEW] [sheffer_generator_luk3.py](file:///c:/Users/User/Desktop/Python/Modal_Functions/sheffer_generator_luk3.py)
- High-performance solver that searches through all $3^{3^2} = 3^9 = 19,683$ binary operations on $\{0, 1, 2\}$.
- Evaluates each function against the 17 maximal clones using our optimized `check_pol` polymorphism engine.
- Identifies and lists all Sheffer functions in $Ł_3$.

---

### 2. Interactive UI Components (P5.js Web App)

#### [NEW] [sketch_luk3.js](file:///c:/Users/User/Desktop/Python/Modal_Functions/luk3_visualization/sketch_luk3.js)
A custom, premium P5.js visualization engine for $Ł_3$ logic:
- **Bipartite Graph Drawing**: Displays a $3 \times 3$ bipartite graph with glowing nodes and colored edges representing any chosen binary operation over $\{0, 1, 2\}$.
- **Color Palette**:
  - `0`: Deep obsidian / Dark red glow
  - `1`: Electric neon yellow/amber
  - `2`: Radiant neon cyan/blue
- **Interactive Hover & Highlight**: Hovering over an edge shows the corresponding evaluation $(x, y) \to z$ and dynamically highlights all pairs in the relation matrices on the right column!
- **Relation Viewer**: Displays the 17 maximal clones of $E_3$ and visually highlights which ones are preserved or violated by the selected function (counter-polymorphism glow).

#### [NEW] [index.html](file:///c:/Users/User/Desktop/Python/Modal_Functions/luk3_visualization/index.html)
Hosting shell for the P5.js visualization.

---

## Verification Plan

### Automated Tests
1. **Polymorphism Engine Validation**: Verify that standard Łukasiewicz connectives ($\neg, \to$) preserve their known invariant clones (e.g., preservation of constant 2).
2. **Sheffer Search Verification**: Run `sheffer_generator_luk3.py` to count and verify the number of Sheffer functions in $Ł_3$.

### Manual Verification
1. Launch the new $Ł_3$ visualization tool inside a web browser and verify interactive edge hovering, relation group highlighting, and drop-down menu connectivity selection.
