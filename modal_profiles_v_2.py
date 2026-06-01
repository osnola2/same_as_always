from functools import cache, lru_cache
from modal_atoms import *


@cache
def modpro_1(num1, num2, verbose=False):
    """
    returns the modal profile of a pair of propositions
    """
    if verbose:
        print(cube_vert(num1))
        print(cube_vert(num2))
        print(
            max(cube_vert(num1 & num2)),
            max(cube_vert(num1 & (1 ^ num2))),
            max(cube_vert((1 ^ num1) & num2)),
            max(cube_vert((1 ^ num1) & (1 ^ num2))),
        )
        num_mod_pro = int(
            str(max(cube_vert(num1 & num2)))
            + str(max(cube_vert(num1 & (1 ^ num2))))
            + str(max(cube_vert((1 ^ num1) & num2)))
            + str(max(cube_vert((1 ^ num1) & (1 ^ num2)))),
            2,
        )

        print("_" * 10)
        print(num_mod_pro)
        print("_" * 10)
    return [
        min(1, num1 & num2),
        min(1, (num1 & (1 ^ num2))),
        min(
            1,
            ((1 ^ num1) & num2),
        ),
        min(1, ((1 ^ num1) & (1 ^ num2))),
    ]


@cache
def modpro_2(num1, num2, verbose=False):
    """
    returns the modal profile of a pair of propositions
    """
    if verbose:
        print(cube_vert(num1))
        print(cube_vert(num2))
        print(
            max(cube_vert(num1 & num2)),
            max(cube_vert(num1 & (3 ^ num2))),
            max(cube_vert((3 ^ num1) & num2)),
            max(cube_vert((3 ^ num1) & (3 ^ num2))),
        )
        num_mod_pro = int(
            str(max(cube_vert(num1 & num2)))
            + str(max(cube_vert(num1 & (3 ^ num2))))
            + str(max(cube_vert((3 ^ num1) & num2)))
            + str(max(cube_vert((3 ^ num1) & (3 ^ num2)))),
            2,
        )

        print("_" * 10)
        print(num_mod_pro)
        print("_" * 10)
    return [
        min(1, num1 & num2),
        min(1, (num1 & (3 ^ num2))),
        min(
            1,
            ((3 ^ num1) & num2),
        ),
        min(1, ((3 ^ num1) & (3 ^ num2))),
    ]


@cache
def modpro_3(num1, num2, verbose=False):
    """
    returns the modal profile of a pair of propositions
    """
    if verbose:
        print(cube_vert(num1))
        print(cube_vert(num2))
        print(
            max(cube_vert(num1 & num2)),
            max(cube_vert(num1 & (7 ^ num2))),
            max(cube_vert((7 ^ num1) & num2)),
            max(cube_vert((7 ^ num1) & (7 ^ num2))),
        )
        num_mod_pro = int(
            str(max(cube_vert(num1 & num2)))
            + str(max(cube_vert(num1 & (7 ^ num2))))
            + str(max(cube_vert((7 ^ num1) & num2)))
            + str(max(cube_vert((7 ^ num1) & (7 ^ num2)))),
            2,
        )

        print("_" * 10)
        print(num_mod_pro)
        print("_" * 10)
    return [
        min(1, num1 & num2),
        min(1, (num1 & (7 ^ num2))),
        min(
            1,
            ((7 ^ num1) & num2),
        ),
        min(1, ((7 ^ num1) & (7 ^ num2))),
    ]


# mod_profiles1 = []
# for i in range(2):
#     for j in range(2):
#         print(ln_vert(i), ln_vert(j), modpro_1(i, j))
#         if modpro_1(i, j) not in mod_profiles1:
#             mod_profiles1.append(modpro_1(i, j))
# mod_profiles = sorted(mod_profiles1)
# # print(f"{mod_profiles1 = }")


# mod_profiles2 = []
# for i in range(4):
#     for j in range(4):
#         print(sqr_vert(i), sqr_vert(j), modpro_2(i, j))
#         if modpro_2(i, j) not in mod_profiles2:
#             mod_profiles2.append(modpro_2(i, j))
# mod_profiles2 = sorted(mod_profiles2)
# # print(f"{mod_profiles2 = }")


# mod_profiles3 = []
# for i in range(8):
#     for j in range(8):
#         print(cube_vert(i), cube_vert(j), modpro_3(i, j))
#         if modpro_3(i, j) not in mod_profiles3:
#             mod_profiles3.append(modpro_3(i, j))
# mod_profiles3 = sorted(mod_profiles3)


# print(f"{mod_profiles3 = }")


# mod_profiles = []
# for i in range(4):
#     for j in range(4):
#         print(sqr_vert(i), sqr_vert(j), modpro_2(i, j))
#         if modpro_2(i, j) not in mod_profiles:
#             mod_profiles.append(modpro_2(i, j))
# mod_profiles = sorted(mod_profiles)
# print(f"{mod_profiles = }")

# mod_profiles = []
# for i in range(8):
#     for j in range(8):
#         print(cube_vert(i), cube_vert(j), modpro_3(i, j))
#         if modpro_3(i, j) not in mod_profiles:
#             mod_profiles.append(modpro_3(i, j))
# mod_profiles = sorted(mod_profiles)
# print(f"{mod_profiles = }")
