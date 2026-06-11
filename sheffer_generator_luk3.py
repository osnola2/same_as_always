from typing import List, Tuple, Dict, Iterator
import time
import itertools
from pol_check import check_pol
from matrices.matrices_luk3 import K_luk3
from basic_functions.basic_functions_luk3 import (
    neg_luk3, imp_luk3, sconj_luk3, sdisj_luk3, wconj_luk3, wdisj_luk3, eq_luk3
)

# Standard order of input pairs on E3
INPUT_PAIRS: List[Tuple[int, int]] = [
    (0, 0), (0, 1), (0, 2),
    (1, 0), (1, 1), (1, 2),
    (2, 0), (2, 1), (2, 2)
]

def make_evaluator(outputs: Tuple[int, ...]) -> Callable[[int, int], int]:
    """
    Creates a callable binary function from a 9-tuple of outputs.
    """
    val_map = {INPUT_PAIRS[i]: outputs[i] for i in range(9)}
    def fun(x: int, y: int) -> int:
        return val_map[(x, y)]
    fun.__name__ = f"luk3_op_{''.join(map(str, outputs))}"
    return fun


def synthesize_formulas(max_depth: int = 3) -> Dict[Tuple[int, ...], str]:
    """
    Recursively synthesizes formulas using Ł3 connectives and caches their 9-tuple truth tables.
    Returns a dictionary mapping truth table tuples to their shortest symbolic formulas.
    """
    # Initialize cache with base elements
    # Projections, constants
    cache: Dict[Tuple[int, ...], str] = {}
    
    def evaluate_formula_binary(op_func) -> Callable[[Tuple[int, ...], Tuple[int, ...]], Tuple[int, ...]]:
        return lambda t1, t2: tuple(op_func(t1[i], t2[i]) for i in range(9))
        
    def evaluate_formula_unary(op_func) -> Callable[[Tuple[int, ...]], Tuple[int, ...]]:
        return lambda t1: tuple(op_func(t1[i]) for i in range(9))

    eval_neg = evaluate_formula_unary(neg_luk3)
    eval_imp = evaluate_formula_binary(imp_luk3)
    eval_sconj = evaluate_formula_binary(sconj_luk3)
    eval_sdisj = evaluate_formula_binary(sdisj_luk3)
    eval_wconj = evaluate_formula_binary(wconj_luk3)
    eval_wdisj = evaluate_formula_binary(wdisj_luk3)
    eval_eq = evaluate_formula_binary(eq_luk3)

    # Base values (depth 0)
    p_val = tuple(x for x, y in INPUT_PAIRS)
    q_val = tuple(y for x, y in INPUT_PAIRS)
    c0_val = tuple(0 for _ in range(9))
    c1_val = tuple(1 for _ in range(9))
    c2_val = tuple(2 for _ in range(9))

    current_layer = {
        p_val: "p",
        q_val: "q",
        c0_val: "0",
        c1_val: "1",
        c2_val: "2"
    }
    
    cache.update(current_layer)

    for depth in range(1, max_depth + 1):
        next_layer: Dict[Tuple[int, ...], str] = {}
        
        # Unary operations
        for val, expr in list(cache.items()):
            n_val = eval_neg(val)
            n_expr = f"¬({expr})" if len(expr) > 1 else f"¬{expr}"
            if n_val not in cache or len(n_expr) < len(cache[n_val]):
                next_layer[n_val] = n_expr

        # Binary operations
        for (v1, e1), (v2, e2) in itertools.product(cache.items(), cache.items()):
            # Try implication (→)
            imp = eval_imp(v1, v2)
            expr_imp = f"({e1} → {e2})"
            if imp not in cache or len(expr_imp) < len(cache[imp]):
                if imp not in next_layer or len(expr_imp) < len(next_layer[imp]):
                    next_layer[imp] = expr_imp

            # Try strong conjunction (⊗)
            sconj = eval_sconj(v1, v2)
            expr_sconj = f"({e1} ⊗ {e2})"
            if sconj not in cache or len(expr_sconj) < len(cache[sconj]):
                if sconj not in next_layer or len(expr_sconj) < len(next_layer[sconj]):
                    next_layer[sconj] = expr_sconj

            # Try strong disjunction (⊕)
            sdisj = eval_sdisj(v1, v2)
            expr_sdisj = f"({e1} ⊕ {e2})"
            if sdisj not in cache or len(expr_sdisj) < len(cache[sdisj]):
                if sdisj not in next_layer or len(expr_sdisj) < len(next_layer[sdisj]):
                    next_layer[sdisj] = expr_sdisj

            # Try weak conjunction (∧)
            wconj = eval_wconj(v1, v2)
            expr_wconj = f"({e1} ∧ {e2})"
            if wconj not in cache or len(expr_wconj) < len(cache[wconj]):
                if wconj not in next_layer or len(expr_wconj) < len(next_layer[wconj]):
                    next_layer[wconj] = expr_wconj

            # Try weak disjunction (∨)
            wdisj = eval_wdisj(v1, v2)
            expr_wdisj = f"({e1} ∨ {e2})"
            if wdisj not in cache or len(expr_wdisj) < len(cache[wdisj]):
                if wdisj not in next_layer or len(expr_wdisj) < len(next_layer[wdisj]):
                    next_layer[wdisj] = expr_wdisj

        cache.update(next_layer)
        
    return cache


def to_ascii_formula(formula: str) -> str:
    """Translates math symbols to safe ASCII representation for Windows console output."""
    return (formula
            .replace("¬", "~")
            .replace("→", "->")
            .replace("⊗", "*")
            .replace("⊕", "+")
            .replace("∧", "/\\")
            .replace("∨", "\\/"))


if __name__ == "__main__":
    print("=" * 50)
    print("L3 SHEFFER FUNCTION COMPUTATIONAL SOLVER")
    print("=" * 50)
    
    print("Phase 1: Synthesizing and caching formulas...")
    t0 = time.time()
    formula_map = synthesize_formulas(max_depth=3)
    t1 = time.time()
    print(f"Synthesized {len(formula_map)} distinct operations in {t1 - t0:.2f} seconds.")

    print("\nPhase 2: Generating all 19,683 candidates...")
    candidates = list(itertools.product(range(3), repeat=9))
    print(f"Generated {len(candidates)} candidate binary functions.")

    print("\nPhase 3: Solving for Sheffer functions...")
    sheffer_functions: List[Tuple[int, ...]] = []
    
    t2 = time.time()
    for candidate in candidates:
        evaluator = make_evaluator(candidate)
        # Check if function violates all 17 maximal clones
        is_sheffer = True
        for K in K_luk3:
            if check_pol(evaluator, K):
                is_sheffer = False
                break
        if is_sheffer:
            sheffer_functions.append(candidate)
    t3 = time.time()

    print(f"Sheffer search completed in {t3 - t2:.2f} seconds.")
    print(f"Total Sheffer functions found in L3: {len(sheffer_functions)}")
    print(f"Functional completeness ratio: {len(sheffer_functions) / len(candidates) * 100:.2f}%")

    print("\nSample Sheffer Functions with synthesized formulas (ASCII translation for console):")
    print("-" * 55)
    printed = 0
    sheffer_formulas_list = []
    for sf in sheffer_functions:
        formula = formula_map.get(sf)
        if formula:
            sheffer_formulas_list.append((sf, formula))
            if printed < 10:
                print(f"Function {printed}: {sf} -> {to_ascii_formula(formula)}")
                printed += 1

    # Save results to a file for use by the visualizer
    with open("luk3_sheffer_list.txt", "w", encoding="utf-8") as f:
        for sf in sheffer_functions:
            formula = formula_map.get(sf, "Unknown/Complex")
            f.write(f"{list(sf)} : {formula}\n")
    print(f"\nSaved all {len(sheffer_functions)} Sheffer functions to luk3_sheffer_list.txt.")
    print("=" * 50)

