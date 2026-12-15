"""
Generate publication-quality vector PDF figures for the arXiv manuscript
from verified solver outputs (s5_sheffer_summary.json) and live algebraic tables.
"""

import json
import os
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT_DIR)

from matrices.matrices_cube import K_3
from matrices.matrices_hypercube import K_4
from matrices.matrices_ln import K_1
from matrices.matrices_sqr import K_2
from modal_functions import rmodfun_1, rmodfun_2, rmodfun_3, rmodfun_4
from pol_check import check_pol

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "figures")
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams.update({
    "font.family": "serif",
    "font.size": 9.5,
    "axes.titlesize": 10.5,
    "axes.labelsize": 9.5,
    "xtick.labelsize": 8.5,
    "ytick.labelsize": 8.5,
    "legend.fontsize": 8.2,
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
})


def make_fig_stratification_and_f0():
    with open(os.path.join(ROOT_DIR, "s5_sheffer_summary.json"), "r", encoding="utf-8") as f:
        data = json.load(f)

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.2, 4.1), gridspec_kw={"width_ratios": [1.05, 1.15]})

    # --- Panel (a): Stratified search space reduction (log scale) ---
    stages = ["Full Space\n($16^8 = 2^{32}$)", "Stage 1\n($A_1$, Line)",
              "Stage 2\n($A_2$, Square)", "Stage 3\n($A_3$, Cube)",
              "Stage 4\n($A_4$, 4-Cube)"]
    x = np.arange(len(stages))
    evaluated = [4_294_967_296, 16, 8_192, 7_790_592, 84_201_536]
    surviving = [4_294_967_296, 2, 1_902, 5_262_596, 42_100_768]

    w = 0.36
    ax1.bar(x - w/2, evaluated, width=w, color="#4C78A8", edgecolor="#2B4C7E", linewidth=0.7, label="Evaluated candidates")
    ax1.bar(x + w/2, surviving, width=w, color="#F58518", edgecolor="#A85506", linewidth=0.7, label="Surviving / Sheffer")

    ax1.set_yscale("log")
    ax1.set_ylim(1, 5e10)
    ax1.set_xticks(x)
    ax1.set_xticklabels(stages, fontsize=8.0)
    ax1.set_ylabel("Count (log scale)")
    ax1.set_title("(a) 4-Stage Profile-Weight Stratification Cascade", fontweight="bold", pad=8)
    ax1.grid(axis="y", linestyle="--", alpha=0.35, which="major")
    ax1.legend(loc="upper center", frameon=True, framealpha=0.92)

    # Compact annotations on key bars with clean spacing
    ann_eval = ["$4.29\\times 10^9$", "16", "8,192", "7.79M", "84.2M"]
    ann_surv = ["", "2", "1,902", "5.26M", "42.1M"]
    for i in range(len(x)):
        ax1.text(x[i] - w/2 - 0.03, evaluated[i] * 1.35, ann_eval[i], ha="center", va="bottom", fontsize=6.7, color="#1F3B5C")
        if ann_surv[i]:
            mult = 1.35 if i < 3 else 1.25
            ax1.text(x[i] + w/2 + 0.05, surviving[i] * mult, ann_surv[i], ha="center", va="bottom", fontsize=6.7, fontweight="bold", color="#9C4700")

    # --- Panel (b): Exact A_3 Sheffer 7-tuples by odd f_0 slot ---
    f0_map = data["stage3_a3"]["by_f0_7tuples"]
    odd_keys = [
        ("1:peir", r"$\downarrow$ (1)"),
        ("15:verum", r"$\top$ (15)"),
        ("3:neg1", r"$\neg p$ (3)"),
        ("5:neg2", r"$\neg q$ (5)"),
        ("11:imp", r"$\to$ (11)"),
        ("13:cimp", r"$\leftarrow$ (13)"),
        ("7:shef", r"$\uparrow$ (7)"),
        ("9:eq", r"$\leftrightarrow$ (9)"),
    ]
    labels = [lbl for _, lbl in odd_keys]
    counts = [f0_map[k] for k, _ in odd_keys]
    colors = ["#4C78A8"] * 6 + ["#E45756", "#E45756"]

    x2 = np.arange(len(labels))
    bars = ax2.bar(x2, [c / 1e3 for c in counts], width=0.62, color=colors, edgecolor="#222222", linewidth=0.7)
    ax2.set_xticks(x2)
    ax2.set_xticklabels(labels, fontsize=8.3)
    ax2.set_ylabel(r"$R_0$–$R_{23}$-Sheffer 7-tuples ($\times 10^3$)")
    ax2.set_ylim(0, 1130)
    ax2.set_title(r"(b) Exact Yield by Odd $f_0$ Slot (Even Slots $= 0$)", fontweight="bold", pad=8)
    ax2.grid(axis="y", linestyle="--", alpha=0.35)

    for i, c in enumerate(counts):
        ax2.text(x2[i], c / 1e3 + 18, f"{c:,}", ha="center", va="bottom", fontsize=6.9,
                 fontweight="bold" if i >= 6 else "normal",
                 color="#9E1B1B" if i >= 6 else "#222222")

    # Bracket / callout for R_20 shattering surge (placed cleanly in open space)
    ax2.annotate(
        r"+71% surge: unconditionally" + "\n" + r"shatters $R_{20}$ on $(\sigma,\nu)$",
        xy=(5.65, 920), xytext=(0.45, 880),
        arrowprops=dict(arrowstyle="->", color="#9E1B1B", lw=1.15),
        fontsize=7.8, fontweight="bold", color="#9E1B1B",
        bbox=dict(boxstyle="round,pad=0.32", facecolor="#FFF2F2", edgecolor="#E45756", lw=0.8),
    )

    fig.tight_layout(w_pad=2.0)
    out_path = os.path.join(OUT_DIR, "fig_stratification_and_f0.pdf")
    fig.savefig(out_path, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved {out_path}")


def make_fig_exclusive_rarity():
    with open(os.path.join(ROOT_DIR, "s5_sheffer_summary.json"), "r", encoding="utf-8") as f:
        data = json.load(f)

    a3_excl = data["stage3_a3"]["a3_exclusive_7tuple_counts"]
    # Full octuple exclusive counts (x8 odd-weight f7 for R20..R23; x2 {xor,eq} for R25)
    items = [
        (r"$R_{20}$ (A$_3$, arity 1)", a3_excl["R_20"] * 8, "#4C78A8"),
        (r"$R_{25}$ (A$_4$, arity 1)", 5_262_596 * 2, "#72B7B2"),
        (r"$R_{23}$ (A$_3$, arity 2)", a3_excl["R_23"] * 8, "#54A24B"),
        (r"$R_{21}$ (A$_3$, arity 2)", a3_excl["R_21"] * 8, "#E45756"),
        (r"$R_{22}$ (A$_3$, arity 2)", a3_excl["R_22"] * 8, "#B279A2"),
    ]
    labels = [it[0] for it in items][::-1]
    vals = [it[1] for it in items][::-1]
    cols = [it[2] for it in items][::-1]
    total_space = 16 ** 8

    fig, ax = plt.subplots(figsize=(7.6, 3.2))
    y = np.arange(len(labels))
    ax.barh(y, vals, height=0.58, color=cols, edgecolor="#222222", linewidth=0.7)
    ax.set_xscale("log")
    ax.set_xlim(1e3, 1.2e9)
    ax.set_yticks(y)
    ax.set_yticklabels(labels, fontsize=9)
    ax.set_xlabel("Exclusive Binary Polymorphisms Across All 26 Clones (Full Octuples, Log Scale)")
    ax.set_title(r"Scarcity of Exclusive Binary Polymorphisms on $A_3$ and $A_4$ (Out of $2^{32}$)", fontweight="bold", pad=8)
    ax.grid(axis="x", linestyle="--", alpha=0.35, which="major")

    for i, v in enumerate(vals):
        pct = 100.0 * v / total_space
        tag = f"  {v:,}  ({pct:.5f}%)"
        if "R_{21}" in labels[i]:
            tag += "  [Ratsa 1983 error]"
        ax.text(v * 1.15, y[i], tag, va="center", ha="left", fontsize=8.0,
                fontweight="bold" if ("R_{21}" in labels[i] or "R_{22}" in labels[i]) else "normal",
                color="#9E1B1B" if "R_{21}" in labels[i] else "#222222")

    fig.tight_layout()
    out_path = os.path.join(OUT_DIR, "fig_exclusive_rarity.pdf")
    fig.savefig(out_path, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved {out_path}")


def make_fig_bipartite_comparison():
    """
    Side-by-side publication rendering of Falcao's colored bipartite graph representations
    on A_1, A_2, A_3 plus the 26-relation polymorphic profile strip for three landmark functions:
      1. Classical Sheffer stroke:  <shef,...,shef; shef>             -> preserves ONLY R_10
      2. Symmetric S5 Sheffer psi:  <peir,neg1,neg2,peir,peir,peir,shef; peir> -> preserves 0/26!
      3. Exclusive R_21 witness:    <verum,conj,eq,shef,conj,peir,imp; peir>   -> preserves ONLY R_21
    """
    # Exact Falcao RGB palettes (normalized 0..1)
    C_A1 = {0: (0.05, 0.05, 0.05), 1: (1.0, 1.0, 1.0)}
    C_A2 = {0: (0.05, 0.05, 0.05), 1: (0.0, 0.88, 0.15), 2: (1.0, 0.90, 0.0), 3: (1.0, 1.0, 1.0)}
    C_A3 = {
        0: (0.05, 0.05, 0.05),       # black  000 (0)
        1: (0.10, 0.35, 1.0),        # blue   001 (eps)
        2: (0.58, 0.12, 1.0),        # purple 010 (mu)
        3: (1.0, 0.90, 0.0),         # yellow 011 (sigma)
        4: (0.0, 0.88, 0.15),        # green  100 (rho)
        5: (0.95, 0.12, 0.12),       # red    101 (nu)
        6: (1.0, 0.45, 0.0),         # orange 110 (omega)
        7: (1.0, 1.0, 1.0),          # white  111 (1)
    }

    # Vertical ordering (top to bottom) matching Falcao's mirrored complementary layout
    ORDER_A1 = [1, 0]
    SYM_A1 = {0: "0", 1: "1"}
    ORDER_A2 = [3, 2, 1, 0]
    SYM_A2 = {0: "0", 1: r"$\sigma$", 2: r"$\rho$", 3: "1"}
    ORDER_A3 = [7, 5, 6, 3, 4, 2, 1, 0]  # complementary pairs mirrored: (7,0),(5,2),(6,1),(3,4)
    SYM_A3 = {0: "0", 1: r"$\varepsilon$", 2: r"$\mu$", 3: r"$\sigma$", 4: r"$\rho$", 5: r"$\nu$", 6: r"$\omega$", 7: "1"}

    cases = [
        (
            r"(a) Classical Sheffer $\uparrow$",
            r"$\langle \uparrow,\uparrow,\uparrow,\uparrow,\uparrow,\uparrow,\uparrow;\,\uparrow \rangle$",
            [7, 7, 7, 7, 7, 7, 7, 7],
            "Preserves ONLY $R_{10}$ (1/26)",
        ),
        (
            r"(b) Symmetric S5 Sheffer $\psi_{\downarrow}$",
            r"$\langle \downarrow,\neg p,\neg q,\downarrow,\downarrow,\downarrow,\uparrow;\,\downarrow \rangle$",
            [1, 3, 5, 1, 1, 1, 7, 1],
            "Full S5 Sheffer: 0/26 preserved!",
        ),
        (
            r"(c) Exclusive $R_{21}$ Witness (Falcão 2022)",
            r"$\langle \top,\wedge,\leftrightarrow,\uparrow,\wedge,\downarrow,\to;\,\downarrow \rangle$",
            [15, 8, 9, 7, 8, 1, 11, 1],
            "Preserves ONLY $R_{21}$ (1/26)",
        ),
    ]

    fig, axes = plt.subplots(1, 3, figsize=(12.0, 6.2))

    for ax, (title, moody_lbl, f8, badge) in zip(axes, cases):
        ax.set_facecolor("#565B63")
        ax.set_xlim(-0.35, 1.35)
        ax.set_ylim(-0.95, 3.85)
        ax.set_xticks([])
        ax.set_yticks([])
        for sp in ax.spines.values():
            sp.set_edgecolor("#222222")
            sp.set_linewidth(0.9)

        f1 = rmodfun_1(*f8[:7])
        f2 = rmodfun_2(*f8[:7])
        f3 = rmodfun_3(*f8[:7])
        f4 = rmodfun_4(*f8)

        # Compute exact 26-bit polymorphic profile
        prof26 = (
            [check_pol(f1, k) for k in K_1]
            + [check_pol(f2, k) for k in K_2]
            + [check_pol(f3, k) for k in K_3]
            + [check_pol(f4, k) for k in K_4]
        )

        # Helper to draw a bipartite graph in vertical band [y_bot, y_top]
        def draw_bip(order, colors, syms, fn, y_bot, y_top, x_left, x_right, lw, ms, label):
            ys = np.linspace(y_top, y_bot, len(order))
            pos = {val: ys[i] for i, val in enumerate(order)}
            # Draw edges
            for p in order:
                for q in order:
                    out = fn(p, q)
                    ax.plot([x_left, x_right], [pos[p], pos[q]], color=colors[out], lw=lw, alpha=0.88, zorder=1)
            # Draw nodes + labels
            for val in order:
                for x_c, ha, dx in [(x_left, "right", -0.08), (x_right, "left", 0.08)]:
                    ax.scatter([x_c], [pos[val]], s=ms, color=colors[val], edgecolors="#111111", linewidths=0.7, zorder=3)
                    ax.text(x_c + dx, pos[val], syms[val], color="white", fontsize=7.6, va="center", ha=ha, fontweight="bold")
            ax.text(0.5 * (x_left + x_right), y_top + 0.14, label, color="#E8ECF1", fontsize=8.0, ha="center", va="bottom", fontweight="bold")

        draw_bip(ORDER_A1, C_A1, SYM_A1, f1, 3.15, 3.55, 0.25, 0.75, lw=1.7, ms=48, label=r"$A_1$ (Line)")
        draw_bip(ORDER_A2, C_A2, SYM_A2, f2, 2.00, 2.80, 0.18, 0.82, lw=1.35, ms=42, label=r"$A_2$ (Square)")
        draw_bip(ORDER_A3, C_A3, SYM_A3, f3, 0.05, 1.65, 0.10, 0.90, lw=0.95, ms=34, label=r"$A_3$ (Cube)")

        # Draw 26-relation polymorphic profile strip at the bottom
        ax.text(0.5, -0.22, "Polymorphic Profile across $R_0$–$R_{25}$ (red = preserved)",
                color="#E8ECF1", fontsize=7.0, ha="center", va="center")
        xs_bar = np.linspace(-0.24, 1.24, 26)
        bw = (xs_bar[1] - xs_bar[0]) * 0.82
        for i, preserved in enumerate(prof26):
            fc = "#FF3B30" if preserved else "#2ECC71"
            rect = patches.Rectangle((xs_bar[i] - bw/2, -0.52), bw, 0.20, facecolor=fc, edgecolor="#222222", lw=0.4)
            ax.add_patch(rect)
            if preserved or i in (0, 5, 10, 20, 21, 25):
                ax.text(xs_bar[i], -0.62, f"{i}", color="#FFD700" if preserved else "#D0D4DC",
                        fontsize=5.8, ha="center", va="top", fontweight="bold" if preserved else "normal")

        badge_col = "#2ECC71" if sum(prof26) == 0 else "#FF8A65"
        ax.text(0.5, -0.84, badge, color=badge_col, fontsize=8.0, ha="center", va="center", fontweight="bold")
        ax.set_title(f"{title}\n{moody_lbl}", fontsize=9.2, fontweight="bold", pad=8)

    fig.tight_layout(w_pad=1.2)
    out_path = os.path.join(OUT_DIR, "fig_bipartite_comparison.pdf")
    fig.savefig(out_path, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved {out_path}")


if __name__ == "__main__":
    make_fig_stratification_and_f0()
    make_fig_exclusive_rarity()
    make_fig_bipartite_comparison()
    print("All publication figures generated successfully!")
