def box_1(prop1):
    if prop1 == 1:
        return 1
    else:
        return 0


def neg_1(prop1):
    return 1 ^ prop1


def conj_1(prop1, prop2):
    return prop1 & prop2


def falsum_1(prop1, prop2):
    return 0


def verum_1(prop1, prop2):
    return 1


def disj_1(prop1, prop2):
    return neg_1(conj_1(neg_1(prop1), neg_1(prop2)))


def imp_1(prop1, prop2):
    return disj_1(neg_1(prop1), prop2)


def cimp_1(prop1, prop2):
    return imp_1(prop2, prop1)


def eq_1(prop1, prop2):
    return conj_1(imp_1(prop1, prop2), cimp_1(prop1, prop2))


def xor_1(prop1, prop2):

    return prop1 ^ prop2


def nimp_1(prop1, prop2):
    return neg_1(imp_1(prop1, prop2))


def ncimp_1(prop1, prop2):
    return neg_1(cimp_1(prop1, prop2))


def pr1_1(prop1, prop2):
    return prop1


def pr2_1(prop1, prop2):
    return prop2


def neg1_1(prop1, prop2):
    return 1 ^ prop1


def neg2_1(prop1, prop2):
    return 1 ^ prop2


def shef_1(prop1, prop2):
    return neg_1(conj_1(prop1, prop2))


def peir_1(prop1, prop2):
    return neg_1(disj_1(prop1, prop2))


tau1 = [
    falsum_1,
    peir_1,
    ncimp_1,
    neg1_1,
    nimp_1,
    neg2_1,
    xor_1,
    shef_1,
    conj_1,
    eq_1,
    pr2_1,
    imp_1,
    pr1_1,
    cimp_1,
    disj_1,
    verum_1,
]
