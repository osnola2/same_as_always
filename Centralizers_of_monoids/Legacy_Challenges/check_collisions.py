import itertools
from verify_atoms import atoms, substitutions, generate_truth_table, get_arity

unique_functions = {}
for atom_idx, atom_func in enumerate(atoms):
    arity = get_arity(atom_idx)
    for s_idx, (s, s_inv) in enumerate(substitutions):
        def make_dual(f, s_fn, s_inv_fn, a):
            if a == 1: return lambda x: s_fn(f(s_inv_fn(x)))
            elif a == 2: return lambda x, y: s_fn(f(s_inv_fn(x), s_inv_fn(y)))
            else: return lambda x, y, z: s_fn(f(s_inv_fn(x), s_inv_fn(y), s_inv_fn(z)))
        
        dual_func = make_dual(atom_func, s, s_inv, arity)
        tt = generate_truth_table(dual_func, arity)
        
        if tt not in unique_functions:
            unique_functions[tt] = (atom_idx, s_idx)

for atom_idx, atom_func in enumerate(atoms):
    tt = generate_truth_table(atom_func, get_arity(atom_idx))
    if unique_functions[tt][0] != atom_idx:
        print(f"Atom {atom_idx} collided with Atom {unique_functions[tt][0]} (sub {unique_functions[tt][1]})")
