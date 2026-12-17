"""
Generate a publication-quality 4-panel vector figure mapping the canonical
S5-algebra embeddings between A_1, A_2, A_3, and A_4 using the exact same
hypercube projections and Greek labels as fig_hypercubes_a1_a4.

Panels:
  (a) A_1 -> A_2:  {0, 1} inside A_2
  (b) A_2 -> A_3:  {0, rho, sigma, 1} inside A_3 (coalescing worlds 2 & 3 -> sigma)
  (c) A_3 -> A_4:  {0, rho, mu, eps, omega, nu, sigma, 1} inside A_4 (coalescing alpha & varphi -> rho)
  (d) A_2 -> A_4:  Balanced (2+2) embedding {0, rho, sigma, 1} used in Theorem 4.1

Outputs:
  paper_s5_sheffer/figures/fig_hypercube_embeddings.pdf
  paper_s5_sheffer/figures/fig_hypercube_embeddings.png
"""

import os
import sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from generate_hypercubes import compute_cube_coords, cube_edges

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "figures")
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams.update({
    "font.family": "serif",
    "mathtext.fontset": "cm",
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
})


def verify_s5_embedding(n_src, n_dst, mapping):
    """Mathematically verify that mapping: A_{n_src} -> A_{n_dst} is an injective S5-algebra homomorphism."""
    mask_s = (1 << n_src) - 1
    mask_d = (1 << n_dst) - 1
    assert len(set(mapping.values())) == (1 << n_src), "Not injective!"
    assert mapping[0] == 0 and mapping[mask_s] == mask_d, "Does not preserve 0, 1!"
    for x in range(1 << n_src):
        assert mapping[mask_s ^ x] == (mask_d ^ mapping[x]), f"Negation fail at {x}"
        box_s = mask_s if x == mask_s else 0
        box_d = mask_d if mapping[x] == mask_d else 0
        assert mapping[box_s] == box_d, f"Box fail at {x}"
        for y in range(1 << n_src):
            assert mapping[x & y] == (mapping[x] & mapping[y]), f"And fail at {x},{y}"


def normalized_pos(n, basis_vecs, y_scale):
    raw = compute_cube_coords(basis_vecs)
    top_y = raw[(1 << n) - 1][1]
    scale = y_scale / top_y
    pos = {}
    for mask, p in raw.items():
        pos[mask] = np.array([p[0] * scale, (p[1] - 0.5 * top_y) * scale])
    return pos


def draw_panel(ax, n_dst, basis_dst, lbl_dst, off_dst, y_scale,
               n_src, emb_map, src_colors, emb_edge_color, title, subtitle,
               highlight_extra=None):
    pos = normalized_pos(n_dst, basis_dst, y_scale)
    img_nodes = set(emb_map.values())
    inv_map = {v: k for k, v in emb_map.items()}

    # 1. Draw ambient host hypercube faintly
    for u, v in cube_edges(n_dst):
        p1, p2 = pos[u], pos[v]
        ax.plot([p1[0], p2[0]], [p1[1], p2[1]], color="#B8C0CC", lw=0.95, alpha=0.65, zorder=1)

    for mask, p in pos.items():
        if mask in img_nodes:
            continue
        if highlight_extra and mask in highlight_extra:
            fc, ec, sz = "#FFE0B2", "#D84315", 46
        else:
            fc, ec, sz = "#E6E9EE", "#9AA3B0", 24
        ax.scatter([p[0]], [p[1]], s=sz, facecolor=fc, edgecolor=ec, linewidths=0.85, zorder=2)
        dx, dy, ha, va = off_dst[mask]
        txt_col = "#A8320A" if (highlight_extra and mask in highlight_extra) else "#949DA8"
        ax.text(p[0] + dx, p[1] + dy, lbl_dst[mask], fontsize=8.8, ha=ha, va=va,
                color=txt_col, zorder=3)

    # 2. Draw embedded subalgebra Hasse edges (the images of cover edges of A_{n_src}!)
    # Note: in A_dst, an embedded cover edge may span rank jump 2 (e.g. 0 -> rho in A_4 = 0000 -> 1100),
    # so we draw clean bold edges (slightly curved if they would pass near another vertex, straight otherwise!)
    src_edges = cube_edges(n_src)
    for u_s, v_s in src_edges:
        u_d, v_d = emb_map[u_s], emb_map[v_s]
        p1, p2 = pos[u_d], pos[v_d]
        # Check if straight segment passes very close to a non-endpoint vertex in pos
        dv = p2 - p1
        l2 = np.dot(dv, dv)
        near_hit = False
        for w_d, pw in pos.items():
            if w_d in (u_d, v_d):
                continue
            t = max(0.0, min(1.0, np.dot(pw - p1, dv) / l2))
            if np.linalg.norm(pw - (p1 + t * dv)) < 0.14:
                near_hit = True
                break
        is_host_edge = (bin(u_d ^ v_d).count("1") == 1)
        ls = "-" if is_host_edge else (0, (4.5, 2.2))
        if near_hit:
            # Gentle quadratic Bezier bow to avoid passing through an interior node
            mid = 0.5 * (p1 + p2)
            perp = np.array([-dv[1], dv[0]]) / (np.linalg.norm(dv) + 1e-9)
            # Bow outward away from origin
            if np.dot(mid + perp * 0.2, mid) < np.dot(mid - perp * 0.2, mid):
                perp = -perp
            ctrl = mid + perp * 0.24
            ts = np.linspace(0, 1, 30)
            pts = np.outer((1 - ts) ** 2, p1) + np.outer(2 * (1 - ts) * ts, ctrl) + np.outer(ts ** 2, p2)
            ax.plot(pts[:, 0], pts[:, 1], color=emb_edge_color, lw=2.3, alpha=0.92,
                    linestyle=ls, solid_capstyle="round", zorder=4)
        else:
            ax.plot([p1[0], p2[0]], [p1[1], p2[1]], color=emb_edge_color, lw=2.35, alpha=0.92,
                    linestyle=ls, solid_capstyle="round", zorder=4)

    # 3. Draw embedded subalgebra vertices vividly on top
    for u_s, u_d in emb_map.items():
        p = pos[u_d]
        fc = src_colors[u_s]
        ax.scatter([p[0]], [p[1]], s=72, facecolor=fc, edgecolor="#111111", linewidths=1.35, zorder=6)
        dx, dy, ha, va = off_dst[u_d]
        ax.text(p[0] + dx, p[1] + dy, lbl_dst[u_d], fontsize=11.0, fontweight="bold",
                ha=ha, va=va, color="#111111", zorder=7,
                bbox=dict(boxstyle="round,pad=0.08", facecolor="white", edgecolor="none", alpha=0.80))

    ax.set_aspect("equal")
    ax.set_xlim(-2.65, 2.65)
    ax.set_ylim(-2.55, 2.55)
    ax.axis("off")
    ax.set_title(title, fontsize=10.2, fontweight="bold", pad=6, color="#111111")
    ax.text(0.0, -2.42, subtitle, fontsize=8.0, ha="center", va="top", color="#333333")


def main():
    # Exact basis vectors matching fig_hypercubes_a1_a4.py
    b2 = [np.array([-0.82, 1.0]), np.array([+0.82, 1.0])]
    b3 = [np.array([-0.92, 0.88]), np.array([-0.14, 1.08]), np.array([+0.92, 0.88])]
    b4 = [np.array([-1.32, 0.92]), np.array([-0.58, 0.78]), np.array([+0.32, 0.84]), np.array([+1.58, 0.88])]

    lbl2 = {0: r"$0$", 2: r"$\rho$", 1: r"$\sigma$", 3: r"$1$"}
    off2 = {
        0: (0.0, -0.22, "center", "top"),
        2: (-0.20, 0.0, "right", "center"),
        1: (+0.20, 0.0, "left", "center"),
        3: (0.0, +0.22, "center", "bottom"),
    }

    lbl3 = {0: r"$0$", 4: r"$\rho$", 2: r"$\mu$", 1: r"$\varepsilon$",
            6: r"$\omega$", 5: r"$\nu$", 3: r"$\sigma$", 7: r"$1$"}
    off3 = {
        0: (0.0, -0.22, "center", "top"),
        4: (-0.19, -0.04, "right", "center"),
        2: (+0.16, -0.10, "left", "top"),
        1: (+0.19, -0.04, "left", "center"),
        6: (-0.19, +0.06, "right", "center"),
        5: (-0.15, +0.10, "right", "bottom"),
        3: (+0.19, +0.06, "left", "center"),
        7: (0.0, +0.22, "center", "bottom"),
    }

    lbl4 = {
        0: r"$0$", 8: r"$\alpha$", 4: r"$\varphi$", 2: r"$\mu$", 1: r"$\varepsilon$",
        12: r"$\rho$", 10: r"$\tau$", 6: r"$\delta$", 9: r"$\gamma$", 5: r"$\theta$", 3: r"$\sigma$",
        14: r"$\omega$", 13: r"$\nu$", 11: r"$\psi$", 7: r"$\beta$", 15: r"$1$",
    }
    off4 = {
        0:  (0.0, -0.22, "center", "top"),
        8:  (-0.19, -0.08, "right", "top"),
        4:  (-0.16, +0.04, "right", "center"),
        2:  (+0.16, -0.10, "left", "top"),
        1:  (+0.19, -0.08, "left", "top"),
        12: (-0.19, 0.0, "right", "center"),
        10: (-0.17, +0.02, "right", "center"),
        6:  (-0.14, -0.14, "right", "top"),
        9:  (+0.15, +0.10, "left", "bottom"),
        5:  (+0.16, -0.10, "left", "top"),
        3:  (+0.19, 0.0, "left", "center"),
        14: (-0.19, +0.08, "right", "bottom"),
        13: (-0.15, +0.12, "right", "bottom"),
        11: (-0.15, +0.06, "right", "bottom"),
        7:  (+0.19, +0.08, "left", "bottom"),
        15: (0.0, +0.22, "center", "bottom"),
    }

    # Exact color schemes
    col1 = {0: "#111111", 1: "#FFFFFF"}
    col2 = {0: "#111111", 1: "#00D624", 2: "#FFE600", 3: "#FFFFFF"}
    col3 = {0: "#111111", 1: "#8C1EFF", 2: "#1455FF", 3: "#FFE600",
            4: "#00D624", 5: "#FF7800", 6: "#F21818", 7: "#FFFFFF"}

    # Define and verify all 4 canonical S5-algebra embeddings!
    # (a) A_1 -> A_2: 0 -> 0, 1 -> 3
    emb_12 = {0: 0, 1: 3}
    verify_s5_embedding(1, 2, emb_12)

    # (b) A_2 -> A_3 (symbol-preserving! coalesces worlds 2 & 3 -> sigma):
    #     0(00)->0(000), rho(10=2)->rho(100=4), sigma(01=1)->sigma(011=3), 1(11=3)->1(111=7)
    emb_23 = {0: 0, 2: 4, 1: 3, 3: 7}
    verify_s5_embedding(2, 3, emb_23)
    # Match destination colors on A_3 (rho=green, sigma=yellow) so Panel (b) matches Fig. 1's A_3 colors!
    col2_on_a3 = {0: "#111111", 2: "#00D624", 1: "#FFE600", 3: "#FFFFFF"}

    # (c) A_3 -> A_4 (EXACT symbol-preserving! coalesces alpha & varphi -> rho):
    #     (b2, b1, b0) -> (b2, b2, b1, b0)
    #     0->0, eps(1)->eps(1), mu(2)->mu(2), sigma(3)->sigma(3),
    #     rho(4)->rho(12), nu(5)->nu(13), omega(6)->omega(14), 1(7)->1(15)
    emb_34 = {0: 0, 1: 1, 2: 2, 3: 3, 4: 12, 5: 13, 6: 14, 7: 15}
    verify_s5_embedding(3, 4, emb_34)

    # (d) Balanced (2+2) A_2 -> A_4 used in Theorem 4.1 (complement-closure proof for M_24):
    #     0->0, rho(2)->sigma(3 = 0011), sigma(1)->rho(12 = 1100), 1(3)->1(15)
    #     On M_24' = {0, tau, gamma, delta, sigma, 1}, phi^{-1}(M_24') = {0, rho, 1} = M_6!
    #     And highlighting delta(6 = 0110) and gamma(9 = 1001) displays Ratsa's exact M_24 = {0, rho, delta, gamma, sigma, 1}!
    emb_24_bal = {0: 0, 2: 3, 1: 12, 3: 15}
    verify_s5_embedding(2, 4, emb_24_bal)
    print("All 4 S5-algebra embeddings mathematically verified (0, 1, neg, and, box)!")

    fig, axes = plt.subplots(1, 4, figsize=(13.6, 4.35))
    fig.patch.set_facecolor("white")

    draw_panel(
        axes[0], 2, b2, lbl2, off2, y_scale=2.6,
        n_src=1, emb_map=emb_12, src_colors=col1, emb_edge_color="#1F6FEB",
        title=r"(a) $A_1 \hookrightarrow A_2$",
        subtitle=r"Rigid spine $\{0,1\}$" + "\n" + r"($1$ embedding)",
    )
    draw_panel(
        axes[1], 3, b3, lbl3, off3, y_scale=3.4,
        n_src=2, emb_map=emb_23, src_colors=col2_on_a3, emb_edge_color="#1F6FEB",
        title=r"(b) $A_2 \hookrightarrow A_3$",
        subtitle=r"Coalesce $\{\mu,\varepsilon\}\!\to\!\sigma$:" + "\n" + r"$\{0,\rho,\sigma,1\}$ ($3$ embeddings)",
    )
    draw_panel(
        axes[2], 4, b4, lbl4, off4, y_scale=4.0,
        n_src=3, emb_map=emb_34, src_colors=col3, emb_edge_color="#0D6E6E",
        title=r"(c) $A_3 \hookrightarrow A_4$",
        subtitle=r"Coalesce $\{\alpha,\varphi\}\!\to\!\rho$:" + "\n" + r"preserves all $8$ $A_3$ symbols ($6$ emb.)",
    )
    draw_panel(
        axes[3], 4, b4, lbl4, off4, y_scale=4.0,
        n_src=2, emb_map=emb_24_bal, src_colors=col2, emb_edge_color="#C62828",
        title=r"(d) Balanced $A_2 \hookrightarrow A_4$",
        subtitle=r"$\phi$: $\rho\!\mapsto\!\sigma,\,\sigma\!\mapsto\!\rho$" + "\n" + r"(Theorem 4.1: $\phi^{-1}(M_{24}')=M_6$)",
        highlight_extra={6, 9},  # delta (0110) and gamma (1001) completing M_24 = {0, rho, delta, gamma, sigma, 1}!
    )

    fig.tight_layout(w_pad=0.6)
    pdf_path = os.path.join(OUT_DIR, "fig_hypercube_embeddings.pdf")
    png_path = os.path.join(OUT_DIR, "fig_hypercube_embeddings.png")
    fig.savefig(pdf_path, bbox_inches="tight")
    fig.savefig(png_path, dpi=300, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved {pdf_path}")
    print(f"Saved {png_path}")


if __name__ == "__main__":
    main()
