"""
Ratsa's two unary (arity-1) maximal-clone relations on the 4-world S5 algebra A_4.

Worlds are encoded as bits of a 4-bit integer over W_4 = {w, u, v, z}:
    w = 0b1000 (8)
    u = 0b0100 (4)
    v = 0b0010 (2)
    z = 0b0001 (1)

Relations:
    M_24 (complement-closed M_24^*): {0, wv, uz, wz, uv, 1}
        Note: Corrects a single-letter printing typo ('vz' -> 'uz') in the
        photographed text, where literal 'vz' would break complement-closure
        and force Pol(M_24) <= Pol(M_6) via an S5-embedding A_2 -> A_4.
    M_25: {0, wv, wu, wz, uv, uz, vz, 1}
        All 8 even-cardinality subsets of W_4 (sizes 0, 2, 4).
"""

W, U, V, Z = 8, 4, 2, 1

# M_24^* = {0, wv, uz, wz, uv, 1}
M_24 = [
    [0],
    [W | V],      # 0b1010 = 10 (wv)
    [U | Z],      # 0b0101 = 5  (uz = ~wv)
    [W | Z],      # 0b1001 = 9  (wz)
    [U | V],      # 0b0110 = 6  (uv = ~wz)
    [W | U | V | Z],  # 0b1111 = 15 (1)
]

# M_25 = {0, wv, wu, wz, uv, uz, vz, 1} (all even-cardinality subsets of W_4)
M_25 = [
    [0],
    [W | V],      # 0b1010 = 10 (wv)
    [W | U],      # 0b1100 = 12 (wu)
    [W | Z],      # 0b1001 = 9  (wz)
    [U | V],      # 0b0110 = 6  (uv)
    [U | Z],      # 0b0101 = 5  (uz)
    [V | Z],      # 0b0011 = 3  (vz)
    [W | U | V | Z],  # 0b1111 = 15 (1)
]

K_4 = [M_24, M_25]
