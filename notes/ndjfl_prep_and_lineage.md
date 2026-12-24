# NDJFL Lineage Paragraph & Submission Prep Notes

Companion note to `paper_remarks_s5/main.tex` — ready to merge into Section 1 and `bib.bib` when preparing the *Notre Dame Journal of Formal Logic* submission.

---

## 1. Ready-to-Insert Historical Lineage Paragraph (Section 1)

Place immediately after the opening paragraph of Section 1 (or merge smoothly into paragraph 2):

```latex
This binary impossibility stands in sharp contrast with the ternary case: Halld\'{e}n~\cite{hallden1949} already exhibited repetition-free ternary Sheffer functions for S5 in the standard language $\mathcal{L}(\neg, \land, \square)$, such as $\neg p \land \neg q \land \neg\Diamond r$ and $\neg p \lor \neg q \lor \neg\Diamond r$.
Arity $2$ is thus the exact threshold at which variable repetition becomes unavoidable over standard primitives.
Indeed, every binary S5 Sheffer function constructed in the literature---from Massey's tabular operator~\cite{massey1967} and the closure-algebraic formulas of Massey~\cite{massey1970}, Soboci\'{n}ski~\cite{sobocinski1970}, Brandom~\cite{brandom1979}, and Dubikajtis and de Moraes~\cite{dubikajtis1981} to Ratsa's compact formula $(p \to q) \to \neg\Diamond p$~\cite[p.~229]{ratsa1983} (see also~\cite{humberstone2011})---repeats at least one variable.
```

### Why this paragraph earns its keep at NDJFL
1. **Explains immediately why binary ($n = 2$) is the exact threshold:** Halldén's 1949 ternary S5 Sheffer functions are *already* repetition-free in $\mathcal{L}(\neg, \land, \square)$; arity $2$ is the sole boundary where classical modal primitives fail and only ${\sim}_{\!\nabla}, {\sim}_{\!\Delta}$ rescue repetition-free Shefferness.
2. **Anchors the note in NDJFL's own historical thread:** Massey (1970), Sobociński (1970), and Brandom (1979) were all published in *Notre Dame Journal of Formal Logic* (with Massey 1967 in *JSL* and Dubikajtis & de Moraes 1981 in *Reports on Mathematical Logic*).
3. **Eliminates reliance on unpublished manuscripts for motivation:** Even if a referee has not seen Batchelor (2023), the contrast between Halldén (1949) and the entire Massey–Sobociński–Brandom–Ratsa binary lineage motivates the theorem immediately—and our Lemma 5.1 gives a completely self-contained proof of Batchelor's result.

---

## 2. Verified BibTeX Additions (for `paper_remarks_s5/bib.bib`)

(`hallden1949`, `massey1967`, `sobocinski1970`, `brandom1979`, `humberstone2011`, and `ratsa1983` are already in `paper_remarks_s5/bib.bib`; only these three need to be added.)

```bibtex
@article{kuznetsov1958,
  author    = {Kuznetsov, A. V.},
  title     = {On Repetition-Free Contact Circuits and Repetition-Free Superpositions of Functions of the Algebra of Logic},
  journal   = {Trudy Matematicheskogo Instituta imeni V. A. Steklova},
  volume    = {51},
  pages     = {186--225},
  year      = {1958},
  note      = {In Russian}
}

@article{massey1970,
  author    = {Massey, Gerald J.},
  title     = {Binary Closure-Algebraic Operations that are Functionally Complete},
  journal   = {Notre Dame Journal of Formal Logic},
  volume    = {11},
  number    = {3},
  pages     = {340--342},
  year      = {1970}
}

@article{dubikajtis1981,
  author    = {Dubikajtis, Lech and de Moraes, Lafayette},
  title     = {On Single Operator for {L}ewis {S5} Modal Logic},
  journal   = {Reports on Mathematical Logic},
  volume    = {11},
  pages     = {57--61},
  year      = {1981}
}
```

---

## 3. Quick NDJFL Pre-Submission Checklist

- [ ] **Merge the lineage paragraph** above into Section 1 and add `kuznetsov1958`, `massey1970`, `dubikajtis1981` to `bib.bib` (citing `\cite{kuznetsov1958}` in Footnote 1).
- [ ] **Note self-containment w.r.t. Batchelor [1]:** State explicitly right after Lemma 5.1 that it provides a self-contained proof (as well as an extension) of Batchelor's unpublished result.
- [ ] **Remark 5.3 quantifier fix:** Specify *"every repetition-free formula **in $\mathcal{L}(\neg, \land, \square, {\sim}_{\!\nabla}, {\sim}_{\!\Delta})$** remains neither tautological nor contradictory"* (excluding $\top, \bot \in \tau^2$).
- [ ] **Section 2 Sheffer definition:** Add *"(allowing variable identification and permutation)"* after *"definable from $F$ by composition"*.
- [ ] **Handle `[4]` (`falcao2026comp`):** Post 512M to arXiv (or note Table 2's counts follow from direct evaluation of the normal form on $A_4$) before final submission.
- [ ] **NDJFL formatting:** Switch `\documentclass{article}` $\to$ `\documentclass{amsart}` (or `jfl.cls`), add **MSC 2020 codes** (Primary `03B45`; Secondary `08A40`, `03B05`), and remove custom macros (`\negc`, `\negr`) from the $\le 150$-word abstract.

