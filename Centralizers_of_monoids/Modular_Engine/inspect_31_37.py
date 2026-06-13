import itertools
import sys
sys.path.append("../Clone_Machinery")
from build_latex import atoms, get_arity
from permutations import make_dual, SUBSTITUTIONS

def print_diff(id1, id2):
    func1 = atoms[id1-1]
    func2 = atoms[id2-1]
    
    arity1 = get_arity(id1-1)
    arity2 = get_arity(id2-1)
    
    tt1 = []
    for args in itertools.product([0, 1, 2], repeat=arity1):
        tt1.append(func1(*args))
    tt1 = tuple(tt1)
    
    tt2 = []
    for args in itertools.product([0, 1, 2], repeat=arity2):
        tt2.append(func2(*args))
    tt2 = tuple(tt2)
    
    orb1 = []
    for s, s_inv in SUBSTITUTIONS:
        orb1.append(make_dual(tt1, arity1, s, s_inv))
        
    orb2 = []
    for s, s_inv in SUBSTITUTIONS:
        orb2.append(make_dual(tt2, arity2, s, s_inv))
        
    min_dist = 999
    best_pair = None
    for idx1, o1 in enumerate(orb1):
        for idx2, o2 in enumerate(orb2):
            dist = sum(1 for a, b in zip(o1, o2) if a != b)
            if dist < min_dist:
                min_dist = dist
                best_pair = (o1, o2)
                
    print(f"Atom {id1} and Atom {id2} min dist: {min_dist}")
    print(f"tt1: {best_pair[0]}")
    print(f"tt2: {best_pair[1]}")
    print("Differences at:")
    for i in range(len(best_pair[0])):
        if best_pair[0][i] != best_pair[1][i]:
            # find x, y, z
            x = i // 9
            y = (i % 9) // 3
            z = i % 3
            print(f"({x}, {y}, {z}): tt1={best_pair[0][i]}, tt2={best_pair[1][i]}")

print_diff(31, 37)
