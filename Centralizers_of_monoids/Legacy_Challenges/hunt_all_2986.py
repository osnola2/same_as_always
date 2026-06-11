import itertools
import random
import time
from typing import List, Callable, Tuple

def evaluate_f(f_truth_table: Tuple[int, ...], args: List[int]) -> int:
    index = 0
    for val in args:
        index = (index * 3) + val
    return f_truth_table[index]

def check_commutes(f_tt: Tuple[int, ...], f_arity: int, g_func: Callable, g_arity: int) -> bool:
    for matrix_flat in itertools.product([0, 1, 2], repeat=f_arity * g_arity):
        matrix = [matrix_flat[i * g_arity:(i + 1) * g_arity] for i in range(f_arity)]
        
        f_args = [g_func(*row) for row in matrix]
        lhs = evaluate_f(f_tt, f_args)
        
        g_args = []
        for j in range(g_arity):
            col = [matrix[i][j] for i in range(f_arity)]
            g_args.append(evaluate_f(f_tt, col))
        rhs = g_func(*g_args)
        
        if lhs != rhs:
            return False
    return True

if __name__ == "__main__":
    print("Initializing Generator Pool...")
    generators = []
    
    # 1. Add all 27 unary functions
    for tt in itertools.product([0, 1, 2], repeat=3):
        generators.append((lambda x, t=tt: t[x], 1))
        
    # 2. Add 473 random binary functions to reach exactly 500 generators
    random.seed(42) # For reproducible randomness
    for _ in range(473):
        tt = tuple(random.choice([0, 1, 2]) for _ in range(9))
        generators.append((lambda x, y, t=tt: t[x*3 + y], 2))
        
    print(f"Total Generators: {len(generators)}")
    
    # Precompute all Arity 2 functions
    all_f_tt = list(itertools.product([0, 1, 2], repeat=9))
    print(f"Total Arity 2 Search Space: {len(all_f_tt)} functions")
    
    print("\nPhase 1: Precomputing Bitmasks (This will take ~90 seconds)...")
    start_time = time.time()
    
    generator_masks = []
    for idx, (g_func, g_arity) in enumerate(generators):
        mask = 0
        for f_idx, f_tt in enumerate(all_f_tt):
            if check_commutes(f_tt, 2, g_func, g_arity):
                mask |= (1 << f_idx)
        generator_masks.append(mask)
        if (idx + 1) % 10 == 0:
            print(f"  ... precomputed {idx + 1}/{len(generators)} generator masks.")
            
    print(f"Phase 1 Complete! ({time.time() - start_time:.2f} seconds)")
    
    print("\nPhase 2: Monte Carlo Bitwise Intersection Hunt...")
    distinct_centralizers = set()
    
    # Include single generators
    for mask in generator_masks:
        distinct_centralizers.add(mask)
        
    # Include the "full" clone (centralizer of empty set)
    full_mask = (1 << len(all_f_tt)) - 1
    distinct_centralizers.add(full_mask)
    
    # We will test 500,000 random intersections
    num_iterations = 500000
    start_time = time.time()
    
    for _ in range(num_iterations):
        # Pick a random subset of generators (size 2 to 6)
        subset_size = random.randint(2, 6)
        subset_masks = random.sample(generator_masks, subset_size)
        
        # Intersect their centralizers using bitwise AND
        combined_mask = subset_masks[0]
        for m in subset_masks[1:]:
            combined_mask &= m
            
        distinct_centralizers.add(combined_mask)
        
    print(f"Phase 2 Complete! ({time.time() - start_time:.2f} seconds)")
    print("================================================================")
    print(f" TOTAL DISTINCT CENTRALIZER CLONES FOUND: {len(distinct_centralizers)}")
    print("================================================================")
    
    if len(distinct_centralizers) == 2986:
        print(" SUCCESS: We hit exactly Danil'chenko's number!")
    else:
        print(" Note: If this is less than 2986, the remaining centralizer clones")
        print("       must be mathematically identical at Arity 2, and only diverge")
        print("       at Arity 3 or higher! (Or we need more generators)")
