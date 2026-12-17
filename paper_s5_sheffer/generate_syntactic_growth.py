"""
Generate publication-quality vector PDF figure (fig_syntactic_growth.pdf)
showing exact cumulative binary S5 Sheffer coverage and the Commutative
Threshold Ladder through connective depth c = 14 across all four modal bases:
  - B_32 = mu^1 U tau^2 (all 16 Batchelor unary S5 + 16 binary Boolean ops)
  - B_7  = {~, &, |, ->, <->, [], <>}
  - B_3  = {~, ->, <>}
  - B_3' = {~, &, <>}

All counts are exact outputs verified by the OpenMP C bitset solver and
independent Python/NumPy cross-checks.
"""

import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import numpy as np

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "figures")
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams.update({
    "font.family": "serif",
    "font.size": 9.5,
    "axes.titlesize": 10.5,
    "axes.labelsize": 9.5,
    "xtick.labelsize": 8.5,
    "ytick.labelsize": 8.5,
    "legend.fontsize": 8.0,
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
})

# Exact verified cumulative counts for c = 1 .. 14
C = np.arange(1, 15)

SHEF = {
    "B32": np.array([0, 4, 28, 86, 728, 3218, 13238, 51576, 178174, 557592, 1587814, 4072252, 9204522, 17977364]),
    "B7":  np.array([0, 0,  0,  8,  12,   40,   212,   614,   1534,   5446,   14408,   38812,  100154,   262264]),
    "B3":  np.array([0, 0,  0,  2,   2,    4,    24,    31,     74,    115,     187,     329,     554,      978]),
    "B3p": np.array([0, 0,  0,  0,   0,    4,     4,    10,     14,     24,      72,     121,     206,      316]),
}

COMM = {
    "B32": np.array([0, 0, 0, 6, 32, 98, 218, 500, 1042, 1880, 3254, 5736, 9610, 14324]),
    "B7":  np.array([0, 0, 0, 0,  4,  8,  12,  30,   74,   98,  204,  348,  650,  1092]),
    "B3":  np.array([0, 0, 0, 0,  0,  0,   0,   1,    2,    3,    7,   11,   16,    20]),
    "B3p": np.array([0, 0, 0, 0,  0,  0,   0,   0,    0,    0,    2,    3,    6,    12]),
}

TOTAL_SHEFFER = 42_100_768

STYLES = {
    "B32": dict(color="#2E6B9E", marker="o", ms=5.0, lw=2.1, label=r"$\mathcal{B}_{32} = \mu^1 \cup \tau^2$ (Batchelor full)"),
    "B7":  dict(color="#E67E22", marker="s", ms=4.8, lw=2.0, label=r"$\mathcal{B}_{7} = \{\neg,\wedge,\vee,\to,\leftrightarrow,$□,◇$\}$"),
    "B3":  dict(color="#2F9E44", marker="^", ms=5.4, lw=1.9, label=r"$\mathcal{B}_{3} = \{\neg,\to,$◇$\}$"),
    "B3p": dict(color="#C93B3B", marker="D", ms=4.6, lw=1.9, label=r"$\mathcal{B}_{3}' = \{\neg,\wedge,$◇$\}$"),
}


def plot_positive(ax, c_arr, y_arr, style):
    mask = y_arr > 0
    ax.plot(c_arr[mask], y_arr[mask], **style)


def make_fig_syntactic_growth():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.9, 4.4))

    # =========================================================================
    # Panel (a): Cumulative Unique Binary S5 Sheffer Functions (c = 1 .. 14)
    # =========================================================================
    for key in ["B32", "B7", "B3", "B3p"]:
        plot_positive(ax1, C, SHEF[key], STYLES[key])

    # Global asymptote
    ax1.axhline(TOTAL_SHEFFER, color="#444444", linestyle="--", linewidth=1.25, alpha=0.85)
    ax1.text(
        1.4, TOTAL_SHEFFER * 1.38,
        r"Global total $|\mathrm{Sheffer}_2(\mathrm{S5})| = 42{,}100{,}768$ ($100\%$)",
        fontsize=7.8, color="#333333", fontweight="bold"
    )

    # Endpoint & threshold annotations (carefully placed, zero overlap)
    ax1.annotate(
        "17,977,364\n(42.70%)",
        xy=(14, 17977364), xytext=(10.35, 1.35e7),
        fontsize=7.7, fontweight="bold", color="#1E4B70", ha="center", va="center",
        arrowprops=dict(arrowstyle="->", color="#2E6B9E", lw=0.95, shrinkA=2, shrinkB=4)
    )
    ax1.annotate(
        "262,264\n(0.623%)",
        xy=(14, 262264), xytext=(12.25, 4.2e5),
        fontsize=7.5, fontweight="bold", color="#A85506", ha="right", va="center",
        arrowprops=dict(arrowstyle="->", color="#E67E22", lw=0.85, shrinkA=2, shrinkB=4)
    )
    ax1.annotate(
        "978",
        xy=(14, 978), xytext=(14.25, 1150),
        fontsize=7.6, fontweight="bold", color="#1E6B2E", ha="left", va="center"
    )
    ax1.annotate(
        "316",
        xy=(14, 316), xytext=(14.25, 290),
        fontsize=7.6, fontweight="bold", color="#8F2222", ha="left", va="center"
    )

    # Read-once breakthrough & minimal thresholds
    ax1.annotate(
        "Read-once\n$(2,2)$: 4",
        xy=(2, 4), xytext=(2.45, 75),
        fontsize=7.3, color="#1E4B70", ha="left",
        arrowprops=dict(arrowstyle="->", color="#2E6B9E", lw=0.85, shrinkA=2, shrinkB=4)
    )
    ax1.annotate(
        "$(4,3)$: 8 / 2",
        xy=(4, 8), xytext=(2.15, 1.05),
        fontsize=7.2, color="#7A3E00", ha="left",
        arrowprops=dict(arrowstyle="->", color="#E67E22", lw=0.8, shrinkA=2, shrinkB=4)
    )
    ax1.annotate(
        "$(6,3)$: 4",
        xy=(6, 4), xytext=(7.2, 1.05),
        fontsize=7.2, color="#8F2222", ha="left",
        arrowprops=dict(arrowstyle="->", color="#C93B3B", lw=0.8, shrinkA=2, shrinkB=4)
    )

    ax1.set_yscale("log")
    ax1.set_xlim(1.2, 15.25)
    ax1.set_ylim(0.7, 2.5e8)
    ax1.set_xticks(np.arange(2, 15))
    ax1.set_xlabel("Maximum connective count $c$")
    ax1.set_ylabel("Cumulative distinct Sheffer functions (log scale)")
    ax1.set_title("(a) Cumulative Binary S5 Sheffer Coverage ($c \\leq 14$)", fontweight="bold", pad=8)
    ax1.grid(True, which="major", linestyle="--", alpha=0.35)
    ax1.legend(loc="upper left", bbox_to_anchor=(0.01, 0.87), frameon=True, framealpha=0.93, borderpad=0.45)

    # =========================================================================
    # Panel (b): Cumulative Commutative Sheffer Functions & Threshold Ladder
    # =========================================================================
    for key in ["B32", "B7", "B3", "B3p"]:
        plot_positive(ax2, C, COMM[key], STYLES[key])

    # Highlight the 4 exact onset rungs with larger halo rings
    rungs = [
        ("B32", 4, 6,  r"Rung 1: $\mathcal{B}_{32}$ at $(4,4)$ [6]",  (3.05, 340),  "left"),
        ("B7",  5, 4,  r"Rung 2: $\mathcal{B}_{7}$ at $(5,4)$ [4]",   (3.05, 1.35), "left"),
        ("B3",  8, 1,  r"Rung 3: $\mathcal{B}_{3}$ at $(8,6)$ [1!]",  (6.25, 0.43), "center"),
        ("B3p", 11, 2, r"Rung 4: $\mathcal{B}_{3}'$ at $(11,6)$ [2]", (11.55, 0.43), "center"),
    ]

    for key, cx, cy, txt, xytext, ha in rungs:
        col = STYLES[key]["color"]
        ax2.scatter([cx], [cy], s=115, facecolors="none", edgecolors=col, linewidths=1.5, zorder=5)
        ax2.annotate(
            txt,
            xy=(cx, cy), xytext=xytext,
            fontsize=7.4, fontweight="bold", color=col, ha=ha, va="center",
            bbox=dict(boxstyle="round,pad=0.22", fc="white", ec=col, lw=0.75, alpha=0.92),
            arrowprops=dict(arrowstyle="->", color=col, lw=0.95, shrinkA=2, shrinkB=6)
        )

    # Endpoint labels at c=14
    ax2.annotate("14,324", xy=(14, 14324), xytext=(14.22, 14324), fontsize=7.6, fontweight="bold", color="#1E4B70", ha="left", va="center")
    ax2.annotate("1,092",  xy=(14, 1092),  xytext=(14.22, 1092),  fontsize=7.6, fontweight="bold", color="#A85506", ha="left", va="center")
    ax2.annotate("20",     xy=(14, 20),    xytext=(14.22, 23),    fontsize=7.6, fontweight="bold", color="#1E6B2E", ha="left", va="center")
    ax2.annotate("12",     xy=(14, 12),    xytext=(14.22, 10.5),  fontsize=7.6, fontweight="bold", color="#8F2222", ha="left", va="center")

    # Subtle shaded vertical band showing the v = 4 -> 6 gap between primitive <-> and 3-symbol bases
    ax2.axvspan(5.3, 7.7, color="#888888", alpha=0.07)
    ax2.text(6.5, 11500, "No primitive $\\leftrightarrow$/$\\oplus$:\n$v$ jumps $4 \\to 6$", fontsize=7.2, color="#555555", ha="center", va="top", style="italic")

    ax2.set_yscale("log")
    ax2.set_xlim(2.7, 15.65)
    ax2.set_ylim(0.28, 3.8e4)
    ax2.set_xticks(np.arange(3, 15))
    ax2.yaxis.set_major_formatter(mticker.FuncFormatter(lambda y, _: f"{int(y):,}" if y >= 1 else ""))
    ax2.set_xlabel("Maximum connective count $c$")
    ax2.set_ylabel("Cumulative commutative Sheffer functions (log scale)")
    ax2.set_title("(b) Commutative Sheffer Growth & Threshold Ladder", fontweight="bold", pad=8)
    ax2.grid(True, which="major", linestyle="--", alpha=0.35)

    plt.tight_layout(w_pad=2.0)
    out_pdf = os.path.join(OUT_DIR, "fig_syntactic_growth.pdf")
    fig.savefig(out_pdf, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved: {out_pdf}")


if __name__ == "__main__":
    make_fig_syntactic_growth()
