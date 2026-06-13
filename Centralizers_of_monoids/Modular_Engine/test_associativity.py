import itertools

def neg(x): return [2, 0, 0][x]

def and_prime(x, y):
    tt = ((0, 0, 0), (0, 1, 2), (0, 2, 2))
    return tt[x][y]

def aux_e1(x, y):
    return max(and_prime(x, y), neg(max(x, y)))

def atom_37_right(x, y, z):
    return aux_e1(x, aux_e1(y, z))

def atom_37_left(x, y, z):
    return aux_e1(aux_e1(x, y), z)

tt_right = []
tt_left = []
for args in itertools.product([0, 1, 2], repeat=3):
    tt_right.append(atom_37_right(*args))
    tt_left.append(atom_37_left(*args))

print(f"Right associative (current): {tuple(tt_right)}")
print(f"Left associative: {tuple(tt_left)}")
print(f"Match: {tt_right == tt_left}")

diff_count = sum(1 for a,b in zip(tt_right, tt_left) if a!=b)
print(f"Differences: {diff_count}")
