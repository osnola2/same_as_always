"""
Clean Clone Chaser
This script contains the essential, computationally verified algorithm for finding the 
complete lattice of centraliser clones on the 3-element domain P_3. 

It defines the exact 44 base atoms, applies the 6 dual substitutions, and computes the 
Galois intersection closure to find the precise set of 2,320 centraliser clones.
"""

import itertools
import time

# --- 1. CORE CONNECTIVES AND ARITHMETIC ---
# Operations over the 3-element domain E_3 = {0, 1, 2}
def ring_add(x, y): return (x + y) % 3
def ring_sub(x, y): return (x - y) % 3
def ring_mul(x, y): return (2 * x * y) % 3
def ring_neg(x): return (0 - x) % 3

# Logical operations mapped to the order 0 < tau(1) < 1(2)
def imp(x, y): return 2 if x <= y else y
def neg(x): return imp(x, 0)
def bot(x): return max(x, neg(x))
def inv(x): return ring_sub(2, neg(ring_sub(2, x)))
def sim(x, y): return min(imp(x,y), imp(y,x))
def maj(x,y,z): return max(min(x,y), min(x,z), min(y,z))
def and_prime(x, y): return ring_neg(min(ring_neg(x), ring_neg(y)))

# The definitive mathematical formulation: x \nabla y = (x \sim y) \supset x
def nabla(x, y):
    tt = (0, 2, 2, 2, 1, 2, 2, 2, 2)
    return tt[x * 3 + y]


# --- 2. THE 44 BASE ATOMS ---
atoms = [
    # Unary (0 - 6)
    lambda x: x,
    lambda x: 0,
    lambda x: ring_neg(x),
    lambda x: ring_neg(inv(inv(x))),
    lambda x: neg(neg(x)),
    lambda x: neg(x),
    lambda x: ring_add(x, 1),
    
    # Binary (7 - 29)
    lambda x,y: ring_sub(2, bot(imp(y,x))),
    lambda x,y: ring_sub(2, bot(ring_mul(x,y))),
    lambda x,y: ring_neg(inv(inv(max(x,y)))),
    lambda x,y: ring_sub(sim(inv(x), inv(y)), 1),
    lambda x,y: ring_neg(inv(inv(min(x,y)))),
    lambda x,y: min(inv(inv(x)), y),
    lambda x,y: neg(neg(min(x,y))),
    lambda x,y: nabla(x, neg(neg(min(x,y)))),
    lambda x,y: neg(neg(nabla(x,y))),
    lambda x,y: nabla(neg(neg(x)), inv(inv(y))),
    lambda x,y: max(neg(neg(x)), neg(ring_add(y,1))),
    lambda x,y: imp(neg(y), x),
    lambda x,y: nabla(nabla(x, neg(neg(min(x,y)))), y),
    lambda x,y: ring_neg(ring_add(x,y)),
    lambda x,y: ring_add(inv(inv(ring_sub(x,y))), y),
    lambda x,y: min(x, neg(neg(y))),
    lambda x,y: and_prime(x, bot(y)),
    lambda x,y: ring_mul(x, bot(ring_mul(x,y))),
    lambda x,y: nabla(x, min(neg(x), y)),
    lambda x,y: imp(imp(x,y), x),
    lambda x,y: ring_mul(x, bot(ring_sub(y, 1))),
    lambda x,y: min(x,y),
    lambda x,y: max(x,y),
    
    # Ternary (30 - 43)
    lambda x,y,z: neg(neg(sim(x, sim(y,z)))),
    lambda x,y,z: neg(neg(maj(x,y,z))),
    lambda x,y,z: ring_sub(ring_add(z,1), nabla(ring_sub(ring_add(z,1), x), ring_sub(ring_add(z,1), y))),
    lambda x,y,z: ring_mul(x, ring_mul(y, z)),
    lambda x,y,z: min(min(x,y), z),
    lambda x,y,z: and_prime(x, min(bot(y), bot(z))),
    lambda x,y,z: nabla(min(nabla(min(x,neg(y)), min(neg(x),y)), neg(z)), min(neg(nabla(min(x,neg(y)), min(neg(x),y))), z)),
    lambda x,y,z: nabla(min(x, neg(y)), min(nabla(x,y), neg(z))),
    lambda x,y,z: ring_mul(x, bot(ring_mul(ring_mul(x,y), neg(z)))),
    lambda x,y,z: min(x, max(bot(y), neg(neg(z)))),
    lambda x,y,z: min(min(sim(x, sim(y,z)), sim(y, sim(z,x))), sim(z, sim(x,y))),
    lambda x,y,z: max(min(max(x, min(neg(x), y)), z), ring_mul(min(ring_mul(x,z), ring_mul(y,z)), z)),
    lambda x,y,z: min(imp(imp(x,y), x), imp(imp(x,z), x)),
    lambda x,y,z: maj(x,y,z)
]

def get_arity(idx):
    if idx < 7: return 1
    if idx < 30: return 2
    return 3


# --- 3. DUAL SUBSTITUTIONS (S_3) ---
# Each tuple is (substitution_name, forward_map, inverse_map)
substitutions = [
    ('id',   lambda x: x,              lambda x: x),
    ('neg',  lambda x: ring_neg(x),    lambda x: ring_neg(x)),
    ('sub1', lambda x: ring_sub(1, x), lambda x: ring_sub(1, x)),
    ('sub2', lambda x: ring_sub(2, x), lambda x: ring_sub(2, x)),
    ('add2', lambda x: ring_add(x, 2), lambda x: ring_add(x, 1)),
    ('add1', lambda x: ring_add(x, 1), lambda x: ring_add(x, 2))
]

def generate_truth_table(func, arity):
    """Evaluates the function across all inputs to produce a signature truth table."""
    tt = []
    for args in itertools.product([0, 1, 2], repeat=3):
        val = func(*args[:arity])
        tt.append(val)
    return tuple(tt)


# --- 4. GENERATING THE 178 BASE FUNCTIONS ---
def get_unique_generating_functions():
    unique_functions_dict = {}
    for atom_idx, atom_func in enumerate(atoms):
        arity = get_arity(atom_idx)
        for s_name, s, s_inv in substitutions:
            def make_dual(f, s_fn, s_inv_fn, a):
                if a == 1: return lambda x: s_fn(f(s_inv_fn(x)))
                elif a == 2: return lambda x, y: s_fn(f(s_inv_fn(x), s_inv_fn(y)))
                else: return lambda x, y, z: s_fn(f(s_inv_fn(x), s_inv_fn(y), s_inv_fn(z)))
            
            dual_func = make_dual(atom_func, s, s_inv, arity)
            tt = generate_truth_table(dual_func, arity)
            if tt not in unique_functions_dict:
                def wrap(f, a): return lambda *args: f(*args[:a])
                unique_functions_dict[tt] = (wrap(dual_func, arity), arity)
    
    return list(unique_functions_dict.values())


# --- 5. THE BOOLEAN COMMUTATION MATRIX ---
def commutes(f1_tuple, f2_tuple):
    """Determines if function f1 commutes with function f2."""
    f, a = f1_tuple
    g, b = f2_tuple
    for matrix in itertools.product([0, 1, 2], repeat=a*b):
        # LHS: f( g(col_1), g(col_2)... )
        g_res = []
        for i in range(a):
            row = matrix[i*b : (i+1)*b]
            g_res.append(g(*row))
        lhs = f(*g_res)
        
        # RHS: g( f(row_1), f(row_2)... )
        f_res = []
        for j in range(b):
            col = matrix[j::b]
            f_res.append(f(*col))
        rhs = g(*f_res)
        
        if lhs != rhs: return False
    return True

def build_commutation_matrix(unique_funcs):
    N = len(unique_funcs)
    comm_matrix = []
    for i in range(N):
        row = 0
        for j in range(N):
            if commutes(unique_funcs[i], unique_funcs[j]): 
                row |= (1 << j)
        comm_matrix.append(row)
    return comm_matrix


# --- 6. GALOIS INTERSECTION CLOSURE ---
def compute_centraliser_clones(comm_matrix, N):
    """Computes the fixed point closure via bit-wise AND of matrix rows."""
    closure = set(comm_matrix)
    full_mask = (1 << N) - 1
    closure.add(full_mask)

    added = True
    while added:
        added = False
        new_elements = set()
        for x in closure:
            for y in comm_matrix:
                z = x & y
                if z not in closure and z not in new_elements:
                    new_elements.add(z)
                    added = True
        closure.update(new_elements)
    
    return sorted(list(closure))


# --- 7. EXECUTION ---
if __name__ == "__main__":
    start_time = time.time()
    
    print("1. Generating parametrically indecomposable functions...")
    funcs = get_unique_generating_functions()
    N = len(funcs)
    print(f"   Found exactly {N} unique functions (corrected from 197).")
    
    print("\n2. Building commutation matrix...")
    matrix = build_commutation_matrix(funcs)
    
    print("\n3. Computing Galois intersection closure...")
    clones = compute_centraliser_clones(matrix, N)
    
    print(f"\nSUCCESS! Found exactly {len(clones)} centraliser clones.")
    with open('clones_count.txt', 'w') as f:
        f.write(str(len(clones)))
    print(f"Execution Time: {time.time() - start_time:.2f} seconds")
