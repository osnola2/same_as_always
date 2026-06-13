import itertools

def get_val_from_base3(digits):
    val = 0
    for d in digits:
        val = val * 3 + d
    return val

def evaluate_tt(f_tuple, args):
    a, tt = f_tuple
    idx = get_val_from_base3(args)
    return tt[idx]

def commutes(f1_tuple, f2_tuple):
    """
    Checks if f1 (arity a) and f2 (arity b) commute.
    f1(f2(r_11..r_1b) ... f2(r_a1..r_ab)) == f2(f1(r_11..r_a1) ... f1(r_1b..r_ab))
    """
    a, _ = f1_tuple
    b, _ = f2_tuple
    for matrix in itertools.product([0, 1, 2], repeat=a*b):
        g_res = []
        for i in range(a):
            row = matrix[i*b : (i+1)*b]
            g_res.append(evaluate_tt(f2_tuple, row))
        lhs = evaluate_tt(f1_tuple, g_res)
        
        f_res = []
        for j in range(b):
            col = matrix[j::b]
            f_res.append(evaluate_tt(f1_tuple, col))
        rhs = evaluate_tt(f2_tuple, f_res)
        if lhs != rhs: return False
    return True

def build_commutation_matrix(unique_funcs):
    print("Building commutation matrix...")
    N = len(unique_funcs)
    comm_matrix = []
    for i in range(N):
        row = 0
        for j in range(N):
            if commutes(unique_funcs[i], unique_funcs[j]): 
                row |= (1 << j)
        comm_matrix.append(row)
    return comm_matrix
