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
# 2D (c, v) solver (reproduces Tables 4, 5, 7, 8 and Figure 8)
gcc -O3 -march=native -fopenmp syntactic_stratification/bfs_s5_c14.c -o bfs_s5_c14

# 1D c-depth & diameter solver for B_32 (reproduces exact c=16 and c=17 XOR-pull bound)
gcc -O3 -march=native -fopenmp syntactic_stratification/diameter_b32_1d.c -o diameter_b32_1d
```

Run modes:

```bash
# Quick exact verification through c = 12 in B_32 (~28s on 8 cores, ~1.5 GB RAM)
./bfs_s5_c14 12 verify

# Full 4-basis 2D (c, v) sweep through c = 15 (~47 min, ~10.6 GB RAM)
./bfs_s5_c14 15 all

# Exact 1D B_32 sweep through c = 16 (92.85% of 2^32) + c = 17 XOR-pull (>= 99.06%)
./diameter_b32_1d
```

## Verified Cumulative Totals

| Basis | Depth | Cumulative Ops | % of `2^32` | Cumulative Sheffer | % of `42.1M` | Comm. Shef. (% of `21,168`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `B_32 = mu^1 U tau^2` | `15` (2D) | `3,027,452,948` | `70.49%` | `29,551,030` | `70.19%` | `18,638` (`88.05%`) |
| `B_32 = mu^1 U tau^2` | `16` (1D exact) | `3,987,791,368` | `92.85%` | `38,895,456` | `92.39%` | `20,788` (`98.20%`) |
| `B_32 = mu^1 U tau^2` | `17` (XOR-pull LB) | `>= 4,254,678,920` | `>= 99.06%` | `>= 41,618,108` | `>= 98.85%` | `>= 21,148` (`>= 99.91%`) |
| `B_7 = {~, &, |, ->, <->, [], <>}` | `15` (2D) | `107,016,554` | `2.492%` | `607,296` | `1.443%` | `1,516` (`7.16%`) |
| `B_3 = {~, ->, <>}` | `15` (2D) | `195,062` | `0.0045%` | `1,625` | `0.0039%` | `25` (`0.12%`) |
| `B_3' = {~, &, <>}` | `15` (2D) | `70,287` | `0.0016%` | `481` | `0.0011%` | `15` (`0.07%`) |
