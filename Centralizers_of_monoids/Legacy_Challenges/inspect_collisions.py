from verify_atoms import atoms, generate_truth_table

# Let's inspect the first collision: Atom 14 (beta_2) and Atom 4 (beta)
tt14 = generate_truth_table(atoms[14], 2)
tt4 = generate_truth_table(atoms[4], 1)
print("beta_2(x,y):", tt14)
print("beta(x):", tt4)

tt19 = generate_truth_table(atoms[19], 2)
tt15 = generate_truth_table(atoms[15], 2)
print("beta_9(x,y):", tt19)
print("beta_5(x,y):", tt15)

tt25 = generate_truth_table(atoms[25], 2)
print("zeta_2(x,y):", tt25)
