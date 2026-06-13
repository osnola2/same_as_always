import sys
import time
sys.path.append("../Modular_Engine")

from core_math import ATOMS
from permutations import generate_all_clones
from commutation import build_commutation_matrix
from lattice_builder import compute_closure

def load_baseline():
    """
    Loads the 203 base functions and computes the baseline 2366 clones.
    Returns:
      funcs: List of the 203 functions (each is a tuple representing its truth table)
      arities: List of arities for the 203 functions
      clones: Set of frozensets, each representing a closed centralizer clone
    """
    print("Loading ATOMS from Modular_Engine...")
    funcs_with_arity = []
    
    # We need to adapt generate_all_clones to also return arities, 
    # but generate_all_clones currently just returns tuples of truth tables.
    # The truth table length determines arity: 3^k.
    
    unique_functions = generate_all_clones(ATOMS)
    print(f"Loaded {len(unique_functions)} unique base functions.")
    
    funcs = []
    arities = []
    for arity, tt in unique_functions:
        funcs.append(tt)
        arities.append(arity)
        
    print("Building commutation matrix for baseline...")
    t0 = time.time()
    # Note: build_commutation_matrix expects list of (arity, tt)
    matrix = build_commutation_matrix(list(unique_functions))
    t1 = time.time()
    print(f"Matrix built in {t1 - t0:.2f} seconds.")
    
    print("Computing Galois closure...")
    t2 = time.time()
    clones = compute_closure(matrix, len(unique_functions))
    t3 = time.time()
    print(f"Closure computed in {t3 - t2:.2f} seconds. Found {len(clones)} clones.")
    
    return funcs, arities, clones

if __name__ == "__main__":
    load_baseline()
