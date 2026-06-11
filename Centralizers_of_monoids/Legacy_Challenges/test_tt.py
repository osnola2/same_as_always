from verify_atoms import atoms, generate_truth_table
tt19 = generate_truth_table(atoms[19], 2)
tt15 = generate_truth_table(atoms[15], 2)
print("TT19:", tt19)
print("TT15:", tt15)
print("Equal?", tt19 == tt15)

tt25 = generate_truth_table(atoms[25], 2)
print("TT25:", tt25)
print("Equal 19 and 25?", tt19 == tt25)
