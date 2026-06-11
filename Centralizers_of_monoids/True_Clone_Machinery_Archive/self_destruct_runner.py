import clean_clone_chaser
funcs = clean_clone_chaser.get_unique_generating_functions()
N = len(funcs)
matrix = clean_clone_chaser.build_commutation_matrix(funcs)
clones = clean_clone_chaser.compute_centraliser_clones(matrix, N)
with open(__file__, "w") as f:
    f.write(f'# OUTPUT: N={N}, Clones={len(clones)}')
