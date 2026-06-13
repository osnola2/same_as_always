import sys
import itertools

sys.path.append("../Clone_Machinery")
from build_latex import atoms, get_arity

from permutations import make_dual, SUBSTITUTIONS
from commutation import build_commutation_matrix
from lattice_builder import compute_closure, analyze_and_export

def run_test_atom37():
    print("=== Testing Hypothesis: Fix Atom 37(1,1,1) = 2 ===")
    
    all_unique = set()
    orbits = []
    
    for idx, func in enumerate(atoms):
        arity = get_arity(idx)
        tt = []
        for args in itertools.product([0, 1, 2], repeat=arity):
            val = func(*args)
            # If this is Atom 37 (index 36) and args are (1,1,1), force it to 2!
            if idx == 36 and args == (1, 1, 1):
                val = 2
            tt.append(val)
        
        tt = tuple(tt)
        
        orbit = set()
        for s, s_inv in SUBSTITUTIONS:
            dual_tt = make_dual(tt, arity, s, s_inv)
            orbit.add(dual_tt)
            all_unique.add((arity, dual_tt))
            
        orbits.append((idx+1, len(orbit)))
        
    print(f"Total unique functions generated: {len(all_unique)}")
    
    if len(all_unique) == 197:
        print("\nSUCCESS! Exactly 197 unique functions generated.")
        print("Building lattice...")
        unique_list = list(all_unique)
        comm_matrix = build_commutation_matrix(unique_list)
        clones = compute_closure(comm_matrix, len(unique_list))
        print(f"Total clones: {len(clones)}")
    else:
        print(f"\nFAILED to reach 197 functions. Reached {len(all_unique)} functions.")

if __name__ == '__main__':
    run_test_atom37()
