"""
Core Math Module.
Contains the hardcoded truth tables for the 44 foundational atoms.
Algebraic definitions are included as comments for reference.
"""

ATOMS = [
    # Atom 1: f_1(x) \, (x) = x
    ( 1, tuple([0, 1, 2]) ),

    # Atom 2: f_2(x) \, (\alpha) = 0
    ( 1, tuple([0, 0, 0]) ),

    # Atom 3: f_3(x) \, (\alpha_0) = -x
    ( 1, tuple([0, 2, 1]) ),

    # Atom 4: f_4(x) \, (\alpha_3) = -inv(inv(x))
    ( 1, tuple([1, 2, 1]) ),

    # Atom 5: f_5(x) \, (\beta) = \neg\neg x
    ( 1, tuple([0, 2, 2]) ),

    # Atom 6: f_6(x) \, (\beta_0) = \neg x
    ( 1, tuple([2, 0, 0]) ),

    # Atom 7: f_7(x) \, (\iota) = x + 1
    ( 1, tuple([1, 2, 0]) ),

    # Atom 8: f_8(x,y) \, (\alpha_1) = 1 - \bot(y \supset x)
    ( 2, tuple([2, 2, 2, 2, 2, 0, 2, 2, 2]) ),

    # Atom 9: f_9(x,y) \, (\alpha_2) = 1 - \bot(x \cdot y)
    ( 2, tuple([2, 2, 2, 2, 0, 2, 2, 2, 0]) ),

    # Atom 10: f_{10}(x,y) \, (\alpha_4) = -inv(inv(\max(x,y)))
    ( 2, tuple([1, 2, 1, 2, 2, 1, 1, 1, 1]) ),

    # Atom 11: f_{11}(x,y) \, (\alpha_5) = (inv(x) \sim inv(y)) - 1
    ( 2, tuple([1, 0, 1, 0, 1, 0, 1, 0, 1]) ),

    # Atom 12: f_{12}(x,y) \, (\alpha_6) = -inv(inv(\min(x,y)))
    ( 2, tuple([1, 1, 1, 1, 2, 2, 1, 2, 1]) ),

    # Atom 13: f_{13}(x,y) \, (\alpha_7) = \min(inv(inv(x)), y)
    ( 2, tuple([0, 1, 2, 0, 1, 1, 0, 1, 2]) ),

    # Atom 14: f_{14}(x,y) \, (\beta_1) = \neg\neg\min(x,y)
    ( 2, tuple([0, 0, 0, 0, 2, 2, 0, 2, 2]) ),

    # Atom 15: f_{15}(x,y) \, (\beta_2) = \max(x, \neg\neg\min(x,y))
    ( 2, tuple([0, 0, 0, 1, 2, 2, 2, 2, 2]) ),

    # Atom 16: f_{16}(x,y) \, (\beta_5) = \neg\neg\max(x,y)
    ( 2, tuple([0, 2, 2, 2, 2, 2, 2, 2, 2]) ),

    # Atom 17: f_{17}(x,y) \, (\beta_6) = \max(\neg\neg x, inv(inv(y)))
    ( 2, tuple([2, 1, 2, 2, 2, 2, 2, 2, 2]) ),

    # Atom 18: f_{18}(x,y) \, (\beta_7) = \max(\neg\neg x, \neg(y+1))
    ( 2, tuple([0, 0, 2, 2, 2, 2, 2, 2, 2]) ),

    # Atom 19: f_{19}(x,y) \, (\beta_8) = \neg y \supset x
    ( 2, tuple([0, 2, 2, 1, 2, 2, 2, 2, 2]) ),

    # Atom 20: f_{20}(x,y) \, (\beta_9) = \max(\max(x, \neg\neg\min(x,y)), y)
    ( 2, tuple([0, 1, 2, 1, 2, 2, 2, 2, 2]) ),

    # Atom 21: f_{21}(x,y) \, (\gamma) = -(x + y)
    ( 2, tuple([0, 2, 1, 2, 1, 0, 1, 0, 2]) ),

    # Atom 22: f_{22}(x,y) \, (\gamma_1) = inv(inv(x - y)) + y
    ( 2, tuple([2, 0, 0, 1, 0, 1, 2, 2, 1]) ),

    # Atom 23: f_{23}(x,y) \, (\delta) = \min(x, \neg\neg y)
    ( 2, tuple([0, 0, 0, 0, 1, 1, 0, 2, 2]) ),

    # Atom 24: f_{24}(x,y) \, (\varepsilon) = x \land' \bot y
    ( 2, tuple([0, 0, 0, 2, 1, 2, 2, 2, 2]) ),

    # Atom 25: f_{25}(x,y) \, (\zeta_1) = x \cdot \bot(x \cdot y)
    ( 2, tuple([0, 0, 0, 2, 1, 2, 1, 1, 2]) ),

    # Atom 26: f_{26}(x,y) \, (\zeta_2) = \max(x, \min(\neg x, y))
    ( 2, tuple([0, 1, 2, 1, 1, 1, 2, 2, 2]) ),

    # Atom 27: f_{27}(x,y) \, (\eta) = (x \supset y) \supset x
    ( 2, tuple([0, 0, 0, 2, 1, 1, 2, 2, 2]) ),

    # Atom 28: f_{28}(x,y) \, (\theta) = x \cdot \bot(y - 1)
    ( 2, tuple([0, 0, 0, 2, 2, 1, 1, 1, 2]) ),

    # Atom 29: f_{29}(x,y) \, (\varkappa) = \min(x,y)
    ( 2, tuple([0, 0, 0, 0, 1, 1, 0, 1, 2]) ),

    # Atom 30: f_{30}(x,y) \, (\lambda) = x \nabla y
    ( 2, tuple([0, 2, 2, 2, 1, 2, 2, 2, 2]) ),

    # Atom 31: f_{31}(x,y,z) \, (\beta_3) = \neg\neg(x \sim (y \sim z))
    ( 3, tuple([0, 2, 2, 2, 0, 0, 2, 0, 0, 2, 0, 0, 0, 2, 2, 0, 2, 2, 2, 0, 0, 0, 2, 2, 0, 2, 2]) ),

    # Atom 32: f_{32}(x,y,z) \, (\beta_4) = \neg\neg maj(x,y,z)
    ( 3, tuple([0, 0, 0, 0, 2, 2, 0, 2, 2, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 2, 2, 2, 2, 2, 2, 2, 2]) ),

    # Atom 33: f_{33}(x,y,z) \, (\gamma_0) = (z+1) - (((z+1)-x) \nabla ((z+1)-y))
    ( 3, tuple([0, 0, 0, 2, 0, 1, 2, 0, 1, 2, 0, 1, 1, 1, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 2, 2]) ),

    # Atom 34: f_{34}(x,y,z) \, (\delta_0) = x \cdot (y \cdot z)
    ( 3, tuple([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 2, 1, 0, 0, 0, 0, 2, 1, 0, 1, 2]) ),

    # Atom 35: f_{35}(x,y,z) \, (\delta_1) = (x \land y) \land' (x \land z) \land' (y \land z)
    ( 3, tuple([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 2, 0, 0, 0, 0, 1, 2, 0, 2, 2]) ),

    # Atom 36: f_{36}(x,y,z) \, (\varepsilon_0) = x \land' \min(\bot y, \bot z)
    ( 3, tuple([0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 2, 1, 1, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]) ),

    # Atom 37: f_{37}(x,y,z) \, (\varepsilon_1) = aux(x, aux(y,z)) \text{ where } aux(x,y) = \max(x \land' y, \neg\max(x,y))
    ( 3, tuple([0, 2, 2, 2, 0, 0, 2, 0, 0, 2, 0, 0, 0, 1, 2, 0, 2, 2, 2, 0, 0, 0, 2, 2, 0, 2, 2]) ),

    # Atom 38: f_{38}(x,y,z) \, (\varepsilon_2) = \max(x \land' y, \min(x \nabla y, \neg z))
    ( 3, tuple([0, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 1, 1, 1, 2, 2, 2, 2, 0, 0, 2, 2, 2, 2, 2, 2]) ),

    # Atom 39: f_{39}(x,y,z) \, (\zeta) = x \cdot \bot(x \cdot y \cdot \neg z)
    ( 3, tuple([0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 1, 2, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1]) ),

    # Atom 40: f_{40}(x,y,z) \, (\zeta_0) = \min(x, \max(\bot y, \neg\neg z))
    ( 3, tuple([0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2]) ),

    # Atom 41: f_{41}(x,y,z) \, (\zeta_3) = \min(x \sim (y \sim z), y \sim (z \sim x), z \sim (x \sim y))
    ( 3, tuple([0, 1, 2, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 1, 2, 0, 2, 1, 2, 0, 0, 0, 2, 1, 0, 1, 2]) ),

    # Atom 42: f_{42}(x,y,z) \, (\zeta_4) = \max(\min(\max(x, \min(\neg x, y)), z), \min(x \cdot y, y \cdot z) \cdot z)
    ( 3, tuple([0, 0, 0, 0, 1, 1, 0, 1, 2, 0, 1, 1, 0, 1, 2, 0, 2, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2]) ),

    # Atom 43: f_{43}(x,y,z) \, (\eta_0) = \min((x \supset y) \supset x, (x \supset z) \supset x)
    ( 3, tuple([0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2]) ),

    # Atom 44: f_{44}(x,y,z) \, (\mu) = maj(x,y,z)
    ( 3, tuple([0, 0, 0, 0, 1, 1, 0, 1, 2, 0, 1, 1, 1, 1, 1, 1, 1, 2, 0, 1, 2, 1, 1, 2, 2, 2, 2]) ),

]
