import itertools
from typing import List, Callable, Dict, Tuple

# ==========================================
# 1. Define the 4 unary boolean operations
# ==========================================
def I(x: int) -> int: return x
def N(x: int) -> int: return 1 - x
def Z(x: int) -> int: return 0
def O(x: int) -> int: return 1

monoids: Dict[str, List[Callable[[int], int]]] = {
    'M1 ({I})': [I],
    'M2 ({I, Z, O})': [I, Z, O],
    'M3 ({I, N})': [I, N],
    'M4 ({I, Z})': [I, Z],
    'M5 ({I, O})': [I, O],
    'M6 ({I, N, Z, O})': [I, N, Z, O]
}

# ==========================================
# 2. Analytical Size Calculation
# ==========================================
def analytical_centralizer_size(m_name: str, n: int) -> int:
    """
    Computes the size of the centralizer of a given unary monoid for arity n
    using exact algebraic combinatorial formulas.
    """
    if m_name == 'M1 ({I})':
        # All functions: 2^(2^n)
        return 1 << (1 << n)
    elif m_name == 'M2 ({I, Z, O})':
        # Preserves 0 and 1: 2^(2^n - 2)
        if n == 1: return 1 # Special case for 2^0
        return 1 << ((1 << n) - 2)
    elif m_name == 'M3 ({I, N})':
        # Self-dual functions: 2^(2^(n-1))
        return 1 << (1 << (n - 1))
    elif m_name == 'M4 ({I, Z})' or m_name == 'M5 ({I, O})':
        # Preserves 0 (or 1): 2^(2^n - 1)
        if n == 1 and m_name == 'M4 ({I, Z})': return 2
        if n == 1 and m_name == 'M5 ({I, O})': return 2
        return 1 << ((1 << n) - 1)
    elif m_name == 'M6 ({I, N, Z, O})':
        # Self-dual AND preserves 0/1
        if n == 1: return 1
        return 1 << ((1 << (n - 1)) - 1)
    
    return 0

# ==========================================
# 3. Brute-force logic (kept for n <= 2 truth tables)
# ==========================================
def evaluate_f(f_truth_table: Tuple[int, ...], args: Tuple[int, ...]) -> int:
    index = 0
    for val in args:
        index = (index << 1) | val
    return f_truth_table[index]

def check_commutes(f_truth_table: Tuple[int, ...], m: Callable[[int], int], arity: int) -> bool:
    for inputs in itertools.product([0, 1], repeat=arity):
        m_inputs = tuple(m(x) for x in inputs)
        if evaluate_f(f_truth_table, m_inputs) != m(evaluate_f(f_truth_table, inputs)):
            return False
    return True

def generate_centralizer(monoid: List[Callable[[int], int]], arity: int) -> List[Tuple[int, ...]]:
    centralizer = []
    num_inputs = 1 << arity
    for f_truth_table in itertools.product([0, 1], repeat=num_inputs):
        if all(check_commutes(f_truth_table, m, arity) for m in monoid):
            centralizer.append(f_truth_table)
    return centralizer

# ==========================================
# 4. Main Execution
# ==========================================
if __name__ == "__main__":
    print("Generating Centralizers for Transformation Monoids over {0, 1} (ANALYTICAL)\n")
    
    # We can now easily compute up to arity 6 (or more) instantly!
    for n in [1, 2, 3, 4, 5, 6]:
        total_search_space = 1 << (1 << n)
        print(f"{'='*70}")
        print(f" Evaluating for Arity n = {n} (Search Space: {total_search_space} functions)")
        print(f"{'='*70}")
        
        for m_name, m_funcs in monoids.items():
            calc_size = analytical_centralizer_size(m_name, n)
            print(f"Monoid {m_name}")
            print(f"-> Analytical Centralizer size: {calc_size}")
            
            # For arity 1 and 2, verify with brute-force and print exact functions
            if n <= 2:
                cent = tuple(generate_centralizer(m_funcs, n))
                assert len(cent) == calc_size, f"Mismatch: Analytical {calc_size} vs Brute-force {len(cent)}"
                print("-> Truth Tables (verified via brute-force):")
                for f_truth_table in cent:
                    print(f"   {f_truth_table}")
            print("-" * 40)
        print("\n")
