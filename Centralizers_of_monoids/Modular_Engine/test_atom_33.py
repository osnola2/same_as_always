import itertools

def ring_add(x, y): return (x + y) % 3
def ring_sub(x, y): return (x - y) % 3
def imp(x, y): return 2 if x <= y else y
def sim(x, y): return min(imp(x,y), imp(y,x))
def nabla_true(x, y): return imp(sim(x, y), x)

def atom_33_old(x, y, z):
    return ring_sub(ring_add(z,1), nabla_true(ring_sub(ring_add(z,1), x), ring_sub(ring_add(z,1), y)))

def atom_33_new(x, y, z):
    # (z + 1) − ((z + (1 − x))∇(z + (1 − y)))
    term_x = ring_add(z, ring_sub(1, x))
    term_y = ring_add(z, ring_sub(1, y))
    return ring_sub(ring_add(z, 1), nabla_true(term_x, term_y))

tt_old = []
tt_new = []
for args in itertools.product([0, 1, 2], repeat=3):
    tt_old.append(atom_33_old(*args))
    tt_new.append(atom_33_new(*args))

print(f"Old TT: {tuple(tt_old)}")
print(f"New TT: {tuple(tt_new)}")
print(f"Match: {tt_old == tt_new}")
