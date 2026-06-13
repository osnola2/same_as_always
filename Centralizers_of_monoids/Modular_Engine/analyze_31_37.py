from core_math import ATOMS
from permutations import SUBSTITUTIONS, make_dual

# Atom 31 is index 30, Atom 37 is index 36
arity31, tt31 = ATOMS[30]
arity37, tt37 = ATOMS[36]

orbit37 = []
for s, s_inv in SUBSTITUTIONS:
    orbit37.append((s, s_inv, make_dual(tt37, arity37, s, s_inv)))

for s, s_inv, dual37 in orbit37:
    diff = sum(1 for a, b in zip(tt31, dual37) if a != b)
    if diff == 1:
        print(f"Atom 31 and Dual of Atom 37 (under {s}) differ by 1!")
        for i, (a, b) in enumerate(zip(tt31, dual37)):
            if a != b:
                print(f"  At index {i} (base 3: {i//9}{(i//3)%3}{i%3}), Atom 31 = {a}, Atom 37 Dual = {b}")

