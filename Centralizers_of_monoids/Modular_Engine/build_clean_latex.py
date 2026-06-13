import itertools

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
    lambda x,y,z: min(x, nabla(bot(y), neg(neg(z)))),
    lambda x,y,z: min(min(sim(x, sim(y,z)), sim(y, sim(z,x))), sim(z, sim(x,y))),
    lambda x,y,z: nabla(min(nabla(x, min(neg(x), y)), z), ring_mul(min(ring_mul(x, y), ring_mul(y, z)), z)),
    lambda x,y,z: min(imp(imp(x,y), x), imp(imp(x,z), x)),
    lambda x,y,z: maj(x,y,z)
]

formulas = [
    r'f_1(x) \, (x) = x', r'f_2(x) \, (\alpha) = 0', r'f_3(x) \, (\alpha_0) = -x', r'f_4(x) \, (\alpha_3) = -inv(inv(x))',
    r'f_5(x) \, (\beta) = \neg\neg x', r'f_6(x) \, (\beta_0) = \neg x', r'f_7(x) \, (\iota) = x + 1',
    r'f_8(x,y) \, (\alpha_1) = 2 - \bot(y \supset x)', r'f_9(x,y) \, (\alpha_2) = 2 - \bot(x \cdot y)',
    r'f_{10}(x,y) \, (\alpha_4) = -inv(inv(x \vee y))', r'f_{11}(x,y) \, (\alpha_5) = (inv(x) \sim inv(y)) - 1',
    r'f_{12}(x,y) \, (\alpha_6) = -inv(inv(x \land y))', r'f_{13}(x,y) \, (\alpha_7) = inv(inv(x)) \land y',
    r'f_{14}(x,y) \, (\beta_1) = \neg\neg(x \land y)', r'f_{15}(x,y) \, (\beta_2) = x \nabla \neg\neg(x \land y)',
    r'f_{16}(x,y) \, (\beta_5) = \neg\neg(x \nabla y)', r'f_{17}(x,y) \, (\beta_6) = \neg\neg x \nabla inv(inv(y))',
    r'f_{18}(x,y) \, (\beta_7) = \neg\neg x \vee \neg(y+1)', r'f_{19}(x,y) \, (\beta_8) = \neg y \supset x',
    r'f_{20}(x,y) \, (\beta_9) = (x \nabla \neg\neg(x \land y)) \nabla y', r'f_{21}(x,y) \, (\gamma) = -(x + y)',
    r'f_{22}(x,y) \, (\gamma_1) = inv(inv(x - y)) + y', r'f_{23}(x,y) \, (\delta) = x \land \neg\neg y',
    r"f_{24}(x,y) \, (\varepsilon) = x \land' \bot y", r'f_{25}(x,y) \, (\zeta_1) = x \cdot \bot(x \cdot y)',
    r'f_{26}(x,y) \, (\zeta_2) = x \nabla (\neg x \land y)', r'f_{27}(x,y) \, (\eta) = (x \supset y) \supset x',
    r'f_{28}(x,y) \, (\theta) = x \cdot \bot(y - 1)', r'f_{29}(x,y) \, (\varkappa) = x \land y', r'f_{30}(x,y) \, (\lambda) = x \vee y',
    r'f_{31}(x,y,z) \, (\beta_3) = \neg\neg(x \sim (y \sim z))', r'f_{32}(x,y,z) \, (\beta_4) = \neg\neg maj(x,y,z)',
    r'f_{33}(x,y,z) \, (\gamma_0) = (z+1) - (((z+1)-x) \nabla ((z+1)-y))', r'f_{34}(x,y,z) \, (\delta_0) = x \cdot (y \cdot z)',
    r"f_{35}(x,y,z) \, (\delta_1) = x \land y \land z", r"f_{36}(x,y,z) \, (\varepsilon_0) = x \land' (\bot y \land \bot z)",
    r"f_{37}(x,y,z) \, (\varepsilon_1) = (((x \land \neg y) \nabla (\neg x \land y)) \land \neg z) \nabla (\neg((x \land \neg y) \nabla (\neg x \land y)) \land z)",
    r"f_{38}(x,y,z) \, (\varepsilon_2) = (x \land \neg y) \nabla ((x \nabla y) \land \neg z)",
    r'f_{39}(x,y,z) \, (\zeta) = x \cdot \bot(x \cdot y \cdot \neg z)', r'f_{40}(x,y,z) \, (\zeta_0) = x \land (\bot y \nabla \neg\neg z)',
    r'f_{41}(x,y,z) \, (\zeta_3) = (x \sim (y \sim z)) \land (y \sim (z \sim x)) \land (z \sim (x \sim y))',
    r'f_{42}(x,y,z) \, (\zeta_4) = ((x \nabla (\neg x \land y)) \land z) \nabla ((x \cdot y \land y \cdot z) \cdot z)',
    r'f_{43}(x,y,z) \, (\eta_0) = ((x \supset y) \supset x) \land ((x \supset z) \supset x)', r'f_{44}(x,y,z) \, (\mu) = maj(x,y,z)'
]

atom_pages = [
    268, 268, 268, 268, 268, 268, 268,
    277, 277, 277, 277, 277, 277, 268, 276,
    276, 276, 276, 276, 276, 268, 268, 268,
    268, 279, 279, 268, 268, 268, 268,
    276, 276, 279, 279, 279, 268, 279, 279,
    268, 279, 279, 279, 279, 268
]

def get_arity(idx):
    if idx < 7: return 1
    if idx < 30: return 2
    return 3

def format_tt(tt, arity):
    if arity == 1:
        return f'[{tt[0]}, {tt[1]}, {tt[2]}]'
    elif arity == 2:
        return f'\\begin{{pmatrix}} {tt[0]} & {tt[1]} & {tt[2]} \\\\ {tt[3]} & {tt[4]} & {tt[5]} \\\\ {tt[6]} & {tt[7]} & {tt[8]} \\end{{pmatrix}}'
    else:
        m0 = f'\\begin{{pmatrix}} {tt[0]} & {tt[1]} & {tt[2]} \\\\ {tt[3]} & {tt[4]} & {tt[5]} \\\\ {tt[6]} & {tt[7]} & {tt[8]} \\end{{pmatrix}}'
        m1 = f'\\begin{{pmatrix}} {tt[9]} & {tt[10]} & {tt[11]} \\\\ {tt[12]} & {tt[13]} & {tt[14]} \\\\ {tt[15]} & {tt[16]} & {tt[17]} \\end{{pmatrix}}'
        m2 = f'\\begin{{pmatrix}} {tt[18]} & {tt[19]} & {tt[20]} \\\\ {tt[21]} & {tt[22]} & {tt[23]} \\\\ {tt[24]} & {tt[25]} & {tt[26]} \\end{{pmatrix}}'
        return f'\\Big( {m0}_{{z=0}}, \\quad {m1}_{{z=1}}, \\quad {m2}_{{z=2}} \\Big)'

latex = []
latex.append(r'\documentclass[12pt, a4paper]{article}')
latex.append(r'\usepackage[utf8]{inputenc}')
latex.append(r'\usepackage{amsmath, amssymb, amsthm}')
latex.append(r'\usepackage{geometry}')
latex.append(r'\geometry{margin=1in}')
latex.append(r'\title{\textbf{Danil\'chenko Functions: The True 197-Function Engine}}')
latex.append(r'\author{Clone Machinery Team}')
latex.append(r'\date{\today}')
latex.append(r'\begin{document}')
latex.append(r'\maketitle')

latex.append(r'\begin{abstract}')
latex.append(r'This catalog outputs the algebraic definitions and their corresponding generated truth tables based on the exact, proven formulas used in \texttt{clean\_clone\_chaser.py}. This engine perfectly reproduces the 197 base functions established by Danil\'chenko.')
latex.append(r'\end{abstract}')

latex.append(r'\section{The 44 Corrected Atoms with Truth Tables}')

for idx, (atom_func, formula, page) in enumerate(zip(atoms, formulas, atom_pages)):
    arity = get_arity(idx)
    tt = []
    for args in itertools.product([0, 1, 2], repeat=arity):
        tt.append(atom_func(*args))
        
    tt_str = format_tt(tt, arity)
    
    latex.append(r'\vspace{1.5em}')
    latex.append(r'\noindent')
    latex.append(f'\\textbf{{Atom {idx+1}:}} ${formula}$ \\hfill \\textit{{(Danil\'chenko, p. {page})}}')
    latex.append(f'\\[ \\text{{Truth Table: }} {tt_str} \\]')

latex.append(r'\end{document}')

with open('clean_clone_chaser_catalog.tex', 'w', encoding='utf-8') as f:
    f.write('\n'.join(latex))

print("Generated clean_clone_chaser_catalog.tex")
