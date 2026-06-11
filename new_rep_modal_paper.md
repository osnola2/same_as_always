# Summary: New Representations of Modal Functions

**Author:** Pedro Falcão  
**Core Objective:** The paper demonstrates how to represent any modal function (specifically those expressed in the propositional modal logic S5) as a tuple of standard truth-functions. It introduces an intuitive graphical representation of these modal functions by coloring the edges of complete bipartite graphs.

---

## 1. Boolean Operations & Graph Representations
The paper begins by representing simple Boolean operations on small structures, specifically $A_1$ (subsets of a 1-element set) and $A_2$ (subsets of a 2-element set).
* **Unary Boolean Operations:** Identity, negation, verum ($\top$), and falsum ($\bot$) are represented as directed graphs showing their action over $A_1$ and $A_2$.
* **Binary Boolean Operations:** The representation is generalized to binary operations by mapping the edges of a complete bipartite graph (where parts are copies of $A$) to elements of $A$. By coloring nodes and edges (e.g., white for 1, black for 0), these graphs effectively become visual truth tables.

## 2. Unary Modal Functions
The approach extends to modal functions using Massey's method of subtables (a propositional restriction of Kripke semantics). 
* **The 16 Unary Modal Functions:** In propositional S5 with a single variable, there are exactly 16 non-equivalent formulas. These correspond to the distribution of True/False values across three subtables: one representing **contingent** propositions (possibly true and possibly false) and two representing **rigid** propositions (always true or always false).
* **Moody Truth-Functions:** A unary modal function can be viewed as a pair of Boolean functions, $\langle f_1, f_2 \rangle$. The rule is simple: 
  * If the proposition $p$ is contingent, apply $f_1$.
  * If the proposition $p$ is rigid, apply $f_2$.
* **Visualizing on $A_2$:** The 16 unary modal operations on $A_2$ are visualized using colored nodes, associating gray colors (white/black) with rigid values (necessary/impossible) and colorful colors (green/yellow) with contingent values.

## 3. Binary Modal Functions
Binary modal functions are handled similarly but scale up to an octuple (8) of binary truth-functions.
* **Binary Modal Table:** This table is formed by juxtaposing complementary subtables, creating a sequence of 8 classical 2-ary truth tables.
* **Modal Profiles:** To determine which of the 8 truth-functions "acts" on a pair of propositions, the paper checks their **modal profile**. This profile is a sequence evaluating combinations of possibilities (e.g., $\Diamond(\pm p_1 \land \pm p_2)$).
* **Visualizing on $A_3$:** The operations are visualized as operations on $A_3$ (and $A_2$). Warm colors represent 2-element sets and cold colors represent 1-element sets. The bipartite graphs provide elegant visual properties for binary modal operators—for instance, the graph for implication ($p \to q$) clearly shows its asymmetry and boundary conditions, and the strict implication ($\square(p \to q)$) can be visually derived by painting non-white edges of the standard implication graph black.

---

## Conclusion
The paper bridges Graph Theory, Clone Theory, and Modal Logic by presenting a computer program (written in P5.js) that dynamically generates these bipartite graph colorations for any list of binary modal functions or octuples of truth-functions.
