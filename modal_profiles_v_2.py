from functools import cache
from typing import List
from modal_atoms import *

@cache
def modpro_1(num1: int, num2: int, verbose: bool = False) -> List[int]:
    """
    Computes the modal profile of two propositions in the Line (ln) domain.
    
    The Line domain represents a 1-bit boolean space (propositions 0 or 1).
    A modal profile checks the bitwise overlap relationships between two propositions.
    It returns a vector of 4 binary values [overlap_both, overlap_p1_not_p2, overlap_not_p1_p2, overlap_neither]
    which determines which basic boolean function to execute.
    
    Args:
        num1: The first proposition represented as an integer bitmask.
        num2: The second proposition represented as an integer bitmask.
        verbose: If True, prints verbose evaluation details.
        
    Returns:
        A list of 4 integers representing the boolean modal profile.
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
def modpro_2(num1: int, num2: int, verbose: bool = False) -> List[int]:
    """
    Computes the modal profile of two propositions in the Square (sqr) domain.
    
    The Square domain represents a 2-bit boolean space (propositions 0 to 3).
    A modal profile checks the bitwise overlap relationships between two propositions
    under negation (represented by XOR with mask 3).
    
    Args:
        num1: The first proposition represented as an integer bitmask.
        num2: The second proposition represented as an integer bitmask.
        verbose: If True, prints verbose evaluation details.
        
    Returns:
        A list of 4 integers representing the Square modal profile.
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
def modpro_3(num1: int, num2: int, verbose: bool = False) -> List[int]:
    """
    Computes the modal profile of two propositions in the Cube domain.
    
    The Cube domain represents a 3-bit boolean space (propositions 0 to 7).
    A modal profile checks the bitwise overlap relationships between two propositions
    under negation (represented by XOR with mask 7).
    
    Args:
        num1: The first proposition represented as an integer bitmask.
        num2: The second proposition represented as an integer bitmask.
        verbose: If True, prints verbose evaluation details.
        
    Returns:
        A list of 4 integers representing the Cube modal profile.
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


@cache
def modpro_4(num1: int, num2: int, verbose: bool = False) -> List[int]:
    """
    Computes the modal profile of two propositions in the Hypercube (A_4) domain.

    The Hypercube domain represents a 4-bit boolean space (propositions 0 to 15),
    which is the minimal S5 algebra realizing the independent profile [1, 1, 1, 1].
    """
    return [
        min(1, num1 & num2),
        min(1, (num1 & (15 ^ num2))),
        min(1, ((15 ^ num1) & num2)),
        min(1, ((15 ^ num1) & (15 ^ num2))),
    ]
