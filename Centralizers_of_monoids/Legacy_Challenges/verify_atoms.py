import itertools

# Ring operations (domain is 0, 1, 2)
def ring_add(x, y): return (x + y) % 3
def ring_sub(x, y): return (x - y) % 3
def ring_mul(x, y): return (2 * x * y) % 3
def ring_neg(x): return (0 - x) % 3

# Logical operations
def imp(x, y): return 2 if x <= y else y
def neg(x): return imp(x, 0)
def bot(x): return max(x, neg(x))
def inv(x): return ring_sub(2, neg(ring_sub(2, x)))
def sim(x, y): return min(imp(x,y), imp(y,x))
def nabla(x, y): return imp(sim(x,y), x)
def maj(x,y,z): return max(min(x,y), min(x,z), min(y,z))
def and_prime(x, y): return ring_neg(min(ring_neg(x), ring_neg(y)))

# The 44 Atoms
atoms = [
    # Arity 1
    lambda x: x,
    lambda x: 0,
    lambda x: ring_neg(x),
    lambda x: ring_neg(inv(inv(x))),
    lambda x: neg(neg(x)),
    lambda x: neg(x),
    lambda x: ring_add(x, 2),
    
    # Arity 2
    lambda x,y: ring_sub(2, bot(imp(y,x))),
    lambda x,y: ring_sub(2, bot(ring_mul(x,y))),
    lambda x,y: ring_neg(inv(inv(max(x,y)))),
    lambda x,y: ring_sub(sim(inv(x), inv(y)), 2),
    lambda x,y: ring_neg(inv(inv(min(x,y)))),
    lambda x,y: min(inv(inv(x)), y),
    lambda x,y: neg(neg(min(x,y))),
    lambda x,y: nabla(x, neg(neg(min(x,y)))),
    lambda x,y: neg(neg(nabla(x,y))),
    lambda x,y: nabla(neg(neg(x)), inv(inv(y))),
    lambda x,y: nabla(neg(neg(x)), neg(ring_add(y,2))),
    lambda x,y: imp(neg(y), x),
    lambda x,y: nabla(nabla(x, neg(neg(min(x,y)))), y), # beta_9 = beta_2 nabla y
    lambda x,y: ring_neg(ring_add(x,y)),
    lambda x,y: ring_add(inv(inv(ring_sub(x,y))), y),
    lambda x,y: min(x, neg(neg(y))),
    lambda x,y: and_prime(x, bot(y)),
    lambda x,y: ring_mul(x, bot(ring_mul(x,y))),
    lambda x,y: nabla(x, min(neg(x), y)),
    lambda x,y: imp(imp(x,y), x),
    lambda x,y: ring_mul(x, bot(ring_sub(y, 2))),
    lambda x,y: min(x,y),
    lambda x,y: max(x,y),
    
    # Arity 3
    lambda x,y,z: neg(neg(sim(x, sim(y,z)))),
    lambda x,y,z: neg(neg(maj(x,y,z))),
    lambda x,y,z: ring_sub(ring_add(x,2), nabla(ring_sub(ring_add(z,2), x), ring_sub(ring_add(x,2), y))),
    lambda x,y,z: ring_mul(x, ring_mul(y, z)),
    lambda x,y,z: min(min(x,y), z),
    lambda x,y,z: and_prime(x, min(bot(y), bot(z))),
    lambda x,y,z: nabla(min(nabla(min(x,neg(y)), min(neg(x),y)), neg(z)), min(neg(nabla(min(x,neg(y)), min(neg(x),y))), z)), # circ(circ(x,y), z) where circ(a,b) = nabla(min(a,neg(b)), min(neg(a),b))
    lambda x,y,z: nabla(min(x, neg(y)), min(nabla(x,y), neg(z))),
    lambda x,y,z: ring_mul(x, bot(ring_mul(ring_mul(x,y), neg(z)))),
    lambda x,y,z: min(x, nabla(neg(y), neg(neg(z)))),
    lambda x,y,z: min(min(sim(x, sim(y,z)), sim(y, sim(z,x))), sim(z, sim(x,y))),
    lambda x,y,z: ring_mul(nabla(neg(min(nabla(x, min(neg(x), y)), z)), min(ring_mul(x,z), ring_mul(y,z))), z),
    lambda x,y,z: min(imp(imp(x,y), x), imp(imp(x,z), x)),
    lambda x,y,z: maj(x,y,z)
]

# Dual substitutions
# Format: (s, s_inv)
substitutions = [
    (lambda x: x, lambda x: x),                               # identity
    (lambda x: ring_neg(x), lambda x: ring_neg(x)),           # -x
    (lambda x: ring_sub(1, x), lambda x: ring_sub(1, x)),     # tau - x
    (lambda x: ring_sub(2, x), lambda x: ring_sub(2, x)),     # 1 - x
    (lambda x: ring_add(x, 2), lambda x: ring_add(x, 1)),     # x + 1
    (lambda x: ring_add(x, 1), lambda x: ring_add(x, 2))      # x + tau
]

def generate_truth_table(func, arity):
    tt = []
    for args in itertools.product([0, 1, 2], repeat=3):
        # We evaluate as arity 3 regardless of base arity to easily compare
        # For arity 1: f(x)
        # For arity 2: f(x, y)
        if arity == 1: val = func(args[0])
        elif arity == 2: val = func(args[0], args[1])
        else: val = func(args[0], args[1], args[2])
        tt.append(val)
    return tuple(tt)

def get_arity(idx):
    if idx < 7: return 1
    if idx < 30: return 2
    return 3

if __name__ == "__main__":
    unique_functions = set()
    
    for atom_idx, atom_func in enumerate(atoms):
        arity = get_arity(atom_idx)
        initial_len = len(unique_functions)
        
        for s, s_inv in substitutions:
            # Create dual function
            def make_dual(f, s_fn, s_inv_fn, a):
                if a == 1:
                    return lambda x: s_fn(f(s_inv_fn(x)))
                elif a == 2:
                    return lambda x, y: s_fn(f(s_inv_fn(x), s_inv_fn(y)))
                else:
                    return lambda x, y, z: s_fn(f(s_inv_fn(x), s_inv_fn(y), s_inv_fn(z)))
            
            dual_func = make_dual(atom_func, s, s_inv, arity)
            tt = generate_truth_table(dual_func, arity)
            unique_functions.add(tt)
            
        added = len(unique_functions) - initial_len
        print(f"Atom {atom_idx}: Added {added} unique duals")
            
    print(f"Total Unique Generating Functions Found: {len(unique_functions)}")
