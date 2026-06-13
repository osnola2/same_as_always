import itertools
import multiprocessing
import time
import json

# Precompute indices for extreme inner loop optimization
INPUTS = list(itertools.product([0, 1, 2], repeat=4))
G_INDICES = [(x*3 + y, z*3 + w) for x, y, z, w in INPUTS]
F_INDICES = [(x*3 + z, y*3 + w) for x, y, z, w in INPUTS]

# Generate all 19,683 arity-2 functions on P3
FUNCS = list(itertools.product([0, 1, 2], repeat=9))
N = len(FUNCS)

def compute_row(i):
    """
    Computes the commutation bitmask for the i-th function against all 19,683 functions.
    Returns (i, bitmask).
    """
    f = FUNCS[i]
    mask = 0
    
    # Pre-evaluate f on columns for all 81 inputs
    # This prevents redundant tuple lookups in the inner loop
    f_col_eval = [f[idx_f1]*3 + f[idx_f2] for idx_f1, idx_f2 in F_INDICES]
    
    for j in range(N):
        g = FUNCS[j]
        commutes = True
        
        # Inner loop: Check commutation for all 81 combinations
        # Due to early exit, this usually breaks on the 1st or 2nd iteration!
        for k in range(81):
            idx_g1, idx_g2 = G_INDICES[k]
            
            # f(g(row1), g(row2))
            lhs = f[g[idx_g1]*3 + g[idx_g2]]
            
            # g(f(col1), f(col2))
            rhs = g[f_col_eval[k]]
            
            if lhs != rhs:
                commutes = False
                break
                
        if commutes:
            mask |= (1 << j)
            
    return i, mask

def run_brute_force():
    print(f"=== Crushing Arity-2 Space on P3 ===")
    print(f"Total functions: {N}")
    print(f"Building {N}x{N} Commutation Matrix with Multiprocessing...")
    
    t0 = time.time()
    
    # Use all available CPU cores
    pool = multiprocessing.Pool()
    bit_matrix = [0] * N
    
    # map_async or imap_unordered for progress tracking
    results = pool.imap_unordered(compute_row, range(N), chunksize=200)
    
    for count, (i, mask) in enumerate(results):
        bit_matrix[i] = mask
        if (count + 1) % 2000 == 0:
            print(f"  Processed {count + 1}/{N} rows...")
            
    pool.close()
    pool.join()
    
    t1 = time.time()
    print(f"Matrix built in {t1 - t0:.2f} seconds.")
    
    print("\nComputing Galois Intersection Closure...")
    t2 = time.time()
    
    # The Galois closure algorithm using arbitrary-precision integers
    closure = { (1 << N) - 1 } # Initialize with Top element (all 1s)
    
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
        
    with open("p3_arity2_summary.json", "w") as f:
        json.dump({
            "total_clones": len(closure),
            "size_distribution": size_counts
        }, f, indent=4)
        
    print("Export complete to p3_arity2_summary.json")

if __name__ == "__main__":
    run_brute_force()
