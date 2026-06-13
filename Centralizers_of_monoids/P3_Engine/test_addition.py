import sys
import time

sys.path.append("../Modular_Engine")
from core_data import load_baseline
from p3_commutation import commutes
from lattice_builder import compute_closure

def test_new_function():
    print("Loading 203 base functions...")
    funcs, arities, _ = load_baseline()
    
    new_tt = (1, 1, 1, 1, 1, 1, 0, 0, 1)
    new_arity = 2
    
    print(f"\nAdding new function: {new_tt} (arity {new_arity})")
    
    all_funcs = funcs + [new_tt]
    all_arities = arities + [new_arity]
    n = len(all_funcs)
    
    print(f"Building {n}x{n} commutation matrix...")
    matrix = []
    
    for i in range(n):
        row = []
        for j in range(n):
            c = commutes(all_funcs[i], all_arities[i], all_funcs[j], all_arities[j])
            row.append(c)
        matrix.append(row)
        
    print("Matrix built. Computing Galois closure...")
    t0 = time.time()
    
    # compute_closure from lattice_builder expects list of bitmasks
    bit_matrix = []
    for r in matrix:
        mask = 0
        for idx, val in enumerate(r):
            if val:
                mask |= (1 << idx)
        bit_matrix.append(mask)
        
    clones = compute_closure(bit_matrix, n)
    t1 = time.time()
    
    print(f"Closure computed in {t1 - t0:.2f} seconds.")
    print(f"New total clones: {len(clones)}")
    
    # We had 2366 before.
    print(f"Increase in lattice size: {len(clones) - 2366}")

if __name__ == "__main__":
    test_new_function()
