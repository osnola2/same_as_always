import itertools
from multiprocessing import Pool, cpu_count

def ring_add(x, y): return (x + y) % 3
def ring_sub(x, y): return (x - y) % 3
def ring_mul(x, y): return (2 * x * y) % 3
def ring_neg(x): return (0 - x) % 3
def imp(x, y): return 2 if x <= y else y
def neg(x): return imp(x, 0)
def bot(x): return max(x, neg(x))
def inv(x): return ring_sub(2, neg(ring_sub(2, x)))
def sim(x, y): return min(imp(x,y), imp(y,x))
def maj(x,y,z): return max(min(x,y), min(x,z), min(y,z))
def and_prime(x, y): return ring_neg(min(ring_neg(x), ring_neg(y)))

substitutions = [
    (lambda x: x, lambda x: x),
    (lambda x: ring_neg(x), lambda x: ring_neg(x)),
    (lambda x: ring_sub(1, x), lambda x: ring_sub(1, x)),
    (lambda x: ring_sub(2, x), lambda x: ring_sub(2, x)),
    (lambda x: ring_add(x, 2), lambda x: ring_add(x, 1)),
    (lambda x: ring_add(x, 1), lambda x: ring_add(x, 2))
]

def get_arity(idx):
    if idx < 7: return 1
    if idx < 30: return 2
    return 3

def generate_truth_table(func, arity):
    tt = []
    for args in itertools.product([0, 1, 2], repeat=3):
        if arity == 1: val = func(args[0])
        elif arity == 2: val = func(args[0], args[1])
        else: val = func(args[0], args[1], args[2])
        tt.append(val)
    return tuple(tt)

def check_nabla(tt_nabla):
    def nabla_func(x, y):
        return tt_nabla[x * 3 + y]

    atoms = [
        lambda x: x,
        lambda x: 0,
        lambda x: ring_neg(x),
        lambda x: ring_neg(inv(inv(x))),
        lambda x: neg(neg(x)),
        lambda x: neg(x),
        lambda x: ring_add(x, 2),
        
        lambda x,y: ring_sub(2, bot(imp(y,x))),
        lambda x,y: ring_sub(2, bot(ring_mul(x,y))),
        lambda x,y: ring_neg(inv(inv(max(x,y)))),
        lambda x,y: ring_sub(sim(inv(x), inv(y)), 2),
        lambda x,y: ring_neg(inv(inv(min(x,y)))),
        lambda x,y: min(inv(inv(x)), y),
        lambda x,y: neg(neg(min(x,y))),
        lambda x,y: nabla_func(x, neg(neg(min(x,y)))),
        lambda x,y: neg(neg(nabla_func(x,y))),
        lambda x,y: nabla_func(neg(neg(x)), inv(inv(y))),
        lambda x,y: nabla_func(neg(neg(x)), neg(ring_add(y,2))),
        lambda x,y: imp(neg(y), x),
        lambda x,y: nabla_func(nabla_func(x, neg(neg(min(x,y)))), y),
        lambda x,y: ring_neg(ring_add(x,y)),
        lambda x,y: ring_add(inv(inv(ring_sub(x,y))), y),
        lambda x,y: min(x, neg(neg(y))),
        lambda x,y: and_prime(x, bot(y)),
        lambda x,y: ring_mul(x, bot(ring_mul(x,y))),
        lambda x,y: nabla_func(x, min(neg(x), y)),
        lambda x,y: imp(imp(x,y), x),
        lambda x,y: ring_mul(x, bot(ring_sub(y, 2))),
        lambda x,y: min(x,y),
        lambda x,y: max(x,y),
        
        lambda x,y,z: neg(neg(sim(x, sim(y,z)))),
        lambda x,y,z: neg(neg(maj(x,y,z))),
        lambda x,y,z: ring_sub(ring_add(x,2), nabla_func(ring_sub(ring_add(z,2), x), ring_sub(ring_add(x,2), y))),
        lambda x,y,z: ring_mul(x, ring_mul(y, z)),
        lambda x,y,z: min(min(x,y), z),
        lambda x,y,z: and_prime(x, min(bot(y), bot(z))),
        lambda x,y,z: nabla_func(min(nabla_func(min(x,neg(y)), min(neg(x),y)), neg(z)), min(neg(nabla_func(min(x,neg(y)), min(neg(x),y))), z)),
        lambda x,y,z: nabla_func(min(x, neg(y)), min(nabla_func(x,y), neg(z))),
        lambda x,y,z: ring_mul(x, bot(ring_mul(ring_mul(x,y), neg(z)))),
        lambda x,y,z: min(x, nabla_func(neg(y), neg(neg(z)))),
        lambda x,y,z: min(min(sim(x, sim(y,z)), sim(y, sim(z,x))), sim(z, sim(x,y))),
        lambda x,y,z: ring_mul(nabla_func(neg(min(nabla_func(x, min(neg(x), y)), z)), min(ring_mul(x,z), ring_mul(y,z))), z),
        lambda x,y,z: min(imp(imp(x,y), x), imp(imp(x,z), x)),
        lambda x,y,z: maj(x,y,z)
    ]

    unique_functions = set()
    for atom_idx, atom_func in enumerate(atoms):
        arity = get_arity(atom_idx)
        for s, s_inv in substitutions:
            def make_dual(f, s_fn, s_inv_fn, a):
                if a == 1: return lambda x: s_fn(f(s_inv_fn(x)))
                elif a == 2: return lambda x, y: s_fn(f(s_inv_fn(x), s_inv_fn(y)))
                else: return lambda x, y, z: s_fn(f(s_inv_fn(x), s_inv_fn(y), s_inv_fn(z)))
            
            dual_func = make_dual(atom_func, s, s_inv, arity)
            tt = generate_truth_table(dual_func, arity)
            unique_functions.add(tt)
            
    return len(unique_functions)

def worker(tt_nabla):
    count = check_nabla(tt_nabla)
    if count == 197:
        return tt_nabla
    return None

if __name__ == '__main__':
    all_tts = list(itertools.product([0, 1, 2], repeat=9))
    print(f"Testing {len(all_tts)} possible nabla functions...")
    
    with Pool(cpu_count()) as pool:
        for result in pool.imap_unordered(worker, all_tts, chunksize=100):
            if result is not None:
                print(f"FOUND MATCH: {result}")
