import itertools
import random
import time
from core_data import load_baseline
from p3_commutation import commutes

def chaser(iterations=1000):
    print("=== P3 Centralizer Clone Chaser ===")
    funcs, arities, clones = load_baseline()
    
    # Each clone in 'clones' is an integer bitmask. We convert them to frozensets to store in a set.
    known_footprints = set()
    for mask in clones:
        indices = frozenset(i for i in range(203) if (mask & (1 << i)))
        known_footprints.add(indices)
    print(f"Loaded {len(known_footprints)} known footprints (clones).")
    
    print(f"Starting Chaser for {iterations} random arity-2 functions...")
    
    novel_found = 0
    t0 = time.time()
    
    for i in range(iterations):
        if i > 0 and i % 100 == 0:
            print(f"  Processed {i} random functions... ({time.time() - t0:.2f}s)")
            
        # Generate a random arity 2 function on P3 (9 elements)
        random_tt = tuple(random.choice([0, 1, 2]) for _ in range(9))
        
        # Compute its footprint against the 203 baseline functions
        footprint = []
        for idx, (g, arity_g) in enumerate(zip(funcs, arities)):
            if commutes(random_tt, 2, g, arity_g):
                footprint.append(idx)
                
        footprint = frozenset(footprint)
        
        # Check against known clones
        if footprint not in known_footprints:
            novel_found += 1
            print(f"\n[!!!] NOVEL FOOTPRINT DISCOVERED!")
            print(f"Function TT: {random_tt}")
            print(f"Footprint Size: {len(footprint)}")
            print(f"Footprint: {sorted(list(footprint))}")
            # Add to known to avoid duplicate alerts for the same new footprint
            known_footprints.add(footprint)
            
    print(f"\n=== Chaser Complete ===")
    print(f"Total novel clones discovered: {novel_found}")
    print(f"Total known clones in memory: {len(known_footprints)}")

if __name__ == "__main__":
    chaser(1000)
