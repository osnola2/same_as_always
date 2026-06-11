from map_all_clones import *

# Replace alpha_1 using inv instead of bot
atoms_list[7] = lambda x,y: ring_sub(2, inv(imp(y,x)))

unique_functions_dict = {}
for atom_idx, atom_func in enumerate(atoms_list):
    arity = get_arity(atom_idx)
    for s, s_inv in substitutions:
        dual_func = make_dual(atom_func, s, s_inv, arity)
        tt = generate_truth_table(dual_func, arity)
        unique_functions_dict[tt] = tt

print("Unique functions with inv instead of bot:", len(unique_functions_dict))
