from typing import List, Tuple, Iterator
import time
import itertools
from modal_functions import *
from pol_check import *
from matrices.matrices_ln import *
from matrices.matrices_sqr import *
from matrices.matrices_cube import *

print("Hi there")

def sheffer_ln(funs: List[int]) -> bool:
    """
    Checks if the candidate modal function combination is Sheffer on the Line (ln) domain.
    
    A function combination is Sheffer (functionally complete) if the resulting modal function
    fails to preserve all maximal clones (represented by relation matrices K_1 in matrices_ln.py).
    
    Args:
        funs: A list of 7 basic boolean function indices [coordinate, f1, f2, f3, f4, f5, f6].
        
    Returns:
        True if the candidate combination is Sheffer on the Line domain, False otherwise.
    """
    modfun = rmodfun_1(*funs)
    return not any(check_pol(modfun, k) for k in K_1)


def sheffer_sqr(funs: List[int]) -> bool:
    """
    Checks if the candidate modal function combination is Sheffer on the Square (sqr) domain.
    
    A function combination is Sheffer if the resulting modal function
    fails to preserve all maximal clones (represented by relation matrices K_2 in matrices_sqr.py).
    
    Args:
        funs: A list of 7 basic boolean function indices [coordinate, f1, f2, f3, f4, f5, f6].
        
    Returns:
        True if the candidate combination is Sheffer on the Square domain, False otherwise.
    """
    modfun = rmodfun_2(*funs)
    return not any(check_pol(modfun, k) for k in K_2)


def sheffer_cube(funs: List[int]) -> bool:
    """
    Checks if the candidate modal function combination is Sheffer on the Cube domain.
    
    A function combination is Sheffer if the resulting modal function
    fails to preserve all maximal clones (represented by relation matrices K_3 in matrices_cube.py).
    
    Args:
        funs: A list of 7 basic boolean function indices [coordinate, f1, f2, f3, f4, f5, f6].
        
    Returns:
        True if the candidate combination is Sheffer on the Cube domain, False otherwise.
    """
    modfun = rmodfun_3(*funs)
    return not any(check_pol(modfun, k) for k in K_3)


if __name__ == "__main__":
    t0 = time.time()

    # Calculate total combination search space size:
    # f1: 16 functions, f2: 16 functions, f3: 5 functions, f4: 5 functions, f5: 5 functions, f6: 6 functions
    # 16 * 16 * 5 * 5 * 5 * 6 = 192,000 candidate combinations per coordinate index
    num_candidates = 16 * 16 * 5 * 5 * 5 * 6
    print(f"Total candidates per coordinate: {num_candidates}")

    # Search through all 4 coordinates (0 to 3) representing the coordinate parameter
    for coordinate in range(0, 16):
        print(f"{coordinate = }")
        t1 = time.time()
        sheffer: List[List[int]] = []
        
        # Memory-efficient generator for all combinations of basic functions
        candidates: Iterator[Tuple[int, ...]] = itertools.product(
            range(16), range(16), range(16), range(16), range(16), range(16)
        )
        
        for candidate in candidates:
            candid = [coordinate] + list(candidate)
            # A candidate must satisfy functional completeness (Sheffer status) across all domains
            if sheffer_ln(candid) and sheffer_sqr(candid) and sheffer_cube(candid):
                sheffer.append(candid)

        t2 = time.time()
        print(f"Computing time {coordinate} = {t2-t1}")

        # Uncomment to display or save found Sheffer functions
        # for fun in sheffer:
        #     print(f"fun = {fun}")

        # with open(f"new_sheffer_list_{coordinate}.txt", "w") as f:
        #     for fun in sheffer:
        #         f.write(str(fun) + "\n")

        t3 = time.time()
        print(f"Writing time = {t3-t2}")
        print(f"Elapsed time for {coordinate} = {t3-t1}")
        print(f"{len(sheffer) = } for {coordinate = }")
        print("_"*30)

    t4 = time.time()
    print(f"Total elapsed time {t4-t0}")

