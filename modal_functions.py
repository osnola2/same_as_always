from typing import Callable, Dict, Tuple, List
from modal_profiles_v_2 import *
from basic_functions.basic_functions_ln import *
from basic_functions.basic_functions_sqr import *
from basic_functions.basic_functions_cube import *
from basic_functions.basic_functions_hypercube import *

# Maps 4-dimensional modal profile tuples to the index (0-6) of the basic boolean function
# that should be applied for that profile on A_1, A_2, A_3.
PROFILE_MAP: Dict[Tuple[int, int, int, int], int] = {
    (0, 0, 0, 1): 0, (1, 1, 1, 0): 0,
    (0, 0, 1, 0): 1, (1, 1, 0, 1): 1,
    (0, 1, 0, 0): 2, (1, 0, 1, 1): 2,
    (1, 0, 0, 0): 3, (0, 1, 1, 1): 3,
    (0, 0, 1, 1): 4, (1, 1, 0, 0): 4,
    (0, 1, 0, 1): 5, (1, 0, 1, 0): 5,
    (1, 0, 0, 1): 6, (0, 1, 1, 0): 6,
}

# Full 8-slot profile map for A_4 (adds slot 7 for independent pairs (1, 1, 1, 1)).
PROFILE_MAP_4: Dict[Tuple[int, int, int, int], int] = {
    **PROFILE_MAP,
    (1, 1, 1, 1): 7,
}

def create_rmodfun(
    modpro_func: Callable[[int, int, bool], List[int]], 
    tau_array: List[Callable[[int, int], int]]
) -> Callable[[int, int, int, int, int, int, int], Callable[[int, int, bool], int]]:
    """
    Creates a generalized modal function generator mapping modal profiles to basic function arrays.
    
    A modal function evaluates two propositions by calculating their modal profile
    and then applying one of the seven selected basic boolean functions (f0 to f6) 
    wrapped with domain-specific transformations (tau_array).
    
    Args:
        modpro_func: The modal profile function for the target domain (modpro_1, modpro_2, or modpro_3).
        tau_array: List of logical functions for the target domain.
        
    Returns:
        A function generator which, given f0..f6 indices, returns the executable binary modal function.
    """
    def rmodfun(f0: int, f1: int, f2: int, f3: int, f4: int, f5: int, f6: int) -> Callable[[int, int, bool], int]:
        funs = (f0, f1, f2, f3, f4, f5, f6)
        
        def real_mod_fun(prop1: int, prop2: int, verbose: bool = False) -> int:
            profile = tuple(modpro_func(prop1, prop2, False))
            idx = PROFILE_MAP.get(profile)
            if idx is not None:
                f_idx = funs[idx]
                if verbose:
                    print(f"f{idx}:", tau_array[f_idx].__name__)
                return tau_array[f_idx](prop1, prop2)
            raise ValueError(f"Invalid modal profile computed: {profile}")
                
        return real_mod_fun
    return rmodfun

# Initialize domain-specific modal function creators
rmodfun_1 = create_rmodfun(modpro_1, tau1)
rmodfun_2 = create_rmodfun(modpro_2, tau2)
rmodfun_3 = create_rmodfun(modpro_3, tau3)


def rmodfun_4(
    f0: int, f1: int, f2: int, f3: int, f4: int, f5: int, f6: int, f7: int
) -> Callable[[int, int, bool], int]:
    """
    Creates a full 8-slot binary S5 modal function on the 4-world hypercube A_4.

    Slots f0..f6 handle complementary profile pairs of weight 1..3;
    slot f7 handles independent propositions with profile (1, 1, 1, 1).
    """
    funs = (f0, f1, f2, f3, f4, f5, f6, f7)

    def real_mod_fun(prop1: int, prop2: int, verbose: bool = False) -> int:
        profile = tuple(modpro_4(prop1, prop2, False))
        idx = PROFILE_MAP_4.get(profile)
        if idx is not None:
            f_idx = funs[idx]
            if verbose:
                print(f"f{idx}:", tau4[f_idx].__name__)
            return tau4[f_idx](prop1, prop2)
        raise ValueError(f"Invalid modal profile computed on A_4: {profile}")

    return real_mod_fun

