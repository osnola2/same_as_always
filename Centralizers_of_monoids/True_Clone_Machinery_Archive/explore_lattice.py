import itertools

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

def nabla_true(x, y):
    tt = (0, 2, 2, 2, 1, 2, 0, 2, 2)
    return tt[x * 3 + y]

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
    lambda x,y: nabla_true(x, neg(neg(min(x,y)))),
    lambda x,y: neg(neg(nabla_true(x,y))),
    lambda x,y: nabla_true(neg(neg(x)), inv(inv(y))),
    lambda x,y: nabla_true(neg(neg(x)), neg(ring_add(y,2))),
    lambda x,y: imp(neg(y), x),
    lambda x,y: nabla_true(nabla_true(x, neg(neg(min(x,y)))), y),
    lambda x,y: ring_neg(ring_add(x,y)),
    lambda x,y: ring_add(inv(inv(ring_sub(x,y))), y),
    lambda x,y: min(x, neg(neg(y))),
    lambda x,y: and_prime(x, bot(y)),
    lambda x,y: ring_mul(x, bot(ring_mul(x,y))),
    lambda x,y: nabla_true(x, min(neg(x), y)),
    lambda x,y: imp(imp(x,y), x),
    lambda x,y: ring_mul(x, bot(ring_sub(y, 2))),
    lambda x,y: min(x,y),
    lambda x,y: max(x,y),
    
    lambda x,y,z: neg(neg(sim(x, sim(y,z)))),
    lambda x,y,z: neg(neg(maj(x,y,z))),
    lambda x,y,z: ring_sub(ring_add(x,2), nabla_true(ring_sub(ring_add(z,2), x), ring_sub(ring_add(x,2), y))),
    lambda x,y,z: ring_mul(x, ring_mul(y, z)),
    lambda x,y,z: min(min(x,y), z),
    lambda x,y,z: and_prime(x, min(bot(y), bot(z))),
    lambda x,y,z: nabla_true(min(nabla_true(min(x,neg(y)), min(neg(x),y)), neg(z)), min(neg(nabla_true(min(x,neg(y)), min(neg(x),y))), z)),
    lambda x,y,z: nabla_true(min(x, neg(y)), min(nabla_true(x,y), neg(z))),
    lambda x,y,z: ring_mul(x, bot(ring_mul(ring_mul(x,y), neg(z)))),
    lambda x,y,z: min(x, nabla_true(neg(y), neg(neg(z)))),
    lambda x,y,z: min(min(sim(x, sim(y,z)), sim(y, sim(z,x))), sim(z, sim(x,y))),
    lambda x,y,z: ring_mul(nabla_true(neg(min(nabla_true(x, min(neg(x), y)), z)), min(ring_mul(x,z), ring_mul(y,z))), z),
    lambda x,y,z: min(imp(imp(x,y), x), imp(imp(x,z), x)),
    lambda x,y,z: maj(x,y,z)
]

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

unique_functions_dict = {}
for atom_idx, atom_func in enumerate(atoms):
    arity = get_arity(atom_idx)
    for s, s_inv in substitutions:
        def make_dual(f, s_fn, s_inv_fn, a):
            if a == 1: return lambda x: s_fn(f(s_inv_fn(x)))
            elif a == 2: return lambda x, y: s_fn(f(s_inv_fn(x), s_inv_fn(y)))
            else: return lambda x, y, z: s_fn(f(s_inv_fn(x), s_inv_fn(y), s_inv_fn(z)))
        
        dual_func = make_dual(atom_func, s, s_inv, arity)
        tt = generate_truth_table(dual_func, arity)
        if tt not in unique_functions_dict:
            def wrap(f, a):
                return lambda *args: f(*args[:a])
            unique_functions_dict[tt] = (wrap(dual_func, arity), arity)

unique_funcs = list(unique_functions_dict.values())
N = len(unique_funcs)

def commutes(f1_tuple, f2_tuple):
    f, a = f1_tuple
    g, b = f2_tuple
    for matrix in itertools.product([0, 1, 2], repeat=a*b):
        g_res = []
        for i in range(a):
            row = matrix[i*b : (i+1)*b]
            g_res.append(g(*row))
        lhs = f(*g_res)
        
        f_res = []
        for j in range(b):
            col = matrix[j::b]
            f_res.append(f(*col))
        rhs = g(*f_res)
        if lhs != rhs: return False
    return True

print("Building commutation matrix...")
comm_matrix = []
for i in range(N):
    row = 0
    for j in range(N):
        if commutes(unique_funcs[i], unique_funcs[j]): row |= (1 << j)
    comm_matrix.append(row)

print("Computing lattice closure...")
closure = set(comm_matrix)
full_mask = (1 << N) - 1
closure.add(full_mask)

added = True
while added:
    added = False
    new_elements = set()
    for x in closure:
        for y in comm_matrix:
            z = x & y
            if z not in closure and z not in new_elements:
                new_elements.add(z)
                added = True
    closure.update(new_elements)

clones = sorted(list(closure))
print(f"Total clones: {len(clones)}")

print("Analyzing lattice structure...")
# Build a dictionary to map each clone to its index
clone_to_idx = {c: i for i, c in enumerate(clones)}

# Compute covers (A covers B if B < A and no C such that B < C < A)
# To do this efficiently:
# For each clone, find its size (number of 1 bits)
sizes = [bin(c).count('1') for c in clones]

# The bottom element has the minimum size
bottom_idx = sizes.index(min(sizes))
bottom_element = clones[bottom_idx]
print(f"Bottom element size (functions commuting with all 178): {sizes[bottom_idx]}")

# The top element is full_mask
top_idx = clones.index(full_mask)

# Find covers
# B < A iff (B & A) == B and B != A
covers = {i: [] for i in range(len(clones))}
covered_by = {i: [] for i in range(len(clones))}

print("Computing partial order...")
# Optimize covering relation check
for i in range(len(clones)):
    c_i = clones[i]
    for j in range(len(clones)):
        if i == j: continue
        c_j = clones[j]
        if (c_i & c_j) == c_i: # c_i < c_j
            # Check if there is any k such that c_i < c_k < c_j
            is_cover = True
            # To be efficient, just collect all strict supersets
            pass

# A better way to find covers:
# For each pair (i, j) with i < j (since clones are sorted, maybe not by subset but by value)
strict_supersets = {i: [] for i in range(len(clones))}
for i in range(len(clones)):
    c_i = clones[i]
    for j in range(len(clones)):
        if i != j:
            c_j = clones[j]
            if (c_i & c_j) == c_i:
                strict_supersets[i].append(j)

for i in range(len(clones)):
    sups = set(strict_supersets[i])
    for j in list(sups):
        # if j has a subset k that is also a superset of i
        # then j does NOT cover i
        for k in strict_supersets[i]:
            if k != j and (clones[k] & clones[j]) == clones[k]:
                # k is between i and j
                if j in sups:
                    sups.remove(j)
    covers[i] = list(sups)
    for j in sups:
        covered_by[j].append(i)

atoms_lattice = covers[bottom_idx]
coatoms_lattice = covered_by[top_idx]

print(f"Number of lattice atoms (minimal non-bottom clones): {len(atoms_lattice)}")
print(f"Number of lattice coatoms (maximal proper clones): {len(coatoms_lattice)}")

# Compute longest chain from bottom to top
heights = {bottom_idx: 0}
queue = [bottom_idx]
while queue:
    curr = queue.pop(0)
    for nxt in covers[curr]:
        if nxt not in heights or heights[curr] + 1 > heights[nxt]:
            heights[nxt] = heights[curr] + 1
            queue.append(nxt)

max_height = heights[top_idx]
print(f"Height of the lattice (length of longest chain): {max_height}")

import collections
size_dist = collections.Counter(sizes)
print("Distribution of clone sizes (number of base functions contained):")
for s in sorted(size_dist.keys()):
    print(f"  Size {s}: {size_dist[s]} clones")

print("Analysis complete.")
