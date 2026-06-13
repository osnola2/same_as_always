import time
from core_math import ATOMS
from permutations import generate_all_clones
from commutation import build_commutation_matrix
from lattice_builder import compute_closure, analyze_and_export

def main():
    print("=== Modular Clone Engine ===")
    
    # 1. Start with the hardcoded 44 atoms
    print(f"Loaded {len(ATOMS)} base atoms from core_math.py")
    
    # 2. Apply the 6 permutations (S3 group) to generate the full set of unique base functions
    print("Applying S3 dual substitutions...")
    unique_functions = generate_all_clones(ATOMS)
    print(f"Generated {len(unique_functions)} unique base functions.")
    
    if len(unique_functions) != 203:
        print(f"WARNING: The target unique base functions is 197. Currently generated {len(unique_functions)}.")
        
    # 3. Build the commutation matrix (who commutes with whom)
    t0 = time.time()
    comm_matrix = build_commutation_matrix(unique_functions)
    t1 = time.time()
    print(f"Commutation matrix built in {t1 - t0:.2f} seconds.")
    
    # 4. Compute bitwise closure to find all lattice clones
    t2 = time.time()
    clones = compute_closure(comm_matrix, len(unique_functions))
    t3 = time.time()
    print(f"Closure computed in {t3 - t2:.2f} seconds.")
    
    # 5. Analyze and export lattice to JSON
    analyze_and_export(clones, len(unique_functions), "lattice.json")
    
    print("=== Pipeline Complete ===")

if __name__ == '__main__':
    main()
