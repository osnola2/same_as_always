"""
Generate publication-quality vector PDF figures from verified exact c <= 15
2D (c, v) syntactic stratification data (cv_data_c15.json):
  1. figures/fig_syntactic_growth.pdf — 1D cumulative Sheffer coverage and
     Commutative Threshold Ladder (c = 1 .. 15) across all four bases.
  2. figures/fig_cv_heatmap.pdf — Full 2D (c, v) log-scale Sheffer heatmaps
     for B_32 vs B_7 (2 <= c <= 15, 2 <= v <= 15) showing the exact c = 3v - 2
     saturation frontier, classical read-once dead zone, and peak ridges.
"""

import json
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import matplotlib.ticker as mticker
from matplotlib.colors import LogNorm
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.join(HERE, "figures")
os.makedirs(OUT_DIR, exist_ok=True)

with open(os.path.join(HERE, "cv_data_c15.json"), "r", encoding="utf-8") as fp:
    DATA = json.load(fp)

plt.rcParams.update({
    "font.family": "serif",
    "font.size": 9.5,
    "axes.titlesize": 10.5,
    "axes.labelsize": 9.5,
    "xtick.labelsize": 8.5,
    "ytick.labelsize": 8.5,
    "legend.fontsize": 7.9,
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
})

C = np.arange(1, 16)
SHEF = {b: np.array([DATA["cum"][b][str(c)][1] for c in C]) for b in ["B32", "B7", "B3", "B3p"]}
COMM = {b: np.array([DATA["cum"][b][str(c)][2] for c in C]) for b in ["B32", "B7", "B3", "B3p"]}
TOTAL_SHEFFER = 42_100_768
TOTAL_COMM_SHEFFER = 21_168

# Exact 1D B_32 extension at c=16 (exact), c=17..18 (proved LB), c=19 (100% proved!)
B32_C16 = DATA["b32_1d_extension"]["16_exact"]
B32_C17 = DATA["b32_1d_extension"]["17_xor_lower_bound"]
B32_C18 = DATA["b32_1d_extension"]["18_xor_lower_bound"]
B32_C19 = DATA["b32_1d_extension"]["19_exact_full"]

STYLES = {
    "B32": dict(color="#2E6B9E", marker="o", ms=4.8, lw=2.1, label=r"$\mathcal{B}_{32} = \mu^1 \cup \tau^2$ (Batchelor full)"),
    "B7":  dict(color="#E67E22", marker="s", ms=4.6, lw=2.0, label=r"$\mathcal{B}_{7} = \{\neg,\wedge,\vee,\to,\leftrightarrow,$□,◇$\}$"),
    "B3":  dict(color="#2F9E44", marker="^", ms=5.2, lw=1.9, label=r"$\mathcal{B}_{3} = \{\neg,\to,$◇$\}$"),
    "B3p": dict(color="#C93B3B", marker="D", ms=4.4, lw=1.9, label=r"$\mathcal{B}_{3}' = \{\neg,\wedge,$◇$\}$"),
}


def plot_positive(ax, c_arr, y_arr, style):
    mask = y_arr > 0
    ax.plot(c_arr[mask], y_arr[mask], **style)


def fmt_compact(val: int) -> str:
    if val >= 10_000_000:
        return f"{val / 1e6:.1f}M"
    if val >= 1_000_000:
        return f"{val / 1e6:.2f}M"
    if val >= 100_000:
        return f"{val / 1e3:.0f}k"
    if val >= 10_000:
        return f"{val / 1e3:.1f}k"
    if val >= 1_000:
        return f"{val / 1e3:.1f}k"
    return str(val)


def make_fig_syntactic_growth(save_preview: bool = False):
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12.3, 4.45))

    # --- Panel (a): Cumulative Binary S5 Sheffer Functions (c = 1 .. 19) ---
    c_b32_exact = np.append(C, 16)
    s_b32_exact = np.append(SHEF["B32"], B32_C16[1])
    plot_positive(ax1, c_b32_exact, s_b32_exact, STYLES["B32"])
    # Dotted extension to proved LB at c=17, 18 and 100% proved at c=19
    ax1.plot([16, 17, 18, 19], [B32_C16[1], B32_C17[1], B32_C18[1], B32_C19[1]],
             color="#2E6B9E", linestyle=":", lw=1.9, marker="o", ms=4.5, mfc="white", mew=1.4)
    ax1.scatter([19], [B32_C19[1]], s=65, color="#1E4B70", marker="*", zorder=6)
    for key in ["B7", "B3", "B3p"]:
        plot_positive(ax1, C, SHEF[key], STYLES[key])

    ax1.axhline(TOTAL_SHEFFER, color="#444444", linestyle="--", linewidth=1.25, alpha=0.85)
    ax1.text(
        1.45, TOTAL_SHEFFER * 1.48,
        r"Global total $|\mathrm{Sheffer}_2(\mathrm{S5})| = 42{,}100{,}768$ ($100\%$)",
        fontsize=7.8, color="#333333", fontweight="bold"
    )

    ax1.annotate(
        "c=16: 38.90M (92.4%)\nc=18: $\\geq$42.10M (99.998%)\nc=19: 100% proved!",
        xy=(18.95, B32_C19[1] * 0.85), xytext=(15.5, 4.2e6),
        fontsize=6.9, fontweight="bold", color="#1E4B70", ha="center", va="center",
        bbox=dict(boxstyle="round,pad=0.22", fc="#F4F8FC", ec="#2E6B9E", lw=0.75, alpha=0.95),
        arrowprops=dict(arrowstyle="->", color="#2E6B9E", lw=0.9, shrinkA=2, shrinkB=4)
    )
    ax1.annotate(
        "607,296\n(1.44%)",
        xy=(15, 607296), xytext=(15.35, 6.2e5),
        fontsize=7.4, fontweight="bold", color="#A85506", ha="left", va="center"
    )
    ax1.annotate("1,625", xy=(15, 1625), xytext=(15.35, 1900), fontsize=7.5, fontweight="bold", color="#1E6B2E", ha="left", va="center")
    ax1.annotate("481",   xy=(15, 481),  xytext=(15.35, 440),  fontsize=7.5, fontweight="bold", color="#8F2222", ha="left", va="center")

    ax1.annotate(
        "Read-once\n$(2,2)$: 4",
        xy=(2, 4), xytext=(2.45, 75),
        fontsize=7.2, color="#1E4B70", ha="left",
        arrowprops=dict(arrowstyle="->", color="#2E6B9E", lw=0.85, shrinkA=2, shrinkB=4)
    )
    ax1.annotate(
        "$(4,3)$: 8 / 2",
        xy=(4, 8), xytext=(2.1, 1.05),
        fontsize=7.1, color="#7A3E00", ha="left",
        arrowprops=dict(arrowstyle="->", color="#E67E22", lw=0.8, shrinkA=2, shrinkB=4)
    )
    ax1.annotate(
        "$(6,3)$: 4",
        xy=(6, 4), xytext=(7.2, 1.05),
        fontsize=7.1, color="#8F2222", ha="left",
        arrowprops=dict(arrowstyle="->", color="#C93B3B", lw=0.8, shrinkA=2, shrinkB=4)
    )

    ax1.set_yscale("log")
    ax1.set_xlim(1.2, 19.75)
    ax1.set_ylim(0.7, 3.2e8)
    ax1.set_xticks(np.arange(2, 20, 2))
    ax1.set_xlabel("Maximum connective count $c$")
    ax1.set_ylabel("Cumulative distinct Sheffer functions (log scale)")
    ax1.set_title("(a) Cumulative Binary S5 Sheffer Coverage ($c \\leq 19$)", fontweight="bold", pad=8)
    ax1.grid(True, which="major", linestyle="--", alpha=0.35)
    ax1.legend(loc="upper left", bbox_to_anchor=(0.01, 0.87), frameon=True, framealpha=0.93, borderpad=0.38)

    # --- Panel (b): Cumulative Commutative Sheffer Functions ---
    cm_b32_exact = np.append(COMM["B32"], B32_C16[2])
    plot_positive(ax2, c_b32_exact, cm_b32_exact, STYLES["B32"])
    ax2.plot([16, 17, 18], [B32_C16[2], B32_C17[2], B32_C18[2]],
             color="#2E6B9E", linestyle=":", lw=1.9, marker="o", ms=4.5, mfc="white", mew=1.4)
    ax2.scatter([18], [B32_C18[2]], s=65, color="#1E4B70", marker="*", zorder=6)
    for key in ["B7", "B3", "B3p"]:
        plot_positive(ax2, C, COMM[key], STYLES[key])

    ax2.axhline(TOTAL_COMM_SHEFFER, color="#444444", linestyle="--", linewidth=1.25, alpha=0.85)
    ax2.text(
        3.0, TOTAL_COMM_SHEFFER * 1.40,
        r"Global commutative total $|\mathrm{Sheffer}_2^{\mathrm{comm}}(\mathrm{S5})| = 21{,}168$ ($100\%$)",
        fontsize=7.5, color="#333333", fontweight="bold"
    )

    rungs = [
        ("B32", 4, 6,  r"Rung 1: $\mathcal{B}_{32}$ at $(4,4)$ [6]",  (3.05, 420),  "left"),
        ("B7",  5, 4,  r"Rung 2: $\mathcal{B}_{7}$ at $(5,4)$ [4]",   (3.05, 1.35), "left"),
        ("B3",  8, 1,  r"Rung 3: $\mathcal{B}_{3}$ at $(8,6)$ [1!]",  (6.65, 0.43), "center"),
        ("B3p", 11, 2, r"Rung 4: $\mathcal{B}_{3}'$ at $(11,6)$ [2]", (13.0, 0.43), "center"),
    ]
    for key, cx, cy, txt, xytext, ha in rungs:
        col = STYLES[key]["color"]
        ax2.scatter([cx], [cy], s=110, facecolors="none", edgecolors=col, linewidths=1.5, zorder=5)
        ax2.annotate(
            txt,
            xy=(cx, cy), xytext=xytext,
            fontsize=7.3, fontweight="bold", color=col, ha=ha, va="center",
            bbox=dict(boxstyle="round,pad=0.21", fc="white", ec=col, lw=0.75, alpha=0.92),
            arrowprops=dict(arrowstyle="->", color=col, lw=0.95, shrinkA=2, shrinkB=6)
        )

    ax2.annotate(
        "c=16: 20,788 (98.2%)\nc=17: $\\geq$21,162 (99.97%)\nc=18: 21,168 (100%!)",
        xy=(17.95, B32_C18[2] * 0.85), xytext=(15.75, 4600),
        fontsize=6.9, fontweight="bold", color="#1E4B70", ha="center", va="center",
        bbox=dict(boxstyle="round,pad=0.22", fc="#F4F8FC", ec="#2E6B9E", lw=0.75, alpha=0.95),
        arrowprops=dict(arrowstyle="->", color="#2E6B9E", lw=0.9, shrinkA=2, shrinkB=4)
    )
    ax2.annotate("1,516", xy=(15, 1516), xytext=(15.35, 1516), fontsize=7.5, fontweight="bold", color="#A85506", ha="left", va="center")
    ax2.annotate("25",    xy=(15, 25),   xytext=(15.35, 29),   fontsize=7.5, fontweight="bold", color="#1E6B2E", ha="left", va="center")
    ax2.annotate("15",    xy=(15, 15),   xytext=(15.35, 12.8), fontsize=7.5, fontweight="bold", color="#8F2222", ha="left", va="center")

    ax2.axvspan(5.3, 7.7, color="#888888", alpha=0.07)
    ax2.text(6.5, 9200, "No primitive $\\leftrightarrow$/$\\oplus$:\n$v$ jumps $4 \\to 6$", fontsize=6.9, color="#555555", ha="center", va="top", style="italic")

    ax2.set_yscale("log")
    ax2.set_xlim(2.7, 19.75)
    ax2.set_ylim(0.28, 8.5e4)
    ax2.set_xticks(np.arange(3, 20, 2))
    ax2.yaxis.set_major_formatter(mticker.FuncFormatter(lambda y, _: f"{int(y):,}" if y >= 1 else ""))
    ax2.set_xlabel("Maximum connective count $c$")
    ax2.set_ylabel("Cumulative commutative Sheffer functions (log scale)")
    ax2.set_title("(b) Commutative Sheffer Growth & Threshold Ladder", fontweight="bold", pad=8)
    ax2.grid(True, which="major", linestyle="--", alpha=0.35)

    plt.tight_layout(w_pad=2.0)
    out_pdf = os.path.join(OUT_DIR, "fig_syntactic_growth.pdf")
    fig.savefig(out_pdf, bbox_inches="tight")
    if save_preview:
        fig.savefig(os.path.join(OUT_DIR, "fig_syntactic_growth_preview.png"), dpi=200, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved: {out_pdf}")


def make_fig_cv_heatmap(save_preview: bool = False):
    cs = list(range(2, 16))  # 14 rows: c = 2 .. 15
    vs = list(range(2, 16))  # 14 cols: v = 2 .. 15

    mats = {}
    for b in ["B32", "B7"]:
        M = np.full((len(cs), len(vs)), np.nan)
        for i, c in enumerate(cs):
            for j, v in enumerate(vs):
                if v > c:
                    continue  # v = c+1 has 0 Sheffer ops everywhere; v > c+1 is empty
                key = f"{c},{v}"
                if key in DATA["cells"][b]:
                    s = DATA["cells"][b][key][1]
                elif v == 2 and b == "B32" and c >= 4:
                    s = 8  # exact v=2 saturation in B_32
                else:
                    s = 0
                if s > 0:
                    M[i, j] = s
        mats[b] = M

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12.6, 5.45), sharey=True)
    cmap = plt.cm.YlGnBu.copy()
    cmap.set_bad(color="#F5F6F8")
    norm = LogNorm(vmin=1.0, vmax=3.0e7)

    titles = [
        r"(a) Full Basis $\mathcal{B}_{32} = \mu^1 \cup \tau^2$ — Exact Sheffer Count by $(c, v)$",
        r"(b) Standard Basis $\mathcal{B}_{7}$ — Exact Sheffer Count by $(c, v)$",
    ]

    for ax, b, title in zip([ax1, ax2], ["B32", "B7"], titles):
        M = mats[b]
        im = ax.imshow(M, cmap=cmap, norm=norm, aspect="equal", origin="upper")

        # Gridlines separating cells
        ax.set_xticks(np.arange(len(vs)))
        ax.set_xticklabels(vs, fontsize=8.0)
        ax.set_yticks(np.arange(len(cs)))
        ax.set_yticklabels(cs, fontsize=8.0)
        ax.set_xticks(np.arange(-0.5, len(vs), 1), minor=True)
        ax.set_yticks(np.arange(-0.5, len(cs), 1), minor=True)
        ax.grid(which="minor", color="#D8DCE3", linestyle="-", linewidth=0.5)
        ax.tick_params(which="minor", bottom=False, left=False)

        # Annotate every non-zero cell and highlight peak per row
        for i, c in enumerate(cs):
            row_vals = M[i, :]
            valid = ~np.isnan(row_vals)
            peak_j = int(np.nanargmax(row_vals)) if np.any(valid) else -1
            for j, v in enumerate(vs):
                val = M[i, j]
                if np.isnan(val):
                    continue
                ival = int(round(val))
                txt = fmt_compact(ival)
                txt_col = "white" if val >= 6_000 else "#1B263B"
                weight = "bold" if j == peak_j else "normal"
                ax.text(j, i, txt, ha="center", va="center", fontsize=5.8, color=txt_col, fontweight=weight)
            if peak_j >= 0 and c >= 4:
                rect = patches.Rectangle(
                    (peak_j - 0.48, i - 0.48), 0.96, 0.96,
                    linewidth=1.15, edgecolor="#E65100", facecolor="none", zorder=4
                )
                ax.add_patch(rect)

        ax.set_xlabel("Variable occurrences $v$ (tree leaves)")
        ax.set_title(title, fontweight="bold", pad=8, fontsize=9.8)

    ax1.set_ylabel("Connective count $c$")

    # Panel (a): Mark exact c = 3v - 2 saturation staircase in B_32
    # Bottom edges of saturation rows (c = 4, 7, 10, 13 -> indices i = 2, 5, 8, 11 -> y = 2.5, 5.5, 8.5, 11.5)
    sat_x = [-0.5, 0.5, 0.5, 1.5, 1.5, 2.5, 2.5, 3.5, 3.5]
    sat_y = [2.5,  2.5, 5.5, 5.5, 8.5, 8.5, 11.5, 11.5, 13.5]
    ax1.plot(sat_x, sat_y, color="#C62828", linestyle="--", linewidth=1.6, zorder=5)
    ax1.text(
        10.2, 1.8, "Impossible / $0$ Sheffer\n($v > c$)",
        fontsize=7.3, color="#666666", ha="center", va="center", style="italic"
    )
    ax1.text(
        10.2, 4.1, "Orange box = row peak $v^*(c)$\nMax: $(15,10) = 26.8\\mathrm{M}$",
        fontsize=6.8, color="#B84200", ha="center", va="center", fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.25", fc="#FFF8F0", ec="#E65100", lw=0.8)
    )
    ax1.text(
        10.2, 6.4, "Red dashed = exact saturation\n$c = 3v - 2$ (frozen below)",
        fontsize=6.7, fontweight="bold", color="#9E1B1B", ha="center", va="center",
        bbox=dict(boxstyle="round,pad=0.25", fc="#FFF5F5", ec="#C62828", lw=0.8),
        zorder=6
    )

    # Panel (b): Highlight classical read-once dead zone (v = 2) and peak badge
    dead_rect = patches.Rectangle((-0.5, -0.5), 1.0, len(cs), facecolor="#FDECEC", edgecolor="#C93B3B", linewidth=0.9, linestyle=":", zorder=2)
    ax2.add_patch(dead_rect)
    ax2.text(
        0.0, 6.5, "Read-once dead zone\n($v = 2$: $0$ Sheffer)",
        fontsize=5.9, color="#9E1B1B", fontweight="bold", ha="center", va="center", rotation=90, zorder=3
    )
    ax2.text(
        10.2, 1.8, "Impossible / $0$ Sheffer\n($v > c$)",
        fontsize=7.3, color="#666666", ha="center", va="center", style="italic"
    )
    ax2.text(
        10.2, 4.1, "Peak ridge: $(12,8)\\!\\to\\!(15,11)$\nMax: $(15,11) = 445\\mathrm{k}$",
        fontsize=6.8, color="#B84200", ha="center", va="center", fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.25", fc="#FFF8F0", ec="#E65100", lw=0.8)
    )

    # Shared colorbar on the right
    fig.subplots_adjust(right=0.91, wspace=0.08)
    cbar_ax = fig.add_axes([0.925, 0.14, 0.016, 0.72])
    cbar = fig.colorbar(im, cax=cbar_ax)
    cbar.set_label("Distinct binary S5 Sheffer functions in cell $(c, v)$ (log scale)", fontsize=8.4)

    out_pdf = os.path.join(OUT_DIR, "fig_cv_heatmap.pdf")
    fig.savefig(out_pdf, bbox_inches="tight")
    if save_preview:
        fig.savefig(os.path.join(OUT_DIR, "fig_cv_heatmap_preview.png"), dpi=200, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved: {out_pdf}")


if __name__ == "__main__":
    make_fig_syntactic_growth(save_preview=False)
    make_fig_cv_heatmap(save_preview=False)
