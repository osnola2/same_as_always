import time
from modal_functions import *
from pol_check import *
from matrices_ln import *
from matrices_sqr import *
from matrices_cube import *


print("Hi there")


def sheffer_ln(funs):
    if not (
        check_pol(
            rmodfun_1(
                funs[0], funs[1], funs[2], funs[3], funs[4], funs[5], funs[6]
            ),
            K_1[0],
        )
    ):
        if not (
            check_pol(
                rmodfun_1(
                    funs[0],
                    funs[1],
                    funs[2],
                    funs[3],
                    funs[4],
                    funs[5],
                    funs[6],
                ),
                K_1[1],
            )
        ):
            if not (
                check_pol(
                    rmodfun_1(
                        funs[0],
                        funs[1],
                        funs[2],
                        funs[3],
                        funs[4],
                        funs[5],
                        funs[6],
                    ),
                    K_1[2],
                )
            ):
                if not (
                    check_pol(
                        rmodfun_1(
                            funs[0],
                            funs[1],
                            funs[2],
                            funs[3],
                            funs[4],
                            funs[5],
                            funs[6],
                        ),
                        K_1[3],
                    )
                ):
                    if not (
                        check_pol(
                            rmodfun_1(
                                funs[0],
                                funs[1],
                                funs[2],
                                funs[3],
                                funs[4],
                                funs[5],
                                funs[6],
                            ),
                            K_1[4],
                        )
                    ):
                        return True


def sheffer_sqr(funs):
    if not (
        check_pol(
            rmodfun_2(
                funs[0],
                funs[1],
                funs[2],
                funs[3],
                funs[4],
                funs[5],
                funs[6],
            ),
            K_2[0],
        )
    ):
        if not (
            check_pol(
                rmodfun_2(
                    funs[0],
                    funs[1],
                    funs[2],
                    funs[3],
                    funs[4],
                    funs[5],
                    funs[6],
                ),
                K_2[1],
            )
        ):
            if not (
                check_pol(
                    rmodfun_2(
                        funs[0],
                        funs[1],
                        funs[2],
                        funs[3],
                        funs[4],
                        funs[5],
                        funs[6],
                    ),
                    K_2[2],
                )
            ):
                if not (
                    check_pol(
                        rmodfun_2(
                            funs[0],
                            funs[1],
                            funs[2],
                            funs[3],
                            funs[4],
                            funs[5],
                            funs[6],
                        ),
                        K_2[3],
                    )
                ):
                    if not (
                        check_pol(
                            rmodfun_2(
                                funs[0],
                                funs[1],
                                funs[2],
                                funs[3],
                                funs[4],
                                funs[5],
                                funs[6],
                            ),
                            K_2[4],
                        )
                    ):
                        if not (
                            check_pol(
                                rmodfun_2(
                                    funs[0],
                                    funs[1],
                                    funs[2],
                                    funs[3],
                                    funs[4],
                                    funs[5],
                                    funs[6],
                                ),
                                K_2[5],
                            )
                        ):
                            if not (
                                check_pol(
                                    rmodfun_2(
                                        funs[0],
                                        funs[1],
                                        funs[2],
                                        funs[3],
                                        funs[4],
                                        funs[5],
                                        funs[6],
                                    ),
                                    K_2[6],
                                )
                            ):
                                if not (
                                    check_pol(
                                        rmodfun_2(
                                            funs[0],
                                            funs[1],
                                            funs[2],
                                            funs[3],
                                            funs[4],
                                            funs[5],
                                            funs[6],
                                        ),
                                        K_2[7],
                                    )
                                ):
                                    if not (
                                        check_pol(
                                            rmodfun_2(
                                                funs[0],
                                                funs[1],
                                                funs[2],
                                                funs[3],
                                                funs[4],
                                                funs[5],
                                                funs[6],
                                            ),
                                            K_2[8],
                                        )
                                    ):

                                        if not (
                                            check_pol(
                                                rmodfun_2(
                                                    funs[0],
                                                    funs[1],
                                                    funs[2],
                                                    funs[3],
                                                    funs[4],
                                                    funs[5],
                                                    funs[6],
                                                ),
                                                K_2[9],
                                            )
                                        ):
                                            if not (
                                                check_pol(
                                                    rmodfun_2(
                                                        funs[0],
                                                        funs[1],
                                                        funs[2],
                                                        funs[3],
                                                        funs[4],
                                                        funs[5],
                                                        funs[6],
                                                    ),
                                                    K_2[10],
                                                )
                                            ):
                                                if not (
                                                    check_pol(
                                                        rmodfun_2(
                                                            funs[0],
                                                            funs[1],
                                                            funs[2],
                                                            funs[3],
                                                            funs[4],
                                                            funs[5],
                                                            funs[6],
                                                        ),
                                                        K_2[11],
                                                    )
                                                ):
                                                    if not (
                                                        check_pol(
                                                            rmodfun_2(
                                                                funs[0],
                                                                funs[1],
                                                                funs[2],
                                                                funs[3],
                                                                funs[4],
                                                                funs[5],
                                                                funs[6],
                                                            ),
                                                            K_2[12],
                                                        )
                                                    ):
                                                        if not (
                                                            check_pol(
                                                                rmodfun_2(
                                                                    funs[0],
                                                                    funs[1],
                                                                    funs[2],
                                                                    funs[3],
                                                                    funs[4],
                                                                    funs[5],
                                                                    funs[6],
                                                                ),
                                                                K_2[13],
                                                            )
                                                        ):
                                                            if not (
                                                                check_pol(
                                                                    rmodfun_2(
                                                                        funs[0],
                                                                        funs[1],
                                                                        funs[2],
                                                                        funs[3],
                                                                        funs[4],
                                                                        funs[5],
                                                                        funs[6],
                                                                    ),
                                                                    K_2[14],
                                                                )
                                                            ):
                                                                return True


def sheffer_cube(funs):

    if not (
        check_pol(
            rmodfun_3(
                funs[0],
                funs[1],
                funs[2],
                funs[3],
                funs[4],
                funs[5],
                funs[6],
            ),
            K_3[0],
        )
    ):
        if not (
            check_pol(
                rmodfun_3(
                    funs[0],
                    funs[1],
                    funs[2],
                    funs[3],
                    funs[4],
                    funs[5],
                    funs[6],
                ),
                K_3[1],
            )
        ):
            if not (
                check_pol(
                    rmodfun_3(
                        funs[0],
                        funs[1],
                        funs[2],
                        funs[3],
                        funs[4],
                        funs[5],
                        funs[6],
                    ),
                    K_3[2],
                )
            ):
                if not (
                    check_pol(
                        rmodfun_3(
                            funs[0],
                            funs[1],
                            funs[2],
                            funs[3],
                            funs[4],
                            funs[5],
                            funs[6],
                        ),
                        K_3[3],
                    )
                ):
                    return True


t0 = time.time()

candidates = [
    [f1, f2, f3, f4, f5, f6]
    for f1 in range(0, 16)
    for f2 in range(0, 16)
    for f3 in range(0, 5)
    for f4 in range(0, 5)
    for f5 in range(0, 5)
    for f6 in range(0, 6)
]
print(len(candidates))


for coordinate in range(0, 4):
    print(f"{coordinate = }")
    t1 = time.time()
    sheffer = []
    for candidate in candidates:
        candid = [coordinate] + candidate
        if sheffer_ln(candid):
            if sheffer_sqr(candid):
                if sheffer_cube(candid):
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
