# Enharmonic Spellings & Scratch Notes for *All Repetition-Free Binary Sheffer Functions in S5*

Personal companion notes to `main.tex` (kept out of the short-circulation note to keep the paper lean).

---

## 1. The Eight "Enharmonic" Spellings per Operation

Because ${\sim}_{\!\Delta} = \neg{\sim}_{\!\nabla} = {\sim}_{\!\nabla}\neg$ and $\neg$ commutes with ${\sim}_{\!\nabla}$, every element of the 4-element involution group $\{\mathrm{id}, \neg, {\sim}_{\!\nabla}, {\sim}_{\!\Delta}\}$ is $\neg^a ({\sim}_{\!\nabla})^c$ ($a, c \in \{0, 1\}$).

For any fixed triple $(c_0, c_1, c_2) \in \{0, 1\}^3$ and $\star' \in \{\downarrow, \uparrow\}$, choosing $(a_0, a_1, a_2) \in \{0, 1\}^3$ independently and setting
$$u \star v \;:=\; \neg^{a_0}(\neg^{a_1} u \star' \neg^{a_2} v) \in \tau^2$$
yields **exactly $2^3 = 8$ equivalent ("enharmonic") spellings** in $\{\mathrm{id}, \neg, {\sim}_{\!\nabla}, {\sim}_{\!\Delta}\}^3 \times \tau^2$ of the exact same binary S5 operation.

### Minimal Spellings & Moody Octuples

Using the 0-based Moody octuple order $\langle f_0, f_1, f_2, f_3, f_4, f_5, f_6, f_7 \rangle$ of the 512M paper (`paper_s5_sheffer`) — where $f_0$–$f_3$ correspond to weight-1/3 profiles, $f_4$–$f_6$ to weight-2 profiles, and $f_7$ to the independent profile $\langle 1,1,1,1\rangle$:

| Canonical ${\sim}_{\!\nabla}$-form | $c_{\min}$ | All minimal-$c$ enharmonic spellings | Moody octuple $\langle f_0, \dots, f_7 \rangle$ |
| :--- | :---: | :--- | :--- |
| ${\sim}_{\!\nabla} p \downarrow q$ | 2 | ${\sim}_{\!\nabla} p \downarrow q$, $\;{\sim}_{\!\Delta} p \not\to q$ | $\langle \neg q,\; \not\to,\; \bot,\; \not\to,\; \downarrow,\; \not\to,\; \not\to,\; \not\to \rangle$ |
| $p \downarrow {\sim}_{\!\nabla} q$ | 2 | $p \downarrow {\sim}_{\!\nabla} q$, $\;p \not\leftarrow {\sim}_{\!\Delta} q$ | $\langle \neg p,\; \bot,\; \not\leftarrow,\; \not\leftarrow,\; \not\leftarrow,\; \downarrow,\; \not\leftarrow,\; \not\leftarrow \rangle$ |
| ${\sim}_{\!\nabla} p \uparrow q$ | 2 | ${\sim}_{\!\nabla} p \uparrow q$, $\;{\sim}_{\!\Delta} p \leftarrow q$ | $\langle \leftarrow,\; \top,\; \leftarrow,\; \neg q,\; \uparrow,\; \leftarrow,\; \leftarrow,\; \leftarrow \rangle$ |
| $p \uparrow {\sim}_{\!\nabla} q$ | 2 | $p \uparrow {\sim}_{\!\nabla} q$, $\;p \to {\sim}_{\!\Delta} q$ | $\langle \to,\; \to,\; \top,\; \neg p,\; \to,\; \uparrow,\; \to,\; \to \rangle$ |
| ${\sim}_{\!\nabla}({\sim}_{\!\nabla} p \downarrow q)$ | 3 | ${\sim}_{\!\nabla}({\sim}_{\!\nabla} p \downarrow q)$, $\;{\sim}_{\!\nabla}({\sim}_{\!\Delta} p \not\to q)$, $\;{\sim}_{\!\Delta}({\sim}_{\!\nabla} p \lor q)$, $\;{\sim}_{\!\Delta}({\sim}_{\!\Delta} p \to q)$ | $\langle \to,\; \leftrightarrow,\; \bot,\; \neg p,\; \not\leftarrow,\; \downarrow,\; \not\leftarrow,\; \to \rangle$ |
| ${\sim}_{\!\nabla}(p \downarrow {\sim}_{\!\nabla} q)$ | 3 | ${\sim}_{\!\nabla}(p \downarrow {\sim}_{\!\nabla} q)$, $\;{\sim}_{\!\nabla}(p \not\leftarrow {\sim}_{\!\Delta} q)$, $\;{\sim}_{\!\Delta}(p \lor {\sim}_{\!\nabla} q)$, $\;{\sim}_{\!\Delta}(p \leftarrow {\sim}_{\!\Delta} q)$ | $\langle \leftarrow,\; \bot,\; \leftrightarrow,\; \neg q,\; \downarrow,\; \not\to,\; \not\to,\; \leftarrow \rangle$ |
| ${\sim}_{\!\nabla}({\sim}_{\!\nabla} p \uparrow q)$ | 3 | ${\sim}_{\!\nabla}({\sim}_{\!\nabla} p \uparrow q)$, $\;{\sim}_{\!\nabla}({\sim}_{\!\Delta} p \leftarrow q)$, $\;{\sim}_{\!\Delta}({\sim}_{\!\nabla} p \land q)$, $\;{\sim}_{\!\Delta}({\sim}_{\!\Delta} p \not\leftarrow q)$ | $\langle \neg p,\; \top,\; \oplus,\; \not\leftarrow,\; \to,\; \uparrow,\; \to,\; \not\leftarrow \rangle$ |
| ${\sim}_{\!\nabla}(p \uparrow {\sim}_{\!\nabla} q)$ | 3 | ${\sim}_{\!\nabla}(p \uparrow {\sim}_{\!\nabla} q)$, $\;{\sim}_{\!\nabla}(p \to {\sim}_{\!\Delta} q)$, $\;{\sim}_{\!\Delta}(p \land {\sim}_{\!\nabla} q)$, $\;{\sim}_{\!\Delta}(p \not\to {\sim}_{\!\Delta} q)$ | $\langle \neg q,\; \oplus,\; \top,\; \not\to,\; \uparrow,\; \leftarrow,\; \leftarrow,\; \not\to \rangle$ |

Notice the clean musical symmetry:
- At $c = 2$: each operation has **2** minimal spellings — one "sharp" (${\sim}_{\!\nabla}$ with $\downarrow$ or $\uparrow$) and one "flat" (${\sim}_{\!\Delta}$ with $\not\to, \not\leftarrow, \leftarrow, \to$).
- At $c = 3$: each operation has **4** minimal spellings, including mixed ${\sim}_{\!\Delta} / {\sim}_{\!\nabla}$ forms using plain $\lor$ and $\land$ (e.g. ${\sim}_{\!\Delta}({\sim}_{\!\nabla} p \lor q)$ and ${\sim}_{\!\Delta}({\sim}_{\!\nabla} p \land q)$).

---

## 2. Comparison with Ratsa's $(p \to q) \to \neg\Diamond p$

Ratsa (1983, p. 229; 1991, p. 137) gives the binary S5 Sheffer function $A(p, q) = (p \to q) \to \neg\Diamond p$:
- **Whenever $p$ is contingent**, $\neg\Diamond p = 0$, so $A(p, q) = \neg(p \to q) = p \not\to q$ — **identical** to ${\sim}_{\!\nabla} p \downarrow q = (\neg p) \downarrow q = p \not\to q$!
- **On the diagonal**, both give $A(p, p) = \neg\Diamond p = ({\sim}_{\!\nabla} p) \downarrow p$.
- **Where they differ is purely on rigid $p$:** on $A_1 = \{0, 1\}$, Ratsa's $A|_{A_1}$ is **$\uparrow$ (NAND)**, whereas $({\sim}_{\!\nabla} p \downarrow q)|_{A_1}$ is **$\downarrow$ (NOR)**.
- None of Ratsa's four dual/swap variants matches any of the 8 repetition-free binary Sheffer functions.
