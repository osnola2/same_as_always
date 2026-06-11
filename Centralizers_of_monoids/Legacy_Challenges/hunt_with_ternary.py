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
        
    random.seed(42) # For reproducible randomness
    
    # 2. Add 100 random binary functions
    for _ in range(100):
        tt = tuple(random.choice([0, 1, 2]) for _ in range(9))
        generators.append((lambda x, y, t=tt: t[x*3 + y], 2))
        
    # 3. Add 300 random ternary functions
    for _ in range(300):
        tt = tuple(random.choice([0, 1, 2]) for _ in range(27))
        generators.append((lambda x, y, z, t=tt: t[x*9 + y*3 + z], 3))
        
    print(f"Total Generators: {len(generators)} (27 Unary, 100 Binary, 300 Ternary)")
    
    # Precompute all Arity 2 functions
    all_f_tt = list(itertools.product([0, 1, 2], repeat=9))
    print(f"Total Arity 2 Search Space: {len(all_f_tt)} functions")
    
    print("\nPhase 1: Precomputing Bitmasks (This will take ~10 minutes)...")
    start_time = time.time()
    
    generator_masks = []
    for idx, (g_func, g_arity) in enumerate(generators):
        mask = 0
        gen_start_time = time.time()
        
        for f_idx, f_tt in enumerate(all_f_tt):
            if check_commutes(f_tt, 2, g_func, g_arity):
                mask |= (1 << f_idx)
                
        generator_masks.append(mask)
        gen_elapsed = time.time() - gen_start_time
        
        # Print updates based on arity since ternary takes longer
        if g_arity == 3 or (idx + 1) % 25 == 0:
            print(f"  ... precomputed {idx + 1}/{len(generators)} masks. (Last took {gen_elapsed:.2f}s)")
            
    print(f"Phase 1 Complete! ({time.time() - start_time:.2f} seconds)")
    
    print("\nPhase 2: Monte Carlo Bitwise Intersection Hunt...")
    distinct_centralizers = set()
    
    # Include single generators
    for mask in generator_masks:
        distinct_centralizers.add(mask)
        
    # Include the full mask
    full_mask = (1 << len(all_f_tt)) - 1
    distinct_centralizers.add(full_mask)
        
    # We will test 500,000 random intersections
    num_iterations = 500000
    start_time = time.time()
    
    for _ in range(num_iterations):
        subset_size = random.randint(2, 6)
        subset_masks = random.sample(generator_masks, subset_size)
        
        combined_mask = subset_masks[0]
        for m in subset_masks[1:]:
            combined_mask &= m
            
        distinct_centralizers.add(combined_mask)
        
    print(f"Phase 2 Complete! ({time.time() - start_time:.2f} seconds)")
    print("================================================================")
    print(f" TOTAL DISTINCT CENTRALIZER CLONES FOUND: {len(distinct_centralizers)}")
    print("================================================================")
