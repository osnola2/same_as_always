import itertools
import time

INPUTS_3 = list(itertools.product([0, 1], repeat=3))

def generate_all_arity3_functions():
    return list(itertools.product([0, 1], repeat=8))

def commutes(f, g):
    # f and g are tuples of length 8
    # f(g(x)) == g(f(x))? No!
    # f commutes with g if:
    # f(g(x11, x12, x13), g(x21, x22, x23), g(x31, x32, x33)) == 
    # g(f(x11, x21, x31), f(x12, x22, x32), f(x13, x23, x33))
    
    # Let's iterate over all 3x3 matrices of inputs
    for row1 in INPUTS_3:
        for row2 in INPUTS_3:
            for row3 in INPUTS_3:
                
                # g evaluated on rows
                g_r1 = g[(row1[0]<<2) | (row1[1]<<1) | row1[2]]
                g_r2 = g[(row2[0]<<2) | (row2[1]<<1) | row2[2]]
                g_r3 = g[(row3[0]<<2) | (row3[1]<<1) | row3[2]]
                
                lhs = f[(g_r1<<2) | (g_r2<<1) | g_r3]
                
                # f evaluated on cols
                f_c1 = f[(row1[0]<<2) | (row2[0]<<1) | row3[0]]
                f_c2 = f[(row1[1]<<2) | (row2[1]<<1) | row3[1]]
                f_c3 = f[(row1[2]<<2) | (row2[2]<<1) | row3[2]]
                
                rhs = g[(f_c1<<2) | (f_c2<<1) | f_c3]
                
                if lhs != rhs:
                    return False
    return True

def compute_closure(matrix, n):
    # Same algorithm as P3
    clones = {frozenset(range(n))}
    
    for i in range(n):
        new_clones = set()
        centralizer_i = frozenset(j for j in range(n) if matrix[i][j])
        
        for c in clones:
            intersection = c.intersection(centralizer_i)
            new_clones.add(intersection)
            
        clones.update(new_clones)
        
    return clones

def main():
    funcs = generate_all_arity3_functions()
    n = len(funcs)
    print(f"Generated {n} functions.")
    
    # build matrix
    matrix = [[False]*n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            matrix[i][j] = commutes(funcs[i], funcs[j])
            
    clones = compute_closure(matrix, n)
    print(f"Found {len(clones)} clones.")

if __name__ == "__main__":
    main()
