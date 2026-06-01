from modal_profiles_v_2 import *
from basic_functions_ln import *
from basic_functions_sqr import *
from basic_functions_cube import *

PROFILE_MAP = {
    (0, 0, 0, 1): 0, (1, 1, 1, 0): 0,
    (0, 0, 1, 0): 1, (1, 1, 0, 1): 1,
    (0, 1, 0, 0): 2, (1, 0, 1, 1): 2,
    (1, 0, 0, 0): 3, (0, 1, 1, 1): 3,
    (0, 0, 1, 1): 4, (1, 1, 0, 0): 4,
    (0, 1, 0, 1): 5, (1, 0, 1, 0): 5,
    (1, 0, 0, 1): 6, (0, 1, 1, 0): 6,
}

def create_rmodfun(modpro_func, tau_array):
    """
    Creates a generalized rmodfun mapping modal profiles to tau arrays.
    """
    def rmodfun(f0, f1, f2, f3, f4, f5, f6, verbose=False):
        funs = (f0, f1, f2, f3, f4, f5, f6)
        
        def real_mod_fun(prop1, prop2, verbose=False):
            profile = tuple(modpro_func(prop1, prop2))
            idx = PROFILE_MAP.get(profile)
            if idx is not None:
                f_idx = funs[idx]
                if verbose:
                    print(f"f{idx}:", tau_array[f_idx].__name__)
                return tau_array[f_idx](prop1, prop2)
                
        return real_mod_fun
    return rmodfun

rmodfun_1 = create_rmodfun(modpro_1, tau1)
rmodfun_2 = create_rmodfun(modpro_2, tau2)
rmodfun_3 = create_rmodfun(modpro_3, tau3)
