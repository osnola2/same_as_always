import itertools

def ring_add(x, y): return (x + y) % 3
def ring_sub(x, y): return (x - y) % 3
def ring_mul(x, y): return (x * y) % 3
def ring_neg(x): return (0 - x) % 3

def imp(x, y): return 2 if x <= y else y
def neg(x): return imp(x, 0)
def bot(x): return max(x, neg(x))
def inv(x): return (1, 2, 1)[x]
def sim(x, y): return min(imp(x,y), imp(y,x))

def and_prime(x, y): 
    tt = ((0, 0, 0), (0, 1, 2), (0, 2, 2))
    return tt[x][y]
def nabla_true(x, y): return imp(sim(x, y), x)
def aux_e1(x, y): return max(and_prime(x, y), neg(max(x, y)))
def maj(x,y,z): return max(min(x,y), min(x,z), min(y,z))

basic_ops = {
    "ring_add(x, y)": (ring_add, 2),
    "ring_sub(x, y)": (ring_sub, 2),
    "ring_mul(x, y)": (ring_mul, 2),
    "ring_neg(x)": (ring_neg, 1),
    "imp(x, y)": (imp, 2),
    "neg(x)": (neg, 1),
    "bot(x)": (bot, 1),
    "inv(x)": (inv, 1),
    "sim(x, y)": (sim, 2),
    "and_prime(x, y)": (and_prime, 2),
    "nabla_true(x, y)": (nabla_true, 2),
    "aux_e1(x, y)": (aux_e1, 2),
    "maj(x, y, z)": (maj, 3)
}

atoms = [
    lambda x: x,
    lambda x: 0,
    lambda x: ring_neg(x),
    lambda x: ring_neg(inv(inv(x))),
    lambda x: neg(neg(x)),
    lambda x: neg(x),
    lambda x: ring_add(x, 1),
    
    lambda x,y: ring_sub(1, bot(imp(y,x))),
    lambda x,y: ring_sub(1, bot(ring_mul(x,y))),
    lambda x,y: ring_neg(inv(inv(max(x,y)))),
    lambda x,y: ring_sub(sim(inv(x), inv(y)), 1),
    lambda x,y: ring_neg(inv(inv(min(x,y)))),
    lambda x,y: min(inv(inv(x)), y),
    lambda x,y: neg(neg(min(x,y))),
    lambda x,y: max(x, neg(neg(min(x,y)))),
    lambda x,y: neg(neg(max(x,y))),
    lambda x,y: max(neg(neg(x)), inv(inv(y))),
    lambda x,y: max(neg(neg(x)), neg(ring_add(y,1))),
    lambda x,y: imp(neg(y), x),
    lambda x,y: max(max(x, neg(neg(min(x,y)))), y),
    lambda x,y: ring_neg(ring_add(x,y)),
    lambda x,y: ring_add(inv(inv(ring_sub(x,y))), y),
    lambda x,y: min(x, neg(neg(y))),
    lambda x,y: and_prime(x, bot(y)),
    lambda x,y: ring_mul(x, bot(ring_mul(x,y))),
    lambda x,y: max(x, min(neg(x), y)),
    lambda x,y: imp(imp(x,y), x),
    lambda x,y: ring_mul(x, bot(ring_sub(y, 1))),
    lambda x,y: min(x,y),
    lambda x,y: nabla_true(x,y),
    
    lambda x,y,z: neg(neg(sim(x, sim(y,z)))),
    lambda x,y,z: neg(neg(maj(x,y,z))),
    lambda x,y,z: ring_sub(ring_add(z,1), nabla_true(ring_sub(ring_add(z,1), x), ring_sub(ring_add(z,1), y))),
    lambda x,y,z: ring_mul(x, ring_mul(y, z)),
    lambda x,y,z: and_prime(and_prime(min(x,y), min(x,z)), min(y,z)),
    lambda x,y,z: and_prime(x, min(bot(y), bot(z))),
    lambda x,y,z: aux_e1(x, aux_e1(y,z)),
    lambda x,y,z: max(and_prime(x, y), min(nabla_true(x,y), neg(z))),
    lambda x,y,z: ring_mul(x, bot(ring_mul(ring_mul(x,y), neg(z)))),
    lambda x,y,z: min(x, max(bot(y), neg(neg(z)))),
    lambda x,y,z: min(min(sim(x, sim(y,z)), sim(y, sim(z,x))), sim(z, sim(x,y))),
    lambda x,y,z: max(min(max(x, min(neg(x), y)), z), ring_mul(min(ring_mul(x, y), ring_mul(y, z)), z)),
    lambda x,y,z: min(imp(imp(x,y), x), imp(imp(x,z), x)),
    lambda x,y,z: maj(x,y,z)
]

def get_arity(idx):
    if idx < 7: return 1
    if idx < 30: return 2
    return 3

def format_table(func, arity):
    s = ""
    if arity == 1:
        s += "| x | 0 | 1 | 2 |\n|---|---|---|---|\n| **f(x)** | "
        s += " | ".join(str(func(x)) for x in [0,1,2]) + " |\n"
    elif arity == 2:
        s += "| x \\\\ y | 0 | 1 | 2 |\n|---|---|---|---|\n"
        for x in [0,1,2]:
            s += f"| **{x}** | " + " | ".join(str(func(x,y)) for y in [0,1,2]) + " |\n"
    elif arity == 3:
        for z in [0, 1, 2]:
            s += f"**z = {z}**\n\n"
            s += "| x \\\\ y | 0 | 1 | 2 |\n|---|---|---|---|\n"
            for x in [0,1,2]:
                s += f"| **{x}** | " + " | ".join(str(func(x,y,z)) for y in [0,1,2]) + " |\n"
            s += "\n"
    return s

with open("truth_tables_review.md", "w", encoding="utf-8") as f:
    f.write("# Verification of Basic Operations and Atoms\n\n")
    
    f.write("## Basic Operations Truth Tables\n\n")
    for name, (func, arity) in basic_ops.items():
        f.write(f"### `{name}`\n\n")
        f.write(format_table(func, arity))
        f.write("\n")
        
    f.write("## Atoms Truth Tables\n\n")
    for idx, func in enumerate(atoms):
        arity = get_arity(idx)
        f.write(f"### Atom {idx + 1} ($f_{{{idx + 1}}}$)\n\n")
        f.write(format_table(func, arity))
        f.write("\n")
