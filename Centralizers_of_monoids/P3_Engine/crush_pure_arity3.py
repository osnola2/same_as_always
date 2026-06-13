import itertools
import multiprocessing
import time
import json
import random
import sys

sys.path.append("../Modular_Engine")
from core_data import load_baseline

def build_indices_33():
    """
    Precomputes the required evaluation indices for the commutation equation:
    f(g(row_1), g(row_2), g(row_3)) = g(f(col_1), f(col_2), f(col_3))
    for all 3^9 (19,683) inputs.
    """
    inputs = list(itertools.product([0, 1, 2], repeat=9))
    
    G_INDICES = []
    F_INDICES = []
    
    for x in inputs:
        rows = [tuple(x[r*3 : (r+1)*3]) for r in range(3)]
        cols = [tuple(x[r*3 + c] for r in range(3)) for c in range(3)]
        
        g_idx = []
        for r in rows:
            g_idx.append(r[0]*9 + r[1]*3 + r[2])
            
        f_idx = []
        for c in cols:
            f_idx.append(c[0]*9 + c[1]*3 + c[2])
            
        G_INDICES.append(tuple(g_idx))
        F_INDICES.append(tuple(f_idx))
        
    return G_INDICES, F_INDICES

def lift_to_arity3(f, arity):
    """
    Lifts a function of arity 1 or 2 into an arity 3 function.
    """
    if len(f) == 27:
        return f
    f_3 = []
    inputs = list(itertools.product([0, 1, 2], repeat=3))
    for x in inputs:
        if len(f) == 3:
            f_3.append(f[x[0]])
        elif len(f) == 9:
            f_3.append(f[x[0]*3 + x[1]])
    return tuple(f_3)

print("Precomputing 3x3 multi-arity index maps...")
IND_33 = build_indices_33()

print("Building function space...")
base_funcs, base_arities, _ = load_baseline()

# Lift the 203 core base functions to arity 3
core_funcs_3 = [lift_to_arity3(f, a) for f, a in zip(base_funcs, base_arities)]

# Generate a random sample to reach 40,000 functions
TARGET = 40000
needed = TARGET - len(core_funcs_3)
random.seed(1337)
random_funcs_3 = [tuple(random.choices([0, 1, 2], k=27)) for _ in range(needed)]

FUNCS = core_funcs_3 + random_funcs_3
N = len(FUNCS)

def compute_row(i):
    """
    Computes the commutation bitmask for the i-th function against all 40,000 arity-3 functions.
    """
    f = FUNCS[i]
    mask = 0
    
    # Pre-evaluate f for the columns
    f_eval = []
    g_ind = IND_33[0]
    for f_idx in IND_33[1]:
        val = f[f_idx[0]]*9 + f[f_idx[1]]*3 + f[f_idx[2]]
        f_eval.append(val)
        
    for j in range(N):
        g = FUNCS[j]
        commutes = True
        
        for k in range(19683):
            # g_ind[k] gives the 3 indices for g
            idx = g_ind[k]
            idx_f = g[idx[0]]*9 + g[idx[1]]*3 + g[idx[2]]
            
            lhs = f[idx_f]
            rhs = g[f_eval[k]]
            
            if lhs != rhs:
                commutes = False
                break
                
        if commutes:
            mask |= (1 << j)
            
    return i, mask

def run_pure_arity3_sweep():
    print(f"\n=== Pure Arity-3 Deep Dive ===")
    print(f"Total functions in grid: {N}")
    print(f"Building {N}x{N} Commutation Matrix (1.6B entries)...")
    
    t0 = time.time()
    
    pool = multiprocessing.Pool()
    bit_matrix = [0] * N
    
    results = pool.imap_unordered(compute_row, range(N), chunksize=100)
    
    for count, (i, mask) in enumerate(results):
        bit_matrix[i] = mask
        if (count + 1) % 1000 == 0:
            print(f"  Processed {count + 1}/{N} rows...")
            
    pool.close()
    pool.join()
    
    t1 = time.time()
    print(f"Matrix built in {t1 - t0:.2f} seconds.")
    
    print("\nComputing Pure Arity-3 Galois Closure...")
    t2 = time.time()
    
    closure = { (1 << N) - 1 }
    
    for i in range(N):
        y = bit_matrix[i]
        new_elements = set()
        for x in closure:
            z = x & y
            if z not in closure and z not in new_elements:
                new_elements.add(z)
        closure.update(new_elements)
        if (i + 1) % 2000 == 0:
            print(f"  Closure loop {i + 1}/{N}. Current lattice size: {len(closure)}")
            
    t3 = time.time()
    print(f"Closure computed in {t3 - t2:.2f} seconds.")
    
    print(f"\n[!!!] FINAL RESULT [!!!]")
    print(f"Total Primitive Positive Clones found: {len(closure)}")
    
    print("\nExporting results...")
    sizes = [bin(c).count('1') for c in closure]
    size_counts = {}
    for s in sizes:
        size_counts[s] = size_counts.get(s, 0) + 1
        
    with open("p3_pure_arity3_summary.json", "w") as f:
        json.dump({
            "total_clones": len(closure),
            "size_distribution": size_counts
        }, f, indent=4)
        
    print("Export complete to p3_pure_arity3_summary.json")

if __name__ == "__main__":
    run_pure_arity3_sweep()
