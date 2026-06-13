import itertools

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

# The 6 permutations of S3 as (s, s_inv) mappings
# Each mapping is a tuple of length 3: mapping[x] = s(x)
SUBSTITUTIONS = [
    # Identity
    ((0, 1, 2), (0, 1, 2)),
    # Swap 1 and 2 (ring_neg)
    ((0, 2, 1), (0, 2, 1)),
    # Swap 0 and 1 (ring_sub(1, x))
    ((1, 0, 2), (1, 0, 2)),
    # Swap 0 and 2 (ring_sub(2, x))
    ((2, 1, 0), (2, 1, 0)),
    # Cycle 0->2->1->0 (ring_add(x, 2))
    ((2, 0, 1), (1, 2, 0)),
    # Cycle 0->1->2->0 (ring_add(x, 1))
    ((1, 2, 0), (2, 0, 1))
]

def make_dual(tt, arity, s, s_inv):
    """
    Applies the substitution s and s_inv to the truth table tt.
    g(x1..xn) = s_inv(f(s(x1)..s(xn)))
    """
    new_tt = [0] * (3 ** arity)
    for idx in range(3 ** arity):
        digits = get_base3_digits(idx, arity)
        mapped_digits = [s[d] for d in digits]
        mapped_idx = get_val_from_base3(mapped_digits)
        
        val = tt[mapped_idx]
        new_tt[idx] = s_inv[val]
        
    return tuple(new_tt)

def generate_all_clones(atoms):
    """
    Given the list of (arity, tt) for the 44 atoms,
    generates the complete set of base functions under the S3 group.
    """
    unique_functions = set()
    for arity, tt in atoms:
        for s, s_inv in SUBSTITUTIONS:
            dual_tt = make_dual(tt, arity, s, s_inv)
            unique_functions.add((arity, dual_tt))
    return list(unique_functions)
