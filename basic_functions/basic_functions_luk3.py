from typing import List, Callable

def neg_luk3(x: int) -> int:
    """Standard Łukasiewicz negation: ¬x = 2 - x."""
    return 2 - x


def imp_luk3(x: int, y: int) -> int:
    """Standard Łukasiewicz implication: x → y = min(2, 2 - x + y)."""
    return min(2, 2 - x + y)


def sconj_luk3(x: int, y: int) -> int:
    """Strong (bold) conjunction (t-norm): x ⊗ y = max(0, x + y - 2)."""
    return max(0, x + y - 2)


def sdisj_luk3(x: int, y: int) -> int:
    """Strong (bold) disjunction (t-conorm): x ⊕ y = min(2, x + y)."""
    return min(2, x + y)


def wconj_luk3(x: int, y: int) -> int:
    """Weak (lattice) conjunction (min): x ∧ y = min(x, y)."""
    return min(x, y)


def wdisj_luk3(x: int, y: int) -> int:
    """Weak (lattice) disjunction (max): x ∨ y = max(x, y)."""
    return max(x, y)


def eq_luk3(x: int, y: int) -> int:
    """Equivalence connective: x ↔ y = min(x → y, y → x)."""
    return min(imp_luk3(x, y), imp_luk3(y, x))


def falsum_luk3(x: int, y: int) -> int:
    """Constant Falsum operation: returns 0."""
    return 0


def verum_luk3(x: int, y: int) -> int:
    """Constant Verum operation: returns 2."""
    return 2


def pr1_luk3(x: int, y: int) -> int:
    """First projection: returns x."""
    return x


def pr2_luk3(x: int, y: int) -> int:
    """Second projection: returns y."""
    return y


def neg1_luk3(x: int, y: int) -> int:
    """Negation of the first argument: ¬x."""
    return neg_luk3(x)


def neg2_luk3(x: int, y: int) -> int:
    """Negation of the second argument: ¬y."""
    return neg_luk3(y)


def cimp_luk3(x: int, y: int) -> int:
    """Converse implication: y → x."""
    return imp_luk3(y, x)


def shef_luk3(x: int, y: int) -> int:
    """NAND / Sheffer stroke equivalent: ¬(x ∧ y)."""
    return neg_luk3(wconj_luk3(x, y))


def peir_luk3(x: int, y: int) -> int:
    """NOR / Peirce arrow equivalent: ¬(x ∨ y)."""
    return neg_luk3(wdisj_luk3(x, y))


# List of 16 standard named binary connectives on Ł3
tau_luk3: List[Callable[[int, int], int]] = [
    falsum_luk3,
    peir_luk3,
    neg1_luk3,
    neg2_luk3,
    shef_luk3,
    wconj_luk3,
    wdisj_luk3,
    verum_luk3,
    imp_luk3,
    cimp_luk3,
    eq_luk3,
    sconj_luk3,
    sdisj_luk3,
    pr1_luk3,
    pr2_luk3,
    lambda x, y: neg_luk3(eq_luk3(x, y))  # XOR equivalent
]

tau_luk3[15].__name__ = "xor_luk3"
