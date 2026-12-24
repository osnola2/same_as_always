# Research TODO & Ideas Note

Running list of follow-ups, visual experiments, and paper polish items across the S5 modal-functions project.

---

## 1. Visual / Geometric Experiment: Petrie-Polygon Projection of $A_4$
- [ ] **Plot the Coxeter-plane (Petrie) projection of $A_4$** (Steinberg 1959, §5; see `notes/coxeter_groups_and_s5.md` §2(e)):
  - Outer Petrie octagon: `0000 (0) -> 0001 -> 0011 (σ) -> 0111 -> 1111 (1) -> 1110 -> 1100 (ρ) -> 1000`.
  - Inner octagon: `0100 -> 1001 (γ) -> 0010 -> 0101 (θ) -> 1011 -> 0110 (δ) -> 1101 -> 1010 (τ)`.
  - Highlight **Ratsa's $M_{25}$** (both even-weight squares) and **Ratsa's $M_{24}$** (outer square $\{0, \sigma, 1, \rho\}$ + inner diagonal $\{\gamma, \delta\}$), plus antipodal negation pairs $(x, \neg x) = R^4$.
  - Check whether this makes a cleaner diagram for $A_4$ (either for Diagrams-style visualization work or for replacing/supplementing Figure 1 Panel (d) in the 512M paper).
- [ ] **Check Coxeter orbit counts:**
  - Orbit decomposition of the $1{,}170$ repetition-free binary S5 operations under $B_2 \times A_1$ and $\langle d, \tau, {\sim}_{\!\nabla} \rangle$.
  - Stabilizers of Ratsa's 26 relations inside $S_4 = A_3$ and $S_4 \times A_1$.

---

## 2. Repetition-Free Mini-Paper (`paper_remarks_s5/main.tex` — NDJFL Prep)
See full details & ready-to-insert LaTeX in `notes/ndjfl_prep_and_lineage.md`:
- [ ] Wait for / incorporate Batchelor's feedback.
- [ ] Merge the Halldén (1949) / Massey / Sobociński / Brandom / Dubikajtis–de Moraes / Ratsa / Humberstone lineage paragraph into Section 1, and add `kuznetsov1958`, `massey1970`, `dubikajtis1981` to `bib.bib` (citing `kuznetsov1958` in Footnote 1).
- [ ] Fix Remark 5.3 quantifier (*"in $\mathcal{L}(\neg, \land, \square, {\sim}_{\!\nabla}, {\sim}_{\!\Delta})$"*) and add *"(allowing variable identification and permutation)"* to the Section 2 Sheffer definition.
- [ ] Convert to `\documentclass{amsart}` (or NDJFL `jfl.cls`), add MSC 2020 codes (`03B45`, `08A40`, `03B05`), and remove custom macros from the $\le 150$-word abstract.

---

## 3. 512M Paper (`paper_s5_sheffer/main.tex`) Cleanup & Next Steps
- [ ] **Fix 3 stray edits already spotted:**
  1. Duplicated sentence at lines 141–142 (*"Crucially, every $k$-ary S5 operation $F$ commutes..."*).
  2. Duplicated errata item at lines 229–230 (`falcao2017` p. 64 slip) + leftover semicolon in $\langle f_0, \dots, f_6;\, f_7 \rangle$ at line 195.
  3. Duplicated paragraph at lines 474–475 (`(1)~The inclusions on A_1...`).
- [ ] **Notation & voice sync with the repetition-free note:**
  - Align Moody pair order at line 604 (`(\square \lor \cont^-) = \langle \mathrm{id}, \neg \rangle` in 0-based order, or adopt ${\sim}_{\!\nabla}, {\sim}_{\!\Delta}$), trim `"shatters the read-once barrier"`, and cross-cite the repetition-free note.
- [ ] **Decide on publication / arXiv plan** for 512M (so `[4]` is publicly citable before submitting the repetition-free note to NDJFL).
