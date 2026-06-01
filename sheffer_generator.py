import time
import itertools
from modal_functions import *
from pol_check import *
from matrices_ln import *
from matrices_sqr import *
from matrices_cube import *


print("Hi there")

def sheffer_ln(funs):
    modfun = rmodfun_1(*funs)
    return not any(check_pol(modfun, k) for k in K_1)

def sheffer_sqr(funs):
    modfun = rmodfun_2(*funs)
    return not any(check_pol(modfun, k) for k in K_2)

def sheffer_cube(funs):
    modfun = rmodfun_3(*funs)
    return not any(check_pol(modfun, k) for k in K_3)

if __name__ == "__main__":
    t0 = time.time()

    num_candidates = 16 * 16 * 5 * 5 * 5 * 6
    print(num_candidates)

    for coordinate in range(0, 4):
        print(f"{coordinate = }")
        t1 = time.time()
        sheffer = []
        
        candidates = itertools.product(
            range(16), range(16), range(5), range(5), range(5), range(6)
        )
        
        for candidate in candidates:
            candid = [coordinate] + list(candidate)
            if sheffer_ln(candid) and sheffer_sqr(candid) and sheffer_cube(candid):
                sheffer.append(candid)

        t2 = time.time()
        print(f"Computing time {coordinate} = {t2-t1}")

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
