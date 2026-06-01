import sys
import os
# Adjust path to import from parent directory if run directly
if __name__ == "__main__":
    sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    from pol_check import *
    from basic_functions.basic_functions_ln import *
    from modal_functions import *

K_1 = [
    [[0]],
    [[1]],
    [[0, 1], [1, 0]],
    [[0, 0], [0, 1], [1, 1]],
    [
        [0, 0, 0, 0],
        [0, 0, 1, 1],
        [0, 1, 0, 1],
        [0, 1, 1, 0],
        [1, 0, 0, 1],
        [1, 0, 1, 0],
        [1, 1, 0, 0],
        [1, 1, 1, 1],
    ],
]

# for i in K_1:
#     print(i)
#     print(bpi(i))

# print(K_1[2])
# print(check_pol(conj_1, K_1[3]))

# for i in K_1:
#     print(check_pol(imp_1, i, verbose=True))
#     print("-" * 15)


##good for testing
# print(type(tau1))
# print(type(tau1[0]))

# for fun in range(16):
#     print("=" * 30)
#     print(tau1[fun].__name__)
#     print("=" * 30)
#     for i in K_1:
#         print(i)
#         print(
#             check_pol(rmodfun_1(fun, fun, fun, fun, 0, 0, 0), i, verbose=False)
#         )
#         print("-" * 15)


# print(f"{disj_1(0,1) =}")

# for i in K_1:
#     # print(i)
#     print(check_pol(rmodfun_1(1, 0, 0, 0, 0, 0, 0), i, verbose=True))
#     print("-" * 15)
