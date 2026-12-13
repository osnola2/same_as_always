"""
4-Stage Profile-Weight Stratified Solver for Binary Sheffer Functions in S5.

Exhaustively enumerates all binary Sheffer functions over the full 2^32 = 4,294,967,296
space of binary propositional S5 operations in Moody octuple coordinates
<f0, f1, f2, f3, f4, f5, f6; f7> in {0, ..., 15}^8 against Ratsa's 26 maximal clones
(R_0..R_25 across A_1, A_2, A_3, A_4).

Stratification principle:
    Stage 1 (A_1, Line, 1 world):   weight-1 profiles -> 4 bits -> 16 cores -> 2 (NOR, NAND)
    Stage 2 (A_2, Square, 2 worlds): weights 1 & 2 -> 2 * 16^3 = 8,192 configs -> 1,902
    Stage 3 (A_3, Cube, 3 worlds):   weights 1..3 -> 1,902 * 8^4 = 7,790,592 -> 5,262,596 7-tuples
    Stage 4 (A_4, 4-Cube, 4 worlds): weight 4 (slot f7) -> 8 odd-weight choices -> 42,100,768 octuples
"""

import argparse
import itertools
import json
import time
from typing import Any, Callable, Dict, List, Sequence, Tuple

import numpy as np

from basic_functions.basic_functions_cube import tau3
from basic_functions.basic_functions_hypercube import tau4
from basic_functions.basic_functions_ln import tau1
from basic_functions.basic_functions_sqr import tau2
from matrices.matrices_cube import K_3
from matrices.matrices_hypercube import K_4
from matrices.matrices_ln import K_1
from matrices.matrices_sqr import K_2
from modal_functions import (
    PROFILE_MAP,
    PROFILE_MAP_4,
    rmodfun_1,
    rmodfun_2,
    rmodfun_3,
    rmodfun_4,
)
from modal_profiles_v_2 import modpro_1, modpro_2, modpro_3, modpro_4
from pol_check import check_pol

# Indices of the 15-relation irredundant binary Sheffer core within K_1, K_2, K_3, K_4:
#   A_1: R_0, R_1, R_2              (indices 0, 1, 2 in K_1)
#   A_2: R_5, R_6, R_10, R_14..R_17 (indices 0, 1, 5, 9, 10, 11, 12 in K_2)
#   A_3: R_20, R_21, R_22, R_23     (indices 0, 1, 2, 3 in K_3)
#   A_4: R_25                       (index 1 in K_4)
CORE15_K1_INDICES = (0, 1, 2)
CORE15_K2_INDICES = (0, 1, 5, 9, 10, 11, 12)
CORE15_K3_INDICES = (0, 1, 2, 3)
CORE15_K4_INDICES = (1,)

CONNECTIVE_NAMES: List[str] = [f.__name__.replace("_1", "") for f in tau1]


def sheffer_ln(funs: Sequence[int]) -> bool:
    """Checks if the Moody tuple violates all 5 Post clones K_1 on A_1 (Line)."""
    modfun = rmodfun_1(*funs[:7])
    return not any(check_pol(modfun, k) for k in K_1)


def sheffer_sqr(funs: Sequence[int]) -> bool:
    """Checks if the Moody tuple violates all 15 Ratsa clones K_2 on A_2 (Square)."""
    modfun = rmodfun_2(*funs[:7])
    return not any(check_pol(modfun, k) for k in K_2)


def sheffer_cube(funs: Sequence[int]) -> bool:
    """Checks if the Moody tuple violates all 4 Ratsa clones K_3 on A_3 (Cube)."""
    modfun = rmodfun_3(*funs[:7])
    return not any(check_pol(modfun, k) for k in K_3)


def sheffer_hypercube(funs: Sequence[int]) -> bool:
    """Checks if the Moody octuple violates both Ratsa clones K_4 = [M_24, M_25] on A_4."""
    modfun = rmodfun_4(*funs[:8])
    return not any(check_pol(modfun, k) for k in K_4)


def is_s5_sheffer(funs8: Sequence[int]) -> bool:
    """Exact single-function check against all 26 Ratsa maximal clones (R_0..R_25)."""
    return (
        sheffer_ln(funs8)
        and sheffer_sqr(funs8)
        and sheffer_cube(funs8)
        and sheffer_hypercube(funs8)
    )


def _precompute_domain(
    n_vals: int,
    modpro_fn: Callable[[int, int, bool], List[int]],
    tau_arr: List[Callable[[int, int], int]],
    profile_map: Dict[Tuple[int, int, int, int], int],
) -> Tuple[np.ndarray, np.ndarray]:
    prof_idx = np.zeros((n_vals, n_vals), dtype=np.int32)
    for x in range(n_vals):
        for y in range(n_vals):
            prof_idx[x, y] = profile_map[tuple(modpro_fn(x, y, False))]

    tau_val = np.zeros((16, n_vals, n_vals), dtype=np.int32)
    for f in range(16):
        for x in range(n_vals):
            for y in range(n_vals):
                tau_val[f, x, y] = tau_arr[f](x, y)
    return prof_idx, tau_val


def _check_pol_table(table: np.ndarray, mat: List[List[int]]) -> bool:
    mat_set = {tuple(row) for row in mat}
    arity = len(mat[0])
    for v1 in mat:
        for v2 in mat:
            res = tuple(int(table[v1[k], v2[k]]) for k in range(arity))
            if res not in mat_set:
                return False
    return True


def _matrix_pairs(mat: List[List[int]]) -> Tuple[np.ndarray, np.ndarray]:
    v1s, v2s = [], []
    for a in mat:
        for b in mat:
            v1s.append(a)
            v2s.append(b)
    return np.array(v1s, dtype=np.int32), np.array(v2s, dtype=np.int32)


def solve_s5_sheffer_stratified(
    use_minimal_core: bool = False,
    verify_legacy: bool = True,
    verify_samples: int = 8,
) -> Dict[str, Any]:
    """
    Runs the 4-stage profile-weight stratified enumeration over all 2^32 binary S5 functions.

    Args:
        use_minimal_core: If True, filters using only the 15-relation irredundant binary core
            instead of all 26 relations (yielding identical counts).
        verify_legacy: If True, also tallies the legacy partial box (coord 0..3, f1..f2 in 0..15,
            f3..f5 in 0..4, f6 in 0..5) to verify exact match (0, 11482, 0, 11658).
        verify_samples: Number of discovered Sheffer octuples to cross-check with `is_s5_sheffer`.

    Returns:
        A structured dictionary of exact counts, timings, per-slot breakdowns, and samples.
    """
    t0 = time.perf_counter()

    k1_active = [K_1[i] for i in CORE15_K1_INDICES] if use_minimal_core else K_1
    k2_active = [K_2[i] for i in CORE15_K2_INDICES] if use_minimal_core else K_2
    k3_active = [K_3[i] for i in CORE15_K3_INDICES] if use_minimal_core else K_3
    k4_active = [K_4[i] for i in CORE15_K4_INDICES] if use_minimal_core else K_4

    _, tau_v1 = _precompute_domain(2, modpro_1, tau1, PROFILE_MAP)
    prof2, tau_v2 = _precompute_domain(4, modpro_2, tau2, PROFILE_MAP)
    prof3, tau_v3 = _precompute_domain(8, modpro_3, tau3, PROFILE_MAP)
    prof4, tau_v4 = _precompute_domain(16, modpro_4, tau4, PROFILE_MAP_4)

    # ------------------------------------------------------------------
    # STAGE 1 (A_1, Line): 4 weight-1 bits -> 16 Boolean cores -> 2
    # ------------------------------------------------------------------
    t_s1 = time.perf_counter()
    valid_a1: List[Tuple[int, int, int, int]] = []
    for b0, b1, b2, b3 in itertools.product((0, 1), repeat=4):
        tbl1 = np.array([[b0, b1], [b2, b3]], dtype=np.int32)
        if not any(_check_pol_table(tbl1, R) for R in k1_active):
            valid_a1.append((b0, b1, b2, b3))

    slot_bit_coords = [(0, 0), (0, 1), (1, 0), (1, 1)]
    allowed_f_for_bit: Dict[Tuple[int, int], List[int]] = {
        (s, b): [
            f
            for f in range(16)
            if int(tau_v1[f, slot_bit_coords[s][0], slot_bit_coords[s][1]]) == b
        ]
        for s in range(4)
        for b in (0, 1)
    }
    t_s1_end = time.perf_counter()

    # ------------------------------------------------------------------
    # STAGE 2 (A_2, Square): valid_a1 x (f4, f5, f6) -> 8,192 -> 1,902
    # ------------------------------------------------------------------
    t_s2 = time.perf_counter()
    a2_survivors: List[Tuple[int, int, int, int]] = []
    for a1_idx, b_tuple in enumerate(valid_a1):
        rep_f = [allowed_f_for_bit[(s, b_tuple[s])][0] for s in range(4)]
        for f4 in range(16):
            for f5 in range(16):
                for f6 in range(16):
                    funs7 = rep_f + [f4, f5, f6]
                    tbl2 = np.empty((4, 4), dtype=np.int32)
                    for x in range(4):
                        for y in range(4):
                            tbl2[x, y] = tau_v2[funs7[prof2[x, y]], x, y]
                    if not any(_check_pol_table(tbl2, R) for R in k2_active):
                        a2_survivors.append((a1_idx, f4, f5, f6))
    t_s2_end = time.perf_counter()

    # ------------------------------------------------------------------
    # STAGE 3 (A_3, Cube): 1,902 x 8^4 = 7,790,592 -> 5,262,596 7-tuples
    # ------------------------------------------------------------------
    t_s3 = time.perf_counter()
    r_ok_tables = []
    r_pair_lists = []
    for R in k3_active:
        arity = len(R[0])
        ok = np.zeros((8,) * arity, dtype=bool)
        for row in R:
            ok[tuple(row)] = True
        r_ok_tables.append((arity, ok))
        r_pair_lists.append(_matrix_pairs(R))

    s4_pos = np.argwhere(prof3 == 4)
    s5_pos = np.argwhere(prof3 == 5)
    s6_pos = np.argwhere(prof3 == 6)

    total_a3_sheffer = 0
    by_a1_core = [0] * len(valid_a1)
    by_f0 = [0] * 16
    legacy_box_counts = [0, 0, 0, 0]
    a3_preserved_counts = [0] * len(k3_active)
    a3_exclusive_counts = [0] * len(k3_active)
    sample_7tuples: List[Tuple[int, ...]] = []

    for a1_idx, b_tuple in enumerate(valid_a1):
        f0_list = allowed_f_for_bit[(0, b_tuple[0])]
        f1_list = allowed_f_for_bit[(1, b_tuple[1])]
        f2_list = allowed_f_for_bit[(2, b_tuple[2])]
        f3_list = allowed_f_for_bit[(3, b_tuple[3])]

        grid = np.array(
            list(itertools.product(f0_list, f1_list, f2_list, f3_list)),
            dtype=np.int32,
        )
        g0, g1, g2, g3 = grid[:, 0], grid[:, 1], grid[:, 2], grid[:, 3]

        base_tbl3 = np.zeros((len(grid), 8, 8), dtype=np.int32)
        for x in range(8):
            for y in range(8):
                s = int(prof3[x, y])
                if s == 0:
                    base_tbl3[:, x, y] = tau_v3[g0, x, y]
                elif s == 1:
                    base_tbl3[:, x, y] = tau_v3[g1, x, y]
                elif s == 2:
                    base_tbl3[:, x, y] = tau_v3[g2, x, y]
                elif s == 3:
                    base_tbl3[:, x, y] = tau_v3[g3, x, y]

        leg_mask_03 = (g0 < 4) & (g3 < 5)
        my_a2 = [(f4, f5, f6) for (t, f4, f5, f6) in a2_survivors if t == a1_idx]

        for f4, f5, f6 in my_a2:
            for x, y in s4_pos:
                base_tbl3[:, x, y] = tau_v3[f4, x, y]
            for x, y in s5_pos:
                base_tbl3[:, x, y] = tau_v3[f5, x, y]
            for x, y in s6_pos:
                base_tbl3[:, x, y] = tau_v3[f6, x, y]

            pres_masks = []
            for (arity, ok), (p1, p2) in zip(r_ok_tables, r_pair_lists):
                if arity == 1:
                    res0 = base_tbl3[:, p1[:, 0], p2[:, 0]]
                    pres = np.all(ok[res0], axis=1)
                else:
                    res0 = base_tbl3[:, p1[:, 0], p2[:, 0]]
                    res1 = base_tbl3[:, p1[:, 1], p2[:, 1]]
                    pres = np.all(ok[res0, res1], axis=1)
                pres_masks.append(pres)

            pres_stack = np.stack(pres_masks, axis=0)  # (num_k3, 4096)
            pres_sum = np.sum(pres_stack, axis=0)
            for idx_r in range(len(k3_active)):
                a3_preserved_counts[idx_r] += int(np.sum(pres_stack[idx_r]))
                a3_exclusive_counts[idx_r] += int(
                    np.sum(pres_stack[idx_r] & (pres_sum == 1))
                )

            shef_mask = pres_sum == 0
            cnt = int(np.sum(shef_mask))
            total_a3_sheffer += cnt
            by_a1_core[a1_idx] += cnt

            if cnt > 0:
                for c in f0_list:
                    by_f0[c] += int(np.sum(shef_mask & (g0 == c)))
                if verify_legacy and f4 < 5 and f5 < 5 and f6 < 6:
                    leg_shef = shef_mask & leg_mask_03
                    for c in range(4):
                        legacy_box_counts[c] += int(np.sum(leg_shef & (g0 == c)))
                if len(sample_7tuples) < verify_samples:
                    i0 = int(np.where(shef_mask)[0][0])
                    sample_7tuples.append(
                        (int(g0[i0]), int(g1[i0]), int(g2[i0]), int(g3[i0]), f4, f5, f6)
                    )
    t_s3_end = time.perf_counter()

    # ------------------------------------------------------------------
    # STAGE 4 (A_4, 4-Cube): Exact decoupling verification for K_4 (M_24, M_25)
    # ------------------------------------------------------------------
    t_s4 = time.perf_counter()
    # Verify computationally that for every active relation M in K_4,
    # slots 0..6 preserve M for ALL 16 Boolean truth functions, so A_4 depends
    # strictly on slot f7 (profile (1, 1, 1, 1)).
    allowed_f7_violating_all_k4 = set(range(16))
    for M in k4_active:
        m_set = {row[0] for row in M}
        for s in range(7):
            pairs_s = [
                (x[0], y[0])
                for x in M
                for y in M
                if int(prof4[x[0], y[0]]) == s
            ]
            for f_idx in range(16):
                if not all(int(tau_v4[f_idx, x, y]) in m_set for x, y in pairs_s):
                    raise RuntimeError(
                        f"Unexpected A_4 coupling on slot {s} for function {f_idx}"
                    )
        pairs_s7 = [
            (x[0], y[0]) for x in M for y in M if int(prof4[x[0], y[0]]) == 7
        ]
        violating_m = {
            f7
            for f7 in range(16)
            if not all(int(tau_v4[f7, x, y]) in m_set for x, y in pairs_s7)
        }
        allowed_f7_violating_all_k4 &= violating_m

    valid_f7_list = sorted(allowed_f7_violating_all_k4)
    total_s5_sheffer_octuples = total_a3_sheffer * len(valid_f7_list)
    by_a1_core_octuples = [c * len(valid_f7_list) for c in by_a1_core]
    t_s4_end = time.perf_counter()

    # Cross-check sample full 8-tuples against original check_pol across ALL 26 relations
    verified_samples = []
    for s7 in sample_7tuples[:verify_samples]:
        f7_pick = valid_f7_list[0]
        s8 = list(s7) + [f7_pick]
        ok_all26 = is_s5_sheffer(s8)
        if not ok_all26:
            raise AssertionError(f"Sample {s8} failed full 26-relation verification!")
        verified_samples.append(
            {
                "indices": s8,
                "names": [CONNECTIVE_NAMES[x] for x in s8],
                "verified_all26": ok_all26,
            }
        )

    t_total = time.perf_counter() - t0
    return {
        "mode": "core15" if use_minimal_core else "all26",
        "relations_checked": len(k1_active) + len(k2_active) + len(k3_active) + len(k4_active),
        "stage1_a1": {
            "total_cores": 16,
            "surviving_cores": len(valid_a1),
            "cores": [list(c) for c in valid_a1],
            "seconds": round(t_s1_end - t_s1, 4),
        },
        "stage2_a2": {
            "total_configs": len(valid_a1) * (16 ** 3),
            "surviving_configs": len(a2_survivors),
            "by_core": [
                sum(1 for t in a2_survivors if t[0] == i) for i in range(len(valid_a1))
            ],
            "seconds": round(t_s2_end - t_s2, 4),
        },
        "stage3_a3": {
            "total_7tuples_space": 16 ** 7,
            "evaluated_7tuples": len(a2_survivors) * (8 ** 4),
            "surviving_7tuples": total_a3_sheffer,
            "by_core_7tuples": by_a1_core,
            "by_f0_7tuples": {
                f"{i}:{CONNECTIVE_NAMES[i]}": by_f0[i] for i in range(16)
            },
            "a3_preserved_counts": {
                f"R_{20 + i}": a3_preserved_counts[i] for i in range(len(k3_active))
            },
            "a3_exclusive_7tuple_counts": {
                f"R_{20 + i}": a3_exclusive_counts[i] for i in range(len(k3_active))
            },
            "legacy_box_counts": legacy_box_counts if verify_legacy else None,
            "seconds": round(t_s3_end - t_s3, 4),
        },
        "stage4_a4": {
            "valid_f7_indices": valid_f7_list,
            "valid_f7_names": [CONNECTIVE_NAMES[i] for i in valid_f7_list],
            "total_octuples_space": 16 ** 8,
            "total_s5_sheffer_octuples": total_s5_sheffer_octuples,
            "sheffer_percentage": round(
                100.0 * total_s5_sheffer_octuples / (16 ** 8), 6
            ),
            "by_core_octuples": by_a1_core_octuples,
            "seconds": round(t_s4_end - t_s4, 6),
        },
        "verified_samples": verified_samples,
        "total_seconds": round(t_total, 4),
    }


def _print_report(res: Dict[str, Any]) -> None:
    print("=" * 72)
    print(
        f"S5 BINARY SHEFFER SOLVER — 4-STAGE STRATIFIED ({res['mode'].upper()}, "
        f"{res['relations_checked']} RELATIONS)"
    )
    print("=" * 72)
    s1, s2, s3, s4 = (
        res["stage1_a1"],
        res["stage2_a2"],
        res["stage3_a3"],
        res["stage4_a4"],
    )
    print(
        f"Stage 1 (A_1 Line):      {s1['surviving_cores']:>10,} / {s1['total_cores']:>13,} "
        f"cores     ({s1['seconds']:.4f} s)"
    )
    print(
        f"Stage 2 (A_2 Square):    {s2['surviving_configs']:>10,} / {s2['total_configs']:>13,} "
        f"configs   ({s2['seconds']:.4f} s)"
    )
    print(
        f"Stage 3 (A_3 Cube):      {s3['surviving_7tuples']:>10,} / {s3['total_7tuples_space']:>13,} "
        f"7-tuples  ({s3['seconds']:.2f} s)"
    )
    print(
        f"Stage 4 (A_4 Hypercube): {s4['total_s5_sheffer_octuples']:>10,} / {s4['total_octuples_space']:>13,} "
        f"octuples  ({s4['seconds']:.5f} s)"
    )
    print("-" * 72)
    print(
        f"EXACT GLOBAL S5 BINARY SHEFFER COUNT: {s4['total_s5_sheffer_octuples']:,} "
        f"/ 4,294,967,296 ({s4['sheffer_percentage']:.6f}%)"
    )
    print(
        f"  NOR-core (1,0,0,0):  {s4['by_core_octuples'][0]:,} octuples "
        f"({s3['by_core_7tuples'][0]:,} 7-tuples)"
    )
    print(
        f"  NAND-core (1,1,1,0): {s4['by_core_octuples'][1]:,} octuples "
        f"({s3['by_core_7tuples'][1]:,} 7-tuples)"
    )
    print(f"  Valid odd-weight f7 ({len(s4['valid_f7_names'])}/16): {s4['valid_f7_names']}")
    if s3["legacy_box_counts"] is not None:
        print(
            f"  Legacy partial-box cross-check (coords 0..3): {s3['legacy_box_counts']} "
            f"(expected: [0, 11482, 0, 11658])"
        )
    print(
        f"  Verified {len(res['verified_samples'])} sample octuples against original check_pol (all 26 clones): PASS"
    )
    print(f"Total runtime: {res['total_seconds']:.2f} s")
    print("=" * 72)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="4-stage profile-weight stratified S5 binary Sheffer function solver."
    )
    parser.add_argument(
        "--core15",
        action="store_true",
        help="Use only the 15-relation irredundant binary Sheffer core.",
    )
    parser.add_argument(
        "--compare-core15",
        action="store_true",
        help="Run both all-26 and core-15 modes and assert identical exact counts.",
    )
    parser.add_argument(
        "--save-json",
        type=str,
        default=None,
        help="Optional output path to save structured JSON summary.",
    )
    args = parser.parse_args()

    res_main = solve_s5_sheffer_stratified(use_minimal_core=args.core15)
    _print_report(res_main)

    if args.compare_core15:
        res_alt = solve_s5_sheffer_stratified(use_minimal_core=not args.core15)
        _print_report(res_alt)
        assert (
            res_main["stage3_a3"]["surviving_7tuples"]
            == res_alt["stage3_a3"]["surviving_7tuples"]
        )
        assert (
            res_main["stage4_a4"]["total_s5_sheffer_octuples"]
            == res_alt["stage4_a4"]["total_s5_sheffer_octuples"]
        )
        print("COMPARISON PASS: All-26 and Core-15 yield 100% identical exact counts!")

    if args.save_json:
        with open(args.save_json, "w", encoding="utf-8") as f:
            json.dump(res_main, f, indent=2)
        print(f"Saved summary JSON to {args.save_json}")
