import os
import itertools
from build_latex import atoms, formulas, get_arity

os.makedirs('../Modular_Engine', exist_ok=True)

with open('../Modular_Engine/core_math.py', 'w', encoding='utf-8') as f:
    f.write('"""\nCore Math Module.\n')
    f.write('Contains the hardcoded truth tables for the 44 foundational atoms.\n')
    f.write('Algebraic definitions are included as comments for reference.\n')
    f.write('"""\n\n')
    
    f.write('ATOMS = [\n')
    for idx, (func, formula) in enumerate(zip(atoms, formulas)):
        arity = get_arity(idx)
        tt = []
        for args in itertools.product([0, 1, 2], repeat=arity):
            tt.append(func(*args))
            
        f.write(f'    # Atom {idx+1}: {formula}\n')
        f.write(f'    ( {arity}, tuple({tt}) ),\n\n')
    f.write(']\n')
    
print("Successfully generated Modular_Engine/core_math.py")
