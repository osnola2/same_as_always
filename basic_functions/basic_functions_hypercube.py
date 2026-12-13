import operator
from typing import Callable, List


def box_4(prop1: int) -> int:
    """Necessity operator on the 4-world S5 algebra A_4 (bitmask 0..15)."""
    return 15 if prop1 == 15 else 0


def neg_4(prop1: int) -> int:
    """Bitwise negation on A_4 (XOR with 0b1111 = 15)."""
    return operator.xor(15, prop1)


def conj_4(prop1: int, prop2: int) -> int:
    return operator.and_(prop1, prop2)


def falsum_4(prop1: int, prop2: int) -> int:
    return 0


def verum_4(prop1: int, prop2: int) -> int:
    return 15


def disj_4(prop1: int, prop2: int) -> int:
    return neg_4(conj_4(neg_4(prop1), neg_4(prop2)))


def imp_4(prop1: int, prop2: int) -> int:
    return disj_4(neg_4(prop1), prop2)


def cimp_4(prop1: int, prop2: int) -> int:
    return imp_4(prop2, prop1)


def eq_4(prop1: int, prop2: int) -> int:
    return conj_4(imp_4(prop1, prop2), cimp_4(prop1, prop2))


def xor_4(prop1: int, prop2: int) -> int:
    return operator.xor(prop1, prop2)


def nimp_4(prop1: int, prop2: int) -> int:
    return neg_4(imp_4(prop1, prop2))


def ncimp_4(prop1: int, prop2: int) -> int:
    return neg_4(cimp_4(prop1, prop2))


def pr1_4(prop1: int, prop2: int) -> int:
    return prop1


def pr2_4(prop1: int, prop2: int) -> int:
    return prop2


def neg1_4(prop1: int, prop2: int) -> int:
    return 15 ^ prop1


def neg2_4(prop1: int, prop2: int) -> int:
    return 15 ^ prop2


def shef_4(prop1: int, prop2: int) -> int:
    return neg_4(conj_4(prop1, prop2))


def peir_4(prop1: int, prop2: int) -> int:
    return neg_4(disj_4(prop1, prop2))


tau4: List[Callable[[int, int], int]] = [
    falsum_4,
    peir_4,
    ncimp_4,
    neg1_4,
    nimp_4,
    neg2_4,
    xor_4,
    shef_4,
    conj_4,
    eq_4,
    pr2_4,
    imp_4,
    pr1_4,
    cimp_4,
    disj_4,
    verum_4,
]
