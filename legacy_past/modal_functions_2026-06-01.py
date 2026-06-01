from modal_profiles_v_2 import *
from basic_functions_ln import *
from basic_functions_sqr import *
from basic_functions_cube import *


# def modfun_1(f0, f1, f2, f3, f4, f5, f6, prop1, prop2, verbose=False):
#     """
#     defines a the ln part of a modal function as a tuple of boolean functions
#     """

#     if modpro_1(prop1, prop2) in [[0, 0, 0, 1], [1, 1, 1, 0]]:
#         if verbose:
#             print("f0:", f0.__name__)
#         return f0(prop1, prop2)
#     if modpro_1(prop1, prop2) in [[0, 0, 1, 0], [1, 1, 0, 1]]:
#         if verbose:
#             print("f1:", f1.__name__)
#         return f1(prop1, prop2)
#     if modpro_1(prop1, prop2) in [[0, 1, 0, 0], [1, 0, 1, 1]]:
#         if verbose:
#             print("f2:", f2.__name__)
#         return f2(prop1, prop2)
#     if modpro_1(prop1, prop2) in [[1, 0, 0, 0], [0, 1, 1, 1]]:
#         if verbose:
#             print("f3:", f3.__name__)
#         return f3(prop1, prop2)
#     if modpro_1(prop1, prop2) in [[0, 0, 1, 1], [1, 1, 0, 0]]:
#         if verbose:
#             print("f4:", f4.__name__)
#         return f4(prop1, prop2)
#     if modpro_1(prop1, prop2) in [[0, 1, 0, 1], [1, 0, 1, 0]]:
#         if verbose:
#             print("f5:", f5.__name__)
#         return f5(prop1, prop2)
#     if modpro_1(prop1, prop2) in [[1, 0, 0, 1], [0, 1, 1, 0]]:
#         if verbose:
#             print("f6:", f6.__name__)
#         return f6(prop1, prop2)


# def modfun_2(f0, f1, f2, f3, f4, f5, f6, prop1, prop2, verbose=False):
#     """
#     defines a the sqr part of a modal function as a tuple of boolean functions
#     """

#     if modpro_2(prop1, prop2) in [[0, 0, 0, 1], [1, 1, 1, 0]]:
#         if verbose:
#             print("f0:", f0.__name__)
#         return f0(prop1, prop2)
#     if modpro_2(prop1, prop2) in [[0, 0, 1, 0], [1, 1, 0, 1]]:
#         if verbose:
#             print("f1:", f1.__name__)
#         return f1(prop1, prop2)
#     if modpro_2(prop1, prop2) in [[0, 1, 0, 0], [1, 0, 1, 1]]:
#         if verbose:
#             print("f2:", f2.__name__)
#         return f2(prop1, prop2)
#     if modpro_2(prop1, prop2) in [[1, 0, 0, 0], [0, 1, 1, 1]]:
#         if verbose:
#             print("f3:", f3.__name__)
#         return f3(prop1, prop2)
#     if modpro_2(prop1, prop2) in [[0, 0, 1, 1], [1, 1, 0, 0]]:
#         if verbose:
#             print("f4:", f4.__name__)
#         return f4(prop1, prop2)
#     if modpro_2(prop1, prop2) in [[0, 1, 0, 1], [1, 0, 1, 0]]:
#         if verbose:
#             print("f5:", f5.__name__)
#         return f5(prop1, prop2)
#     if modpro_2(prop1, prop2) in [[1, 0, 0, 1], [0, 1, 1, 0]]:
#         if verbose:
#             print("f6:", f6.__name__)
#         return f6(prop1, prop2)


# def modfun_3(f0, f1, f2, f3, f4, f5, f6, prop1, prop2, verbose=False):
#     """
#     defines a the cube part of a modal function as a tuple of boolean functions
#     """

#     if modpro_3(prop1, prop2) in [[0, 0, 0, 1], [1, 1, 1, 0]]:
#         if verbose:
#             print("f0:", f0.__name__)
#         return f0(prop1, prop2)
#     if modpro_3(prop1, prop2) in [[0, 0, 1, 0], [1, 1, 0, 1]]:
#         if verbose:
#             print("f1:", f1.__name__)
#         return f1(prop1, prop2)
#     if modpro_3(prop1, prop2) in [[0, 1, 0, 0], [1, 0, 1, 1]]:
#         if verbose:
#             print("f2:", f2.__name__)
#         return f2(prop1, prop2)
#     if modpro_3(prop1, prop2) in [[1, 0, 0, 0], [0, 1, 1, 1]]:
#         if verbose:
#             print("f3:", f3.__name__)
#         return f3(prop1, prop2)
#     if modpro_3(prop1, prop2) in [[0, 0, 1, 1], [1, 1, 0, 0]]:
#         if verbose:
#             print("f4:", f4.__name__)
#         return f4(prop1, prop2)
#     if modpro_3(prop1, prop2) in [[0, 1, 0, 1], [1, 0, 1, 0]]:
#         if verbose:
#             print("f5:", f5.__name__)
#         return f5(prop1, prop2)
#     if modpro_3(prop1, prop2) in [[1, 0, 0, 1], [0, 1, 1, 0]]:
#         if verbose:
#             print("f6:", f6.__name__)
#         return f6(prop1, prop2)


def rmodfun_1(f0, f1, f2, f3, f4, f5, f6):
    """
    defines a the ln part of a modal function as a tuple of boolean functions
    """

    def real_mod_fun(prop1, prop2, verbose=False):

        if modpro_1(prop1, prop2) in [[0, 0, 0, 1], [1, 1, 1, 0]]:
            if verbose:
                print("f0:", tau1[f0].__name__)
            return tau1[f0](prop1, prop2)
        if modpro_1(prop1, prop2) in [[0, 0, 1, 0], [1, 1, 0, 1]]:
            if verbose:
                print("f1:", tau1[f1].__name__)
            return tau1[f1](prop1, prop2)
        if modpro_1(prop1, prop2) in [[0, 1, 0, 0], [1, 0, 1, 1]]:
            if verbose:
                print("f2:", tau1[f2].__name__)
            return tau1[f2](prop1, prop2)
        if modpro_1(prop1, prop2) in [[1, 0, 0, 0], [0, 1, 1, 1]]:
            if verbose:
                print("f3:", tau1[f3].__name__)
            return tau1[f3](prop1, prop2)
        if modpro_1(prop1, prop2) in [[0, 0, 1, 1], [1, 1, 0, 0]]:
            if verbose:
                print("f4:", tau1[f4].__name__)
            return tau1[f4](prop1, prop2)
        if modpro_1(prop1, prop2) in [[0, 1, 0, 1], [1, 0, 1, 0]]:
            if verbose:
                print("f5:", tau1[f5].__name__)
            return tau1[f5](prop1, prop2)
        if modpro_1(prop1, prop2) in [[1, 0, 0, 1], [0, 1, 1, 0]]:
            if verbose:
                print("f6:", tau1[f6].__name__)
            return tau1[f6](prop1, prop2)

    return real_mod_fun


def rmodfun_2(f0, f1, f2, f3, f4, f5, f6, verbose=False):
    """
    defines a the sqr part of a modal function as a tuple of boolean functions
    """

    def real_mod_fun(prop1, prop2, verbose=False):

        if modpro_2(prop1, prop2) in [[0, 0, 0, 1], [1, 1, 1, 0]]:
            if verbose:
                print("f0:", tau2[f0].__name__)
            return tau2[f0](prop1, prop2)
        if modpro_2(prop1, prop2) in [[0, 0, 1, 0], [1, 1, 0, 1]]:
            if verbose:
                print("f1:", tau2[f1].__name__)
            return tau2[f1](prop1, prop2)
        if modpro_2(prop1, prop2) in [[0, 1, 0, 0], [1, 0, 1, 1]]:
            if verbose:
                print("f2:", tau2[f2].__name__)
            return tau2[f2](prop1, prop2)
        if modpro_2(prop1, prop2) in [[1, 0, 0, 0], [0, 1, 1, 1]]:
            if verbose:
                print("f3:", tau2[f3].__name__)
            return tau2[f3](prop1, prop2)
        if modpro_2(prop1, prop2) in [[0, 0, 1, 1], [1, 1, 0, 0]]:
            if verbose:
                print("f4:", tau2[f4].__name__)
            return tau2[f4](prop1, prop2)
        if modpro_2(prop1, prop2) in [[0, 1, 0, 1], [1, 0, 1, 0]]:
            if verbose:
                print("f5:", tau2[f5].__name__)
            return tau2[f5](prop1, prop2)
        if modpro_2(prop1, prop2) in [[1, 0, 0, 1], [0, 1, 1, 0]]:
            if verbose:
                print("f6:", tau2[f6].__name__)
            return tau2[f6](prop1, prop2)

    return real_mod_fun


def rmodfun_3(f0, f1, f2, f3, f4, f5, f6, verbose=False):
    """
    defines a the cube part of a modal function as a tuple of boolean functions
    """

    def real_mod_fun(prop1, prop2, verbose=False):

        if modpro_3(prop1, prop2) in [[0, 0, 0, 1], [1, 1, 1, 0]]:
            if verbose:
                print("f0:", tau3[f0].__name__)
            return tau3[f0](prop1, prop2)
        if modpro_3(prop1, prop2) in [[0, 0, 1, 0], [1, 1, 0, 1]]:
            if verbose:
                print("f1:", tau3[f1].__name__)
            return tau3[f1](prop1, prop2)
        if modpro_3(prop1, prop2) in [[0, 1, 0, 0], [1, 0, 1, 1]]:
            if verbose:
                print("f2:", tau3[f2].__name__)
            return tau3[f2](prop1, prop2)
        if modpro_3(prop1, prop2) in [[1, 0, 0, 0], [0, 1, 1, 1]]:
            if verbose:
                print("f3:", tau3[f3].__name__)
            return tau3[f3](prop1, prop2)
        if modpro_3(prop1, prop2) in [[0, 0, 1, 1], [1, 1, 0, 0]]:
            if verbose:
                print("f4:", tau3[f4].__name__)
            return tau3[f4](prop1, prop2)
        if modpro_3(prop1, prop2) in [[0, 1, 0, 1], [1, 0, 1, 0]]:
            if verbose:
                print("f5:", tau3[f5].__name__)
            return tau3[f5](prop1, prop2)
        if modpro_3(prop1, prop2) in [[1, 0, 0, 1], [0, 1, 1, 0]]:
            if verbose:
                print("f6:", tau3[f6].__name__)
            return tau3[f6](prop1, prop2)

    return real_mod_fun
