"""
Generate publication-quality vector PDF figures for Paper 2:
  1. fig_p3_vs_s5_collapse.pdf   : (a) Criterion collapse P_2 vs P_3 vs S5; (b) P_3 exclusive binary counts
  2. fig_p3_bipartite_comparison.pdf : Side-by-side 3x3 bipartite graphs + 18-clone Rosenberg profiles
"""

import os
import sys
import itertools
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT_DIR)
from matrices.matrices_luk3 import K_luk3

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "figures")
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams.update({
    "font.family": "serif",
    "font.size": 9.5,
    "axes.titlesize": 10.2,
    "axes.labelsize": 9.2,
    "xtick.labelsize": 8.4,
    "ytick.labelsize": 8.4,
    "legend.fontsize": 8.2,
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
})

# 18th Rosenberg/Jablonskii clone: Slupecki B_3
M18 = [[x, y, z] for x in range(3) for y in range(3) for z in range(3) if len({x, y, z}) <= 2]
K_ALL18 = list(K_luk3) + [M18]


def check_pol_p3(tbl3, mat):
    mat_set = {tuple(r) for r in mat}
    m = len(mat[0])
    for v1 in mat:
        for v2 in mat:
            res = tuple(tbl3[v1[k]][v2[k]] for k in range(m))
            if res not in mat_set:
                return False
    return True


def make_fig_collapse_and_exclusives():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.4, 4.0), gridspec_kw={"width_ratios": [1.0, 1.15]})

    # --- Panel (a): Three-system criterion collapse ---
    systems = ["Classical $P_2$\n(Post 1941)", "3-Valued $P_3$\n(Rosenberg / Rousseau)", "Modal S5\n(Ratsa / Paper 1)"]
    x = np.arange(len(systems))
    w = 0.25
    all_clones = [5, 18, 26]
    all_arity_shef = [3, 10, 19]
    bin_shef = [3, 10, 15]

    ax1.bar(x - w, all_clones, width=w, color="#4C78A8", edgecolor="#1E3A5F", lw=0.7, label="All maximal clones (sets)")
    ax1.bar(x, all_arity_shef, width=w, color="#F58518", edgecolor="#9E4B00", lw=0.7, label="Single Sheffer ($I_\\infty$, all arities)")
    ax1.bar(x + w, bin_shef, width=w, color="#54A24B", edgecolor="#225B1C", lw=0.7, label="Binary Sheffer core ($I_2$, $k=2$)")

    for i in range(len(systems)):
        ax1.text(x[i] - w, all_clones[i] + 0.55, str(all_clones[i]), ha="center", va="bottom", fontsize=8.5, fontweight="bold", color="#1E3A5F")
        ax1.text(x[i], all_arity_shef[i] + 0.55, str(all_arity_shef[i]), ha="center", va="bottom", fontsize=8.5, fontweight="bold", color="#9E4B00")
        ax1.text(x[i] + w, bin_shef[i] + 0.55, str(bin_shef[i]), ha="center", va="bottom", fontsize=8.5, fontweight="bold", color="#225B1C")

    ax1.annotate(
        "Genuine binary gap\n($19 \\to 15$; world coalescing)",
        xy=(2.25, 15.6), xytext=(0.45, 22.4),
        arrowprops=dict(arrowstyle="->", color="#225B1C", lw=1.1),
        fontsize=7.6, fontweight="bold", color="#225B1C",
        bbox=dict(boxstyle="round,pad=0.28", facecolor="#F0FAF0", edgecolor="#54A24B", lw=0.8),
    )

    ax1.set_xticks(x)
    ax1.set_xticklabels(systems, fontsize=8.5)
    ax1.set_ylim(0, 30.5)
    ax1.set_ylabel("Number of Necessary Relations")
    ax1.set_title("(a) Completeness vs. Sheffer Criterion Collapse", fontweight="bold", pad=8)
    ax1.grid(axis="y", linestyle="--", alpha=0.35)
    ax1.legend(loc="upper left", frameon=True, framealpha=0.92, fontsize=7.6)

    # --- Panel (b): Exact exclusive binary counts for Rousseau's 10 clones in P_3 ---
    labels = [
        r"$M_1,M_2,M_3$" + "\nSingletons (each)",
        r"$M_4,M_5,M_6$" + "\nDoubletons (each)",
        r"$M_7,M_8,M_9$" + "\nEquivalences $S(3,2)$",
        r"$M_{16}$" + "\n" + r"3-Cycle $(0\,1\,2)$",
    ]
    counts = [1339, 438, 32, 12]
    colors = ["#4C78A8", "#72B7B2", "#F58518", "#E45756"]
    y = np.arange(len(labels))[::-1]

    ax2.barh(y, counts, height=0.55, color=colors, edgecolor="#222222", lw=0.75)
    ax2.set_xscale("log")
    ax2.set_xlim(5, 12000)
    ax2.set_yticks(y)
    ax2.set_yticklabels(labels, fontsize=8.3)
    ax2.set_xlabel("Exclusive Binary Polymorphisms on $E_3$ (out of $3^9 = 19{,}683$, log scale)")
    ax2.set_title(r"(b) Exclusive Binary Witnesses in $P_3$ (All 10 Rousseau Clones)", fontweight="bold", pad=8)
    ax2.grid(axis="x", linestyle="--", alpha=0.35, which="major")

    for yi, c in zip(y, counts):
        pct = 100.0 * c / 19683.0
        ax2.text(c * 1.15, yi, f"{c:,}  ({pct:.3f}%)", va="center", ha="left",
                 fontsize=8.2, fontweight="bold" if c <= 32 else "normal",
                 color="#9E1B1B" if c == 12 else "#222222")

    ax2.text(0.97, 0.08, r"Other 8 clones ($\mathcal{C}_2, \mathcal{M}, \mathcal{L}, \mathcal{B}_3$): $0$ exclusive",
             transform=ax2.transAxes, ha="right", va="bottom", fontsize=7.6, style="italic", color="#555555",
             bbox=dict(boxstyle="round,pad=0.25", facecolor="#F7F7F9", edgecolor="#CCCCCC", lw=0.7))

    fig.tight_layout(w_pad=1.8)
    out = os.path.join(OUT_DIR, "fig_p3_vs_s5_collapse.pdf")
    fig.savefig(out, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved {out}")


def make_fig_p3_bipartite():
    """
    Side-by-side 3x3 colored bipartite graphs on E_3 = {0, 1, 2} + 18-clone Rosenberg
    polymorphic profile strip (red = preserved, green = violated):
      (a) Lukasiewicz implication p -> q  (preserves M3, M5, M6)
      (b) Webb's commutative Sheffer W(x,y) = (max(x,y)+1) mod 3  (preserves 0/18)
      (c) Exclusive M16 (3-cycle) witness [1,0,0,1,2,1,2,2,0]     (preserves ONLY M16)
    """
    C3 = {
        0: (0.98, 0.30, 0.30),   # Neon red   (0)
        1: (1.00, 0.80, 0.05),   # Amber      (1)
        2: (0.05, 0.90, 0.98),   # Neon cyan  (2)
    }
    ORDER = [2, 1, 0]  # top to bottom

    cases = [
        (
            r"(a) Łukasiewicz Implication $p \to q$",
            r"$\min(2,\, 2 - p + q)$",
            [[2, 2, 2], [1, 2, 2], [0, 1, 2]],
            r"Preserves $M_3, M_5, M_6$ (3/18)",
        ),
        (
            r"(b) Webb's Sheffer Function $W(p,q)$",
            r"$(\max(p, q) + 1)\;\mathrm{mod}\; 3$ (commutative)",
            [[1, 2, 0], [2, 2, 0], [0, 0, 0]],
            r"Full $P_3$ Sheffer: 0/18 preserved!",
        ),
        (
            r"(c) Exclusive 3-Cycle ($M_{16}$) Witness",
            r"Table $[1,0,0;\, 1,2,1;\, 2,2,0]$",
            [[1, 0, 0], [1, 2, 1], [2, 2, 0]],
            r"Preserves ONLY $M_{16}$ (1/18)",
        ),
    ]

    fig, axes = plt.subplots(1, 3, figsize=(11.8, 4.35))
    for ax, (title, sub, tbl, badge) in zip(axes, cases):
        ax.set_facecolor("#151A26")
        ax.set_xlim(-0.35, 1.35)
        ax.set_ylim(-0.95, 1.45)
        ax.set_xticks([])
        ax.set_yticks([])
        for sp in ax.spines.values():
            sp.set_edgecolor("#2A3245")
            sp.set_linewidth(0.9)

        ys = {2: 1.12, 1: 0.56, 0: 0.00}
        xl, xr = 0.14, 0.86

        # Edges
        for p in ORDER:
            for q in ORDER:
                out = tbl[p][q]
                ax.plot([xl, xr], [ys[p], ys[q]], color=C3[out], lw=2.3, alpha=0.90, zorder=1)

        # Nodes
        for v in ORDER:
            for xc, ha, dx in [(xl, "right", -0.10), (xr, "left", 0.10)]:
                ax.scatter([xc], [ys[v]], s=110, color=C3[v], edgecolors="#FFFFFF", linewidths=1.0, zorder=3)
                ax.text(xc + dx, ys[v], f"{v}", color="#F3F4F6", fontsize=10.0, fontweight="bold", va="center", ha=ha)

        ax.text(0.5, 1.32, r"$E_3 = \{0, 1, 2\}$  (red=$0$, amber=$1$, cyan=$2$)",
                color="#B8C2D4", fontsize=7.3, ha="center", va="center")

        # 18-clone Rosenberg profile strip
        prof18 = [check_pol_p3(tbl, mat) for mat in K_ALL18]
        ax.text(0.5, -0.24, r"Rosenberg Profile $M_1$–$M_{18}$ (red = preserved)",
                color="#D8DEE9", fontsize=7.2, ha="center", va="center")

        xs_bar = np.linspace(-0.22, 1.22, 18)
        bw = (xs_bar[1] - xs_bar[0]) * 0.80
        for idx, is_p in enumerate(prof18):
            fc = "#EF4444" if is_p else "#34D399"
            rect = patches.Rectangle((xs_bar[idx] - bw / 2, -0.54), bw, 0.20, facecolor=fc, edgecolor="#0F131C", lw=0.45)
            ax.add_patch(rect)
            if is_p or idx in (0, 3, 6, 9, 12, 15, 17):
                ax.text(xs_bar[idx], -0.63, f"{idx+1}", color="#FFD700" if is_p else "#9CA3AF",
                        fontsize=6.2, ha="center", va="top", fontweight="bold" if is_p else "normal")

        badge_col = "#34D399" if sum(prof18) == 0 else "#FF8A65"
        ax.text(0.5, -0.84, badge, color=badge_col, fontsize=8.0, ha="center", va="center", fontweight="bold")
        ax.set_title(f"{title}\n{sub}", fontsize=9.0, fontweight="bold", pad=7)

    fig.tight_layout(w_pad=1.1)
    out = os.path.join(OUT_DIR, "fig_p3_bipartite_comparison.pdf")
    fig.savefig(out, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved {out}")


if __name__ == "__main__":
    make_fig_collapse_and_exclusives()
    make_fig_p3_bipartite()
    print("All Paper 2 figures generated successfully!")
