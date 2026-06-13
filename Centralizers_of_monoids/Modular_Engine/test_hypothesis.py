import sys
import time
import itertools

# We will not touch the Modular Engine files, we just import what we need
sys.path.append("../Clone_Machinery")
from build_latex import atoms, get_arity

from permutations import make_dual, SUBSTITUTIONS
from commutation import build_commutation_matrix
from lattice_builder import compute_closure, analyze_and_export

# Create a local redefined environment for the atoms to use
# We redefine and_prime to use 2 at (1,1)
import build_latex
build_latex.and_prime = lambda x, y: 2 if (x > 0 and y > 0) else 0

def run_test():
    print("=== Testing Hypothesis: and_prime(1, 1) = 2 ===")
    
    all_unique = set()
    orbits = []
    
    # 1. Re-evaluate all atoms with the injected and_prime
    for idx, func in enumerate(build_latex.atoms):
        arity = build_latex.get_arity(idx)
        tt = []
        for args in itertools.product([0, 1, 2], repeat=arity):
            tt.append(func(*args))
        
        tt = tuple(tt)
        
        orbit = set()
        for s, s_inv in SUBSTITUTIONS:
            dual_tt = make_dual(tt, arity, s, s_inv)
            orbit.add(dual_tt)
            all_unique.add((arity, dual_tt))
            
        orbits.append((idx+1, len(orbit)))
        
    print(f"Total unique functions generated: {len(all_unique)}")
    
    # Let's see what happened to the orbit sizes
    print("\nOrbit sizes under new assumption:")
    for atom_id, size in orbits:
        print(f"Atom {atom_id}: generates {size} functions")
        
    # Check for overlaps
    print("\nChecking for overlaps...")
    seen_orbits = []
    
    for idx, func in enumerate(build_latex.atoms):
        arity = build_latex.get_arity(idx)
        tt = []
        for args in itertools.product([0, 1, 2], repeat=arity):
            tt.append(func(*args))
        
        tt = tuple(tt)
        orbit = set()
        for s, s_inv in SUBSTITUTIONS:
            orbit.add(make_dual(tt, arity, s, s_inv))
            
        for prev_id, prev_orbit in seen_orbits:
            overlap = orbit.intersection(prev_orbit)
            if len(overlap) > 0:
                print(f"  Overlap found! Atom {idx+1} and Atom {prev_id} overlap by {len(overlap)} functions.")
                
        seen_orbits.append((idx+1, orbit))
        
    # We will build the lattice only if it generated 197 functions.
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
    run_test()
