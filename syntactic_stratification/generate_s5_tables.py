"""
Generate s5_tables.h directly from the verified Python S5 algebra modules
(matrices/, modal_functions.py, modal_profiles_v_2.py, pol_check.py) for
zero-typo C Stage 2 (A_2) and Stage 3 (A_3) polymorphism checks.
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)

import matrices.matrices_cube as m3
import matrices.matrices_sqr as m2
import modal_functions as mf
import modal_profiles_v_2 as mp
import pol_check as pc

OUT_H = os.path.join(HERE, "s5_tables.h")


def main() -> None:
    # 1. Exact Stage 2 lookup table (2 x 4096 = 8192 bytes, 1902 ones)
    a2_ok = []
    for f0, f1, f2, f3 in [(1, 0, 0, 0), (1, 2, 4, 0)]:
        for f4 in range(16):
            for f5 in range(16):
                for f6 in range(16):
                    fn2 = mf.rmodfun_2(f0, f1, f2, f3, f4, f5, f6)
                    ok = 1
                    for M in m2.K_2:
                        if pc.check_pol(fn2, M):
                            ok = 0
                            break
                    a2_ok.append(ok)
    assert sum(a2_ok) == 1902, f"Expected 1902 A2-Sheffer patterns, got {sum(a2_ok)}"

    # 2. Exact Stage 3 tables: TAU3[16][8][8], SLOT3[8][8], and R20..R23 rows & bitmaps
    tau3 = []
    for f in range(16):
        for x in range(8):
            for y in range(8):
                nx, ny = (~x) & 7, (~y) & 7
                out = 0
                if f & 1:
                    out |= nx & ny
                if f & 2:
                    out |= nx & y
                if f & 4:
                    out |= x & ny
                if f & 8:
                    out |= x & y
                tau3.append(out)

    slot3 = [
        mf.PROFILE_MAP_4[tuple(mp.modpro_3(x, y))]
        for x in range(8)
        for y in range(8)
    ]

    with open(OUT_H, "w", encoding="utf-8") as fp:
        fp.write("#pragma once\n#include <stdint.h>\n\n")
        fp.write("static const uint8_t A2_OK[8192] = {\n")
        for i in range(0, 8192, 64):
            fp.write("  " + ",".join(str(x) for x in a2_ok[i : i + 64]) + ",\n")
        fp.write("};\n\n")

        fp.write("static const uint8_t TAU3[16][8][8] = {\n")
        idx = 0
        for _ in range(16):
            fp.write("  {\n")
            for _ in range(8):
                fp.write(
                    "    {"
                    + ",".join(str(tau3[idx + y]) for y in range(8))
                    + "},\n"
                )
                idx += 8
            fp.write("  },\n")
        fp.write("};\n\n")

        fp.write("static const uint8_t SLOT3[8][8] = {\n")
        for x in range(8):
            fp.write(
                "  {"
                + ",".join(str(slot3[8 * x + y]) for y in range(8))
                + "},\n"
            )
        fp.write("};\n\n")

        for r_i, M in enumerate(m3.K_3):
            arity = len(M[0])
            nrows = len(M)
            mem = [0] * (8**arity)
            for row in M:
                code = 0
                for v in row:
                    code = (code << 3) | v
                mem[code] = 1
            fp.write(f"#define R{20 + r_i}_ARITY {arity}\n")
            fp.write(f"#define R{20 + r_i}_NROWS {nrows}\n")
            fp.write(
                f"static const uint8_t R{20 + r_i}_ROWS[{nrows}][{arity}] = {{\n"
            )
            for row in M:
                fp.write("  {" + ",".join(str(v) for v in row) + "},\n")
            fp.write("};\n")
            fp.write(f"static const uint8_t R{20 + r_i}_MEM[{len(mem)}] = {{\n")
            for i in range(0, len(mem), 64):
                fp.write("  " + ",".join(str(x) for x in mem[i : i + 64]) + ",\n")
            fp.write("};\n\n")

    print(f"Generated {OUT_H} successfully (1902 A2-Sheffer patterns verified).")


if __name__ == "__main__":
    main()
