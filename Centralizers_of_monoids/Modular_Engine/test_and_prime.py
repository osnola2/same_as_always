import itertools

def ring_add(x, y): return (x + y) % 3
def ring_sub(x, y): return (x - y) % 3
def ring_mul(x, y): return (x * y) % 3
def ring_neg(x): return (0 - x) % 3
def neg(x): return [2, 0, 0][x]
def inv(x): return [1, 2, 1][x]
def bot(x): return max(x, neg(x))
def imp(x, y): return 2 if x <= y else y
def sim(x, y): return min(imp(x,y), imp(y,x))
def nabla_true(x, y): return imp(sim(x,y), x)
def and_prime(x, y):
    # Try the alternative: 2 if both > 0 else 0
    if x == 0 or y == 0: return 0
    return 2

def maj(x, y, z): return sorted([x, y, z])[1]
def aux_e1(x, y): return max(and_prime(x, y), neg(max(x, y)))

import sys
sys.path.append("../Clone_Machinery")
from build_latex import atoms, get_arity

def get_base3_digits(val, num_digits):
    digits = []
    for _ in range(num_digits):
        digits.append(val % 3)
        val //= 3
    return digits[::-1]

def get_val_from_base3(digits):
    val = 0
    for d in digits:
        val = val * 3 + d
    return val

SUBSTITUTIONS = [
    ((0, 1, 2), (0, 1, 2)), ((0, 2, 1), (0, 2, 1)), ((1, 0, 2), (1, 0, 2)),
    ((2, 1, 0), (2, 1, 0)), ((2, 0, 1), (1, 2, 0)), ((1, 2, 0), (2, 0, 1))
]

def make_dual(tt, arity, s, s_inv):
    new_tt = [0] * (3 ** arity)
    for idx in range(3 ** arity):
        digits = get_base3_digits(idx, arity)
        mapped_digits = [s[d] for d in digits]
        mapped_idx = get_val_from_base3(mapped_digits)
        val = tt[mapped_idx]
        new_tt[idx] = s_inv[val]
    return tuple(new_tt)

import build_latex

def test_new_and_prime():
    # Inject the modified and_prime
    build_latex.and_prime = and_prime
    
    all_unique = set()
    for idx, func in enumerate(build_latex.atoms):
        arity = build_latex.get_arity(idx)
        tt = []
        for args in itertools.product([0, 1, 2], repeat=arity):
            tt.append(func(*args))
        
        tt = tuple(tt)
        for s, s_inv in SUBSTITUTIONS:
            dual_tt = make_dual(tt, arity, s, s_inv)
            all_unique.add((arity, dual_tt))
            
    print(f"Total unique functions generated with modified and_prime: {len(all_unique)}")

if __name__ == '__main__':
    test_new_and_prime()

