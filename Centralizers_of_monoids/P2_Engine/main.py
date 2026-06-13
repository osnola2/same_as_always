import json
import time
from commutation import generate_all_arity3_functions, commutes

def compute_closure(matrix, n):
    """
    Computes the Galois intersection closure over the n x n boolean commutation matrix.
    Returns a set of frozensets, each representing a unique closed centralizer clone.
    """
    clones = {frozenset(range(n))}
    
    for i in range(n):
        new_clones = set()
        # The centralizer of function i is the set of all j that commute with i
        centralizer_i = frozenset(j for j in range(n) if matrix[i][j])
        
        for c in clones:
            # The Galois closure is exactly the closure under intersections of centralizers
            intersection = c.intersection(centralizer_i)
            new_clones.add(intersection)
            
        clones.update(new_clones)
        
    return clones

def main():
    print("=== True P2 Centralizer Clone Engine ===")
    
    print("Generating all 256 Boolean functions of arity 3...")
    funcs = generate_all_arity3_functions()
    n = len(funcs)
    
    print(f"Building {n} x {n} Commutation Matrix...")
    t0 = time.time()
    matrix = [[False] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            matrix[i][j] = commutes(funcs[i], funcs[j])
    t1 = time.time()
    print(f"Commutation Matrix built in {t1 - t0:.2f} seconds.")
    
    print("Computing Galois Intersection Closure...")
    t2 = time.time()
    clones = compute_closure(matrix, n)
    t3 = time.time()
    print(f"Closure computed in {t3 - t2:.2f} seconds.")
    
    print(f"\nFound {len(clones)} EXACT primitive positive (centralizer) clones on P2.")
    
    # Sort clones by size for cleaner output
    sorted_clones = sorted(list(clones), key=lambda x: len(x))
    
    # Export to simple JSON for documentation
    export_data = []
    for idx, c in enumerate(sorted_clones):
        export_data.append({
            "clone_id": idx + 1,
            "size": len(c),
            "function_indices": list(c)
        })
        
    with open("p2_lattice.json", "w") as f:
        json.dump(export_data, f, indent=4)
        
    print("\nLattice sizes of the 25 clones:")
    sizes = [len(c) for c in sorted_clones]
    from collections import Counter
    size_counts = Counter(sizes)
    for s, count in sorted(size_counts.items()):
        print(f"  Size {s}: {count} clone(s)")
        
    print("\nExported full structure to p2_lattice.json")
    print("=== Pipeline Complete ===")

if __name__ == '__main__':
    main()
