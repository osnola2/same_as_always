import itertools
from verify_atoms import atoms, substitutions, get_arity

# Replace nabla with max as deduced from the OCR error!
def nabla(x, y): return max(x, y)

def ring_add(x, y): return (x + y) % 3
def ring_sub(x, y): return (x - y) % 3
def ring_mul(x, y): return (2 * x * y) % 3
def ring_neg(x): return (0 - x) % 3
def imp(x, y): return 2 if x <= y else y
def neg(x): return imp(x, 0)
def bot(x): return max(x, neg(x))
def inv(x): return ring_sub(2, neg(ring_sub(2, x)))
def sim(x, y): return min(imp(x,y), imp(y,x))
def maj(x,y,z): return max(min(x,y), min(x,z), min(y,z))
def and_prime(x, y): return ring_neg(min(ring_neg(x), ring_neg(y)))

atoms_list = [
    lambda x: x,
    lambda x: 0,
    lambda x: ring_neg(x),
    lambda x: ring_neg(inv(inv(x))),
    lambda x: neg(neg(x)),
    lambda x: neg(x),
    lambda x: ring_add(x, 2),
    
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
    lambda x,y: nabla(nabla(x, neg(neg(min(x,y)))), y),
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
    
    lambda x,y,z: neg(neg(sim(x, sim(y,z)))),
    lambda x,y,z: neg(neg(maj(x,y,z))),
    lambda x,y,z: ring_sub(ring_add(x,2), nabla(ring_sub(ring_add(z,2), x), ring_sub(ring_add(x,2), y))),
    lambda x,y,z: ring_mul(x, ring_mul(y, z)),
    lambda x,y,z: min(min(x,y), z),
    lambda x,y,z: and_prime(x, min(bot(y), bot(z))),
    lambda x,y,z: nabla(min(nabla(min(x,neg(y)), min(neg(x),y)), neg(z)), min(neg(nabla(min(x,neg(y)), min(neg(x),y))), z)),
    lambda x,y,z: nabla(min(x, neg(y)), min(nabla(x,y), neg(z))),
    lambda x,y,z: ring_mul(x, bot(ring_mul(ring_mul(x,y), neg(z)))),
    lambda x,y,z: min(x, nabla(neg(y), neg(neg(z)))),
    lambda x,y,z: min(min(sim(x, sim(y,z)), sim(y, sim(z,x))), sim(z, sim(x,y))),
    lambda x,y,z: ring_mul(nabla(neg(min(nabla(x, min(neg(x), y)), z)), min(ring_mul(x,z), ring_mul(y,z))), z),
    lambda x,y,z: min(imp(imp(x,y), x), imp(imp(x,z), x)),
    lambda x,y,z: maj(x,y,z)
]

def make_dual(f, s_fn, s_inv_fn, a):
    if a == 1: return lambda x: s_fn(f(s_inv_fn(x)))
    elif a == 2: return lambda x, y: s_fn(f(s_inv_fn(x), s_inv_fn(y)))
    else: return lambda x, y, z: s_fn(f(s_inv_fn(x), s_inv_fn(y), s_inv_fn(z)))

def generate_truth_table(func, arity):
    tt = []
    for args in itertools.product([0, 1, 2], repeat=3):
        if arity == 1: val = func(args[0])
        elif arity == 2: val = func(args[0], args[1])
        else: val = func(args[0], args[1], args[2])
        tt.append(val)
    return tuple(tt)

# 1. Generate the 197 unique functions
unique_functions_dict = {}
for atom_idx, atom_func in enumerate(atoms_list):
    arity = get_arity(atom_idx)
    for s, s_inv in substitutions:
        dual_func = make_dual(atom_func, s, s_inv, arity)
        tt = generate_truth_table(dual_func, arity)
        if tt not in unique_functions_dict:
            # Create a clean lambda that takes *args to handle any arity correctly
            # We must bind the current dual_func
            def wrap(f, a):
                return lambda *args: f(*args[:a])
            unique_functions_dict[tt] = (wrap(dual_func, arity), arity)

unique_funcs = list(unique_functions_dict.values())
N = len(unique_funcs)
print(f"Generated {N} unique parametrically indecomposable functions.")

# 2. Check commutation
def commutes(f1_tuple, f2_tuple):
    f, a = f1_tuple
    g, b = f2_tuple
    
    # We need to evaluate over all a x b matrices
    # A matrix has 'a' rows and 'b' cols
    for matrix in itertools.product([0, 1, 2], repeat=a*b):
        # matrix is flat, length a*b
        # rows: matrix[i*b : (i+1)*b] for i in range(a)
        # cols: matrix[j::b] for j in range(b)
        
        # Eval f(g(row1), g(row2), ...)
        g_res = []
        for i in range(a):
            row = matrix[i*b : (i+1)*b]
            g_res.append(g(*row))
        lhs = f(*g_res)
        
        # Eval g(f(col1), f(col2), ...)
        f_res = []
        for j in range(b):
            col = matrix[j::b]
            f_res.append(f(*col))
        rhs = g(*f_res)
        
        if lhs != rhs:
            return False
    return True

print("Computing commutation matrix...")
comm_matrix = []
for i in range(N):
    row = 0
    for j in range(N):
        if commutes(unique_funcs[i], unique_funcs[j]):
            row |= (1 << j)
    comm_matrix.append(row)

# 3. Bitwise AND closure
print("Computing lattice closure...")
closure = set(comm_matrix)

# We include the 'all 1s' mask (the centralizer of the empty set)
full_mask = (1 << N) - 1
closure.add(full_mask)

added = True
while added:
    added = False
    new_elements = set()
    for x in closure:
        for y in comm_matrix: # We only need to intersect with the 197 base centralizers!
            z = x & y
            if z not in closure and z not in new_elements:
                new_elements.add(z)
                added = True
    closure.update(new_elements)
    print(f"Current closure size: {len(closure)}")

print(f"Final number of centraliser clones: {len(closure)}")
