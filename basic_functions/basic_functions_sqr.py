def box_2(prop1):
    if prop1 == 3:
        return 3
    else:
        return 0


def neg_2(prop1):
    return 3 ^ prop1


def conj_2(prop1, prop2):
    return prop1 & prop2


def falsum_2(prop1, prop2):
    return 0


def verum_2(prop1, prop2):
    return 3


def disj_2(prop1, prop2):
    return neg_2(conj_2(neg_2(prop1), neg_2(prop2)))


def imp_2(prop1, prop2):
    return disj_2(neg_2(prop1), prop2)


def cimp_2(prop1, prop2):
    return imp_2(prop2, prop1)


def eq_2(prop1, prop2):
    return neg_2(prop1 ^ prop2)


def xor_2(prop1, prop2):
    return prop1 ^ prop2


def nimp_2(prop1, prop2):
    return neg_2(imp_2(prop1, prop2))


def ncimp_2(prop1, prop2):
    return neg_2(cimp_2(prop1, prop2))


def pr1_2(prop1, prop2):
    return prop1


def pr2_2(prop1, prop2):
    return prop2


def neg1_2(prop1, prop2):
    return 3 ^ prop1


def neg2_2(prop1, prop2):
    return 3 ^ prop2


def shef_2(prop1, prop2):
    return neg_2(conj_2(prop1, prop2))


def peir_2(prop1, prop2):
    return neg_2(disj_2(prop1, prop2))


tau2 = [
    falsum_2,
    peir_2,
    ncimp_2,
    neg1_2,
    nimp_2,
    neg2_2,
    xor_2,
    shef_2,
    conj_2,
    eq_2,
    pr2_2,
    imp_2,
    pr1_2,
    cimp_2,
    disj_2,
    verum_2,
]

if __name__ == "__main__":
    for i, j in enumerate(tau2):
        print(i, j.__name__)
