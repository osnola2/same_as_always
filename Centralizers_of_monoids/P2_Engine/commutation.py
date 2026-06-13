import itertools

# List of 8 possible 3-arity inputs (000, 001, ..., 111)
INPUTS_3 = list(itertools.product([0, 1], repeat=3))

def generate_all_arity3_functions():
    """Returns a list of all 256 boolean functions of arity 3 as length-8 tuples."""
    return list(itertools.product([0, 1], repeat=8))

def commutes(f, g):
    """
    Checks if boolean function f (arity 3) commutes with boolean function g (arity 3).
    A function f commutes with g if:
    f(g(row1), g(row2), g(row3)) == g(f(col1), f(col2), f(col3))
    for all 3x3 Boolean matrices.
    """
    for row1 in INPUTS_3:
        for row2 in INPUTS_3:
            for row3 in INPUTS_3:
                
                # Evaluate g on each row
                g_r1 = g[(row1[0] << 2) | (row1[1] << 1) | row1[2]]
                g_r2 = g[(row2[0] << 2) | (row2[1] << 1) | row2[2]]
                g_r3 = g[(row3[0] << 2) | (row3[1] << 1) | row3[2]]
                
                # Left-hand side: f evaluated on the results of g
                lhs = f[(g_r1 << 2) | (g_r2 << 1) | g_r3]
                
                # Evaluate f on each column
                f_c1 = f[(row1[0] << 2) | (row2[0] << 1) | row3[0]]
                f_c2 = f[(row1[1] << 2) | (row2[1] << 1) | row3[1]]
                f_c3 = f[(row1[2] << 2) | (row2[2] << 1) | row3[2]]
                
                # Right-hand side: g evaluated on the results of f
                rhs = g[(f_c1 << 2) | (f_c2 << 1) | f_c3]
                
                if lhs != rhs:
                    return False
    return True
