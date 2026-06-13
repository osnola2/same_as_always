import itertools
import sys
sys.path.append("../Clone_Machinery")
from build_latex import atoms, get_arity
from permutations import make_dual, SUBSTITUTIONS

def run():
    orbits = []
    for idx, func in enumerate(atoms):
        arity = get_arity(idx)
        tt = []
        for args in itertools.product([0, 1, 2], repeat=arity):
            tt.append(func(*args))
        tt = tuple(tt)
        orbit = set()
        for s, s_inv in SUBSTITUTIONS:
            orbit.add(make_dual(tt, arity, s, s_inv))
        orbits.append((idx+1, orbit, arity))
        
    print("Checking for near overlaps between distinct atoms...")
    for i in range(len(orbits)):
        for j in range(i+1, len(orbits)):
            id1, orb1, arity1 = orbits[i]
            id2, orb2, arity2 = orbits[j]
            
            # If they already overlap perfectly, skip
            if len(orb1.intersection(orb2)) > 0:
                continue
                
            # If arities are different, we could pad them. But all size-6 atoms are arity 2 or 3.
            # Let's just compare if they have the same arity.
            if arity1 != arity2: continue
            
            # Find min hamming distance
            min_dist = 999
            for tt1 in orb1:
                for tt2 in orb2:
                    dist = sum(1 for a, b in zip(tt1, tt2) if a != b)
                    if dist < min_dist:
                        min_dist = dist
            
            if min_dist <= 2:
                print(f"Atom {id1} and Atom {id2} have min Hamming distance: {min_dist}")

if __name__ == '__main__':
    run()
