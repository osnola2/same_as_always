from core_math import ATOMS
from permutations import SUBSTITUTIONS, make_dual
import itertools

def get_orbit_size(tt, arity):
    orbit = set()
    for s, s_inv in SUBSTITUTIONS:
        orbit.add(make_dual(tt, arity, s, s_inv))
    return len(orbit)

def find_symmetry_typos():
    for i, (arity, tt) in enumerate(ATOMS):
        current_size = get_orbit_size(tt, arity)
        if current_size == 6:
            # Try changing each cell one by one
            found_typo = False
            for cell_idx in range(len(tt)):
                original_val = tt[cell_idx]
                for new_val in [0, 1, 2]:
                    if new_val == original_val: continue
                    
                    new_tt = list(tt)
                    new_tt[cell_idx] = new_val
                    new_tt = tuple(new_tt)
                    
                    new_size = get_orbit_size(new_tt, arity)
                    if new_size < 6:
                        print(f"Atom {i+1} (orbit size 6) would drop to orbit size {new_size} if index {cell_idx} was changed from {original_val} to {new_val}!")
                        found_typo = True
            
if __name__ == '__main__':
    find_symmetry_typos()
