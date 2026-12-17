# Exact 2D `(c, v)` Syntactic Stratification Solver for S5

This folder contains the exact OpenMP C solver (`bfs_s5_c14.c`) and lookup-table generator (`generate_s5_tables.py`) behind **Section 6 (Tables 4–6, Figure 7, and Subsection 6.1)** of Paper 1 (`paper_s5_sheffer/main.pdf`).

## Exact Algebraic Accelerations (`B_32 = mu^1 U tau^2`)

Rather than enumerating formula trees or hashing intermediate truth tables, `bfs_s5_c14.c` works directly on canonical 32-bit Moody octuples (`<f_0, ..., f_6; f_7>`) and exploits four **100% exact** reductions (zero approximation):

1. **Direct 32-bit Moody-octuple flat bitsets** (`O(1)` lock-free OpenMP atomic writes).
2. **Monotone frontier (`Delta x Delta`) decomposition** (`L(c-1, v) subseteq L(c, v)` because `id in mu^1`; saturated columns at `c = 3v - 2` vanish identically).
3. **Outer-negation closure & 256 MB half-bitsets** (canonicalizing to `min(x, ~x)`, cutting binary pairs by `4x`, bitset writes from 10 to 5, and RAM by `2x`).
4. **Variable-swap involution symmetry `sigma: p <-> q`** (filtering outer loops to `a <= sigma(a)` plus one linear mirror pass — another `2x` exact speedup).

On an 8-core desktop CPU, these layers reduce layer `c = 12` of `B_32` from `338.3 s` (baseline 512 MB OpenMP C bitset) to **`19.8 s`** (**`17.1x` exact speedup**), pushing exact 2D `(c, v)` stratification cleanly through **`c = 14`** (`42.70%` of all `42,100,768` binary S5 Sheffer functions).

## Build & Run

`s5_tables.h` is pre-generated from the repository's Python algebra modules (`matrices/`, `modal_functions.py`, `pol_check.py`). To regenerate it from scratch:

```bash
python syntactic_stratification/generate_s5_tables.py
```

Compile with GCC + OpenMP (Linux, macOS with Homebrew GCC, or Windows MinGW-w64):

```bash
gcc -O3 -march=native -fopenmp syntactic_stratification/bfs_s5_c14.c -o bfs_s5_c14
```

Run modes:

```bash
# Quick exact verification through c = 12 in B_32 (~28s on 8 cores, ~1.5 GB RAM)
./bfs_s5_c14 12 verify

# Full 4-basis sweep (B_3, B_3', B_7, B_32) through c = 13 (~3.5 min, ~2.7 GB RAM)
./bfs_s5_c14 13 all

# Full 4-basis sweep through c = 14 (~12 min, ~6.4 GB RAM) — reproduces Table 5
./bfs_s5_c14 14 all
```

## Verified Cumulative Totals at `c = 14`

| Basis | Cumulative Ops (`c <= 14`) | % of `2^32` | Cumulative Sheffer | % of `42.1M` | Comm. Shef. |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `B_32 = mu^1 U tau^2` | `1,810,159,608` | `42.15%` | `17,977,364` | `42.70%` | `14,324` |
| `B_7 = {~, &, |, ->, <->, [], <>}` | `45,830,438` | `1.067%` | `262,264` | `0.623%` | `1,092` |
| `B_3 = {~, ->, <>}` | `111,962` | `0.0026%` | `978` | `0.0023%` | `20` |
| `B_3' = {~, &, <>}` | `41,675` | `0.0010%` | `316` | `0.0008%` | `12` |
