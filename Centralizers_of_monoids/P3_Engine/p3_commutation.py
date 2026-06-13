import itertools

INPUTS_1 = list(itertools.product([0, 1, 2], repeat=1))
INPUTS_2 = list(itertools.product([0, 1, 2], repeat=2))
INPUTS_3 = list(itertools.product([0, 1, 2], repeat=3))

def get_inputs(arity):
    if arity == 1: return INPUTS_1
    if arity == 2: return INPUTS_2
    if arity == 3: return INPUTS_3
    raise ValueError("Arity not supported")

def commutes(f, arity_f, g, arity_g):
    """
    Checks if function f commutes with function g.
    f is of arity_f, g is of arity_g.
    f(g(row1), ..., g(row_f)) == g(f(col1), ..., f(col_g))
    """
    inputs_f = get_inputs(arity_f)
    inputs_g = get_inputs(arity_g)
    
    # We need to iterate over all arity_f x arity_g matrices of inputs
    # A matrix has arity_f rows and arity_g columns.
    # We can iterate over all possible choices of arity_f rows, where each row is an input to g.
    
    for rows in itertools.product(inputs_g, repeat=arity_f):
        # Evaluate g on each row
        g_vals = []
        for r in rows:
            # calculate index for g
            idx = 0
            for val in r:
                idx = idx * 3 + val
            g_vals.append(g[idx])
            
        # Left-hand side: f(g(row1), ..., g(row_f))
        idx_f = 0
        for val in g_vals:
            idx_f = idx_f * 3 + val
        lhs = f[idx_f]
        
        # Evaluate f on each column
        f_vals = []
        for c in range(arity_g):
            col = [rows[r][c] for r in range(arity_f)]
            idx = 0
            for val in col:
                idx = idx * 3 + val
            f_vals.append(f[idx])
            
        # Right-hand side: g(f(col1), ..., f(col_g))
        idx_g = 0
        for val in f_vals:
            idx_g = idx_g * 3 + val
        rhs = g[idx_g]
        
        if lhs != rhs:
            return False
            
    return True
