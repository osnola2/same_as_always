import itertools
import multiprocessing
import time
import json
import random

def build_indices(kf, kg):
    """
    Precomputes the required evaluation indices for the commutation equation:
    f(g(row_1), ..., g(row_kf)) = g(f(col_1), ..., f(col_kg))
    for all 3^(kf * kg) inputs.
    """
    num_inputs = kf * kg
    inputs = list(itertools.product([0, 1, 2], repeat=num_inputs))
    
    G_INDICES = []
    F_INDICES = []
    
    for x in inputs:
        # x is a flat tuple of length kf*kg
        # We reshape x into a kf x kg matrix
        rows = [tuple(x[r*kg : (r+1)*kg]) for r in range(kf)]
        cols = [tuple(x[r*kg + c] for r in range(kf)) for c in range(kg)]
        
        # calculate the flat index for g evaluating on each row
        g_idx = []
        for r in rows:
            idx = 0
            for val in r: idx = idx * 3 + val
            g_idx.append(idx)
            
        # calculate the flat index for f evaluating on each col
        f_idx = []
        for c in cols:
            idx = 0
            for val in c: idx = idx * 3 + val
            f_idx.append(idx)
            
        G_INDICES.append(tuple(g_idx))
        F_INDICES.append(tuple(f_idx))
        
    return G_INDICES, F_INDICES

print("Precomputing multi-arity index maps...")
INDICES = {
    (2, 2): build_indices(2, 2),
    (2, 3): build_indices(2, 3),
    (3, 2): build_indices(3, 2),
    (3, 3): build_indices(3, 3)
}

print("Building function space...")
# All 19,683 arity-2 functions
arity2_funcs = list(itertools.product([0, 1, 2], repeat=9))

# Random sample of 19,683 arity-3 functions
random.seed(42) # For reproducibility
arity3_funcs = [tuple(random.choices([0, 1, 2], k=27)) for _ in range(19683)]

FUNCS = arity2_funcs + arity3_funcs
ARITIES = [2]*len(arity2_funcs) + [3]*len(arity3_funcs)
N = len(FUNCS)

def compute_row(i):
    """
    Computes the commutation bitmask for the i-th function against all 39,366 functions.
    Returns (i, bitmask).
    """
    f = FUNCS[i]
    kf = ARITIES[i]
    mask = 0
    
    # Pre-evaluate f for kg = 2
    f_eval_kg2 = []
    g_ind_kg2 = INDICES[(kf, 2)][0]
    for f_idx in INDICES[(kf, 2)][1]:
        val = 0
        for fi in f_idx:
            val = val * 3 + f[fi]
        f_eval_kg2.append(val)
        
    # Pre-evaluate f for kg = 3
    f_eval_kg3 = []
    g_ind_kg3 = INDICES[(kf, 3)][0]
    for f_idx in INDICES[(kf, 3)][1]:
        val = 0
        for fi in f_idx:
            val = val * 3 + f[fi]
        f_eval_kg3.append(val)
        
    for j in range(N):
        g = FUNCS[j]
        kg = ARITIES[j]
        
        if kg == 2:
            g_ind = g_ind_kg2
            f_eval = f_eval_kg2
        else:
            g_ind = g_ind_kg3
            f_eval = f_eval_kg3
            
        commutes = True
        
        # Inner loop
        for k in range(len(g_ind)):
            # Evaluate g on each row
            g_vals = [g[idx] for idx in g_ind[k]]
            
            # Pack into f's index
            idx_f = 0
            for val in g_vals:
                idx_f = idx_f * 3 + val
                
            lhs = f[idx_f]
            rhs = g[f_eval[k]]
            
            if lhs != rhs:
                commutes = False
                break
                
        if commutes:
            mask |= (1 << j)
            
    return i, mask

def run_hybrid_sweep():
    print(f"\n=== Hybrid Sweep: Crushing Arity 3 Space ===")
    print(f"Total functions in grid: {N}")
    print(f"Building {N}x{N} Commutation Matrix (1.5B entries)...")
    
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
    
    print("\nComputing Composite Galois Closure...")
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
        
    with open("p3_hybrid_summary.json", "w") as f:
        json.dump({
            "total_clones": len(closure),
            "size_distribution": size_counts
        }, f, indent=4)
        
    print("Export complete to p3_hybrid_summary.json")

if __name__ == "__main__":
    run_hybrid_sweep()
