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
    print("Initializing The Ultimate Generator Pool...")
    generators = []
    
    # 1. Add all 27 unary functions
    for tt in itertools.product([0, 1, 2], repeat=3):
        generators.append((lambda x, t=tt: t[x], 1))
        
    # Precompute all Arity 2 functions truth tables first
    all_f_tt = list(itertools.product([0, 1, 2], repeat=9))
    print(f"Total Arity 2 Search Space: {len(all_f_tt)} functions")
    
    # 2. Add all 19,683 binary functions
    for tt in all_f_tt:
        generators.append((lambda x, y, t=tt: t[x*3 + y], 2))
        
    # 3. Add 300 random ternary functions
    random.seed(42) # For reproducible randomness
    for _ in range(300):
        tt = tuple(random.choice([0, 1, 2]) for _ in range(27))
        generators.append((lambda x, y, z, t=tt: t[x*9 + y*3 + z], 3))
        
    print(f"Total Generators: {len(generators)} (27 Unary, 19683 Binary, 300 Ternary)")
    
    print("\nPhase 1: Precomputing Bitmasks (This will take ~30 minutes)...")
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
        
        # Print progress less frequently to reduce console spam for 20k items
        if g_arity == 3 or (idx + 1) % 500 == 0:
            print(f"  ... precomputed {idx + 1}/{len(generators)} masks. (Last batch tracking...)")
            
    print(f"Phase 1 Complete! ({time.time() - start_time:.2f} seconds)")
    
    print("\nPhase 2: Monte Carlo Bitwise Intersection Hunt...")
    distinct_centralizers = set()
    
    # Include single generators
    for mask in generator_masks:
        distinct_centralizers.add(mask)
        
    # Include the full mask
    full_mask = (1 << len(all_f_tt)) - 1
    distinct_centralizers.add(full_mask)
        
    # We will test 1,000,000 random intersections using subset sizes of 1 to 3
    num_iterations = 1000000
    start_time = time.time()
    
    for _ in range(num_iterations):
        subset_size = random.randint(1, 3)
        subset_masks = random.sample(generator_masks, subset_size)
        
        combined_mask = subset_masks[0]
        for m in subset_masks[1:]:
            combined_mask &= m
            
        distinct_centralizers.add(combined_mask)
        
    print(f"Phase 2 Complete! ({time.time() - start_time:.2f} seconds)")
    print("================================================================")
    print(f" TOTAL DISTINCT CENTRALIZER CLONES FOUND: {len(distinct_centralizers)}")
    print("================================================================")
