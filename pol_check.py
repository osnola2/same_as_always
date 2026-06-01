from typing import Callable, List, Any
import itertools

def bpi(matrix: List[List[Any]]) -> List[List[List[Any]]]:
    """
    Computes the Cartesian product of the matrix rows with themselves.
    
    This function generates all possible ordered pairs [row1, row2] of vectors
    belonging to the given relation matrix. Used primarily in legacy checks.
    
    Args:
        matrix: A relation represented as a list of lists (vectors).
        
    Returns:
        A list of pairs [vector1, vector2] for all vectors in the matrix.
    """
    return [[k, m] for k in matrix for m in matrix]


def check_old(fun: Callable[[int, int], int], mat: List[List[int]], verbose: bool = False) -> bool:
    """
    Legacy implementation of check_pol using pre-computed Cartesian products.
    
    Args:
        fun: A binary function to check for polymorphism.
        mat: A relation matrix represented as a list of integer vectors.
        verbose: If True, prints verbose debug information.
        
    Returns:
        True if the function preserves the relation (is a polymorphism), False otherwise.
    """
    if verbose:
        print(mat)
    cases = len(bpi(mat))
    case = 0
    while case < cases:
        result = [
            fun(bpi(mat)[case][0][k], bpi(mat)[case][1][k])
            for k in range(len(mat[0]))
        ]
        if result in mat:
            case = case + 1
            if case == cases:
                return True
        else:
            if verbose:
                print(f"{result = }")
                print(f"{case = }")
                print(bpi(mat)[case])
                print(case)
                print("-" * 8)
            return False


def check_pol(fun: Callable[[int, int], int], mat: List[List[int]], verbose: bool = False) -> bool:
    """
    Checks if a binary modal function preserves a given relation matrix.
    
    In Rosenberg's and Post's functional completeness criteria, a function
    preserves a relation R if, for any two vectors v1, v2 in R, the component-wise
    application of the function to v1 and v2 yields a vector v3 that is also in R:
        v3[k] = fun(v1[k], v2[k]) for all coordinate indices k.
        
    If the function preserves R for all pairs of vectors, it is a 'polymorphism' of R.
    If it fails to preserve R for at least one pair, it is a 'counter-polymorphism'.
    A Sheffer function must be a counter-polymorphism of all maximal clones (relations).
    
    Args:
        fun: The binary modal function under test.
        mat: The relation matrix (list of lists of integers representing vectors).
        verbose: If True, prints step-by-step evaluation details.
        
    Returns:
        True if the function is a polymorphism of the relation, False if it is a counter-polymorphism.
    """
    if verbose:
        print(mat)
        print(f"{fun.__name__}")
    args = itertools.product(mat, mat)

    while args:
        for arg in args:
            if verbose:
                print(f"{arg  = }")
                print(
                    [fun(arg[0][k], arg[1][k]) for k in range(len(mat[0]))], mat
                )

            result = [fun(arg[0][k], arg[1][k]) for k in range(len(mat[0]))]
            if result not in mat:
                if verbose:
                    print(f"counterpol found = {result}")
                return False
        return True

