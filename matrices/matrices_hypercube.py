"""
Ratsa's two unary (arity-1) maximal-clone relations on the 4-world S5 algebra A_4.

Atoms of A_4 = {0,1}^4 in Ratsa's Greek notation:
    alpha  = 0b1000 (8)
    varphi = 0b0100 (4)
    mu     = 0b0010 (2)
    eps    = 0b0001 (1)

Rank-2 joins (three complementary pairs):
    rho   = alpha | varphi = 0b1100 (12),  sigma = mu | eps     = 0b0011 (3)
    tau   = alpha | mu     = 0b1010 (10),  theta = varphi | eps = 0b0101 (5)
    gamma = alpha | eps    = 0b1001 (9),   delta = varphi | mu  = 0b0110 (6)

Relations:
    M_24: {0, rho, gamma, delta, sigma, 1}
        Ratsa's complement-closed 6-element relation (omitting {tau, theta}).
    M_25: {0, rho, tau, delta, gamma, theta, sigma, 1}
        All 8 even-weight 4-bit elements of A_4 (weights 0, 2, 4).
"""

ALPHA, VARPHI, MU, EPS = 8, 4, 2, 1

# M_24 = {0, rho, gamma, delta, sigma, 1}
M_24 = [
    [0],
    [ALPHA | VARPHI],              # 0b1100 = 12 (rho)
    [ALPHA | EPS],                 # 0b1001 = 9  (gamma)
    [VARPHI | MU],                 # 0b0110 = 6  (delta = ~gamma)
    [MU | EPS],                    # 0b0011 = 3  (sigma = ~rho)
    [ALPHA | VARPHI | MU | EPS],   # 0b1111 = 15 (1)
]

# M_25 = {0, rho, tau, delta, gamma, theta, sigma, 1} (even-weight elements of A_4)
M_25 = [
    [0],
    [ALPHA | VARPHI],              # 0b1100 = 12 (rho)
    [ALPHA | MU],                  # 0b1010 = 10 (tau)
    [ALPHA | EPS],                 # 0b1001 = 9  (gamma)
    [VARPHI | MU],                 # 0b0110 = 6  (delta)
    [VARPHI | EPS],                # 0b0101 = 5  (theta)
    [MU | EPS],                    # 0b0011 = 3  (sigma)
    [ALPHA | VARPHI | MU | EPS],   # 0b1111 = 15 (1)
]

K_4 = [M_24, M_25]
