from core_math import ATOMS
from permutations import SUBSTITUTIONS, make_dual

def analyze_orbits():
    all_unique = set()
    orbits = []
    
    for i, (arity, tt) in enumerate(ATOMS):
        orbit = set()
        for s, s_inv in SUBSTITUTIONS:
            dual_tt = make_dual(tt, arity, s, s_inv)
            orbit.add(dual_tt)
            all_unique.add((arity, dual_tt))
        orbits.append((i+1, len(orbit)))
    
    print("Orbit sizes for each atom:")
    for atom_id, size in orbits:
        print(f"Atom {atom_id}: generates {size} functions")
        
    print(f"\nTotal unique functions generated: {len(all_unique)}")
    
    # Check for overlapping orbits
    seen_orbits = []
    for i, (arity, tt) in enumerate(ATOMS):
        orbit = set()
        for s, s_inv in SUBSTITUTIONS:
            orbit.add(make_dual(tt, arity, s, s_inv))
        
        for prev_id, prev_orbit in seen_orbits:
            overlap = orbit.intersection(prev_orbit)
            if len(overlap) > 0:
                print(f"WARNING: Atom {i+1} overlaps with Atom {prev_id}! Overlap size: {len(overlap)}")
                
        seen_orbits.append((i+1, orbit))

if __name__ == '__main__':
    analyze_orbits()
