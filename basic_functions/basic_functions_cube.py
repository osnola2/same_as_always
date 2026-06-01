import operator


def box3(prop1):
    if prop1 == 7:
        return 7
    else:
        return 0


def neg3(prop1):
    return operator.xor(7, prop1)


def conj_3(prop1, prop2):
    return operator.and_(prop1, prop2)


def falsum_3(prop1, prop2):
    return 0


def verum_3(prop1, prop2):
    return 7


def disj_3(prop1, prop2):
    return neg3(conj_3(neg3(prop1), neg3(prop2)))


def imp_3(prop1, prop2):
    return disj_3(neg3(prop1), prop2)


def cimp_3(prop1, prop2):
    return imp_3(prop2, prop1)


def eq_3(prop1, prop2):
    return conj_3(imp_3(prop1, prop2), cimp_3(prop1, prop2))


def xor_3(prop1, prop2):
    return operator.xor(prop1, prop2)


def nimp_3(prop1, prop2):
    return neg3(imp_3(prop1, prop2))


def ncimp_3(prop1, prop2):
    return neg3(cimp_3(prop1, prop2))


def pr1_3(prop1, prop2):
    return prop1


def pr2_3(prop1, prop2):
    return prop2


def neg1_3(prop1, prop2):
    return 7 ^ prop1


def neg2_3(prop1, prop2):
    return 7 ^ prop2


def shef_3(prop1, prop2):
    return neg3(conj_3(prop1, prop2))


def peir_3(prop1, prop2):
    return neg3(disj_3(prop1, prop2))


tau3 = [
    falsum_3,
    peir_3,
    ncimp_3,
    neg1_3,
    nimp_3,
    neg2_3,
    xor_3,
    shef_3,
    conj_3,
    eq_3,
    pr2_3,
    imp_3,
    pr1_3,
    cimp_3,
    disj_3,
    verum_3,
]
