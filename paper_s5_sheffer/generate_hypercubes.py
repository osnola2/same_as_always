"""
Generate a publication-quality vector diagram of the n-dimensional Boolean hypercubes
A_1 (n=1), A_2 (n=2), A_3 (n=3), and A_4 (n=4) in the Hasse-diagram projection
matching the author's hand-drawn sketch (with Ratsa's Greek labels).

Outputs:
    paper_s5_sheffer/figures/fig_hypercubes_a1_a4.pdf  (vector, for LaTeX / arXiv)
    paper_s5_sheffer/figures/fig_hypercubes_a1_a4.png  (300 DPI, standalone preview)
"""

import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "figures")
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams.update({
    "font.family": "serif",
    "mathtext.fontset": "cm",
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
})


def compute_cube_coords(basis_vecs):
    """
    Given n basis vectors [v_0, ..., v_{n-1}] (MSB to LSB), returns dict bitmask -> (x, y).
    bit (n-1) corresponds to basis_vecs[0], bit 0 to basis_vecs[n-1].
    """
    n = len(basis_vecs)
    coords = {}
    for mask in range(1 << n):
        pt = np.zeros(2, dtype=float)
        for i in range(n):
            bit = (mask >> (n - 1 - i)) & 1
            if bit:
                pt += basis_vecs[i]
        coords[mask] = pt
    # Center horizontally and shift bottom (0) to y = 0
    xs = [p[0] for p in coords.values()]
    cx = 0.5 * (min(xs) + max(xs))
    for k in coords:
        coords[k] = np.array([coords[k][0] - cx, coords[k][1]])
    return coords


def cube_edges(n):
    """Returns list of (u, v) edges of Q_n with u < v differing in exactly 1 bit."""
    edges = []
    for u in range(1 << n):
        for b in range(n):
            v = u | (1 << b)
            if v != u:
                edges.append((u, v))
    return edges


def draw_cube(ax, n, basis_vecs, labels, label_offsets, x_offset, y_scale=1.0,
              node_colors=None, title_str="", edge_lw=1.35, node_size=46):
    raw = compute_cube_coords(basis_vecs)
    # Normalize vertical height so all 4 cubes span y in [0, 4.0] nicely (or proportional to dimension!)
    # In the hand-drawn sketch, heights grow smoothly with dimension:
    # n=1: ~2.1, n=2: ~2.4, n=3: ~3.2, n=4: ~4.0, vertically centered around y = 2.0!
    top_y = raw[(1 << n) - 1][1]
    scale = y_scale / top_y
    cy_mid = 2.0

    pos = {}
    for mask, p in raw.items():
        px = p[0] * scale + x_offset
        py = (p[1] - 0.5 * top_y) * scale + cy_mid
        pos[mask] = np.array([px, py])

    # Determine outer boundary edges for subtle visual hierarchy on n=3 and n=4
    edges = cube_edges(n)
    for u, v in edges:
        p1, p2 = pos[u], pos[v]
        # Subtle layering: make edges incident to interior vertices slightly lighter on n=4
        is_outer = True
        if n == 4:
            # Outer octagon vertices on A_4: 0, alpha(8), rho(12), omega(14), 1(15), beta(7), sigma(3), eps(1)
            outer_set = {0, 8, 12, 14, 15, 7, 3, 1}
            is_outer = (u in outer_set and v in outer_set)
        elif n == 3:
            outer_set = {0, 4, 6, 7, 3, 1}
            is_outer = (u in outer_set and v in outer_set)

        col = "#1E242B" if is_outer else "#5A6572"
        alpha = 0.95 if is_outer else 0.72
        lw = edge_lw if is_outer else edge_lw * 0.80
        z = 2 if is_outer else 1
        ax.plot([p1[0], p2[0]], [p1[1], p2[1]], color=col, lw=lw, alpha=alpha,
                solid_capstyle="round", zorder=z)

    # Draw vertices
    for mask, p in pos.items():
        if node_colors and mask in node_colors:
            fc = node_colors[mask]
            ec = "#111111"
            lw_n = 1.15
        else:
            # Classic crisp ink style: 0 solid black, 1 white with crisp black ring, others deep slate
            if mask == 0:
                fc, ec, lw_n = "#111111", "#111111", 1.1
            elif mask == (1 << n) - 1:
                fc, ec, lw_n = "#FFFFFF", "#111111", 1.35
            else:
                # Subtle rank-based tint for A_4 readability (rank 1/3 cool slate, rank 2 warm gold-amber)
                pop = bin(mask).count("1")
                if n == 4:
                    if pop == 2:
                        fc, ec, lw_n = "#E8EEF5", "#1E242B", 1.1
                    else:
                        fc, ec, lw_n = "#2B3440", "#111111", 1.0
                else:
                    fc, ec, lw_n = "#2B3440", "#111111", 1.0

        ax.scatter([p[0]], [p[1]], s=node_size, facecolor=fc, edgecolor=ec,
                   linewidths=lw_n, zorder=4)

        # Draw label
        lbl = labels[mask]
        dx, dy, ha, va = label_offsets[mask]
        ax.text(p[0] + dx, p[1] + dy, lbl, fontsize=11.5, ha=ha, va=va,
                color="#111111", zorder=5,
                bbox=dict(boxstyle="round,pad=0.08", facecolor="white", edgecolor="none", alpha=0.72))

    # Bottom caption (n = 1, 2, 3, 4)
    ax.text(x_offset, -0.42, title_str, fontsize=10.5, ha="center", va="top", color="#222222")


def main():
    fig, ax = plt.subplots(figsize=(12.2, 4.9))
    ax.set_facecolor("white")

    # ------------------------------------------------------------------
    # 1. A_1 (n = 1): vertical line segment 0 -> 1
    # ------------------------------------------------------------------
    b1 = [np.array([0.0, 1.0])]
    lbl1 = {0: r"$0$", 1: r"$1$"}
    off1 = {
        0: (0.0, -0.22, "center", "top"),
        1: (0.0, +0.22, "center", "bottom"),
    }
    col1 = {0: "#111111", 1: "#FFFFFF"}

    # ------------------------------------------------------------------
    # 2. A_2 (n = 2): diamond (0 bottom, rho left, sigma right, 1 top)
    # ------------------------------------------------------------------
    b2 = [
        np.array([-0.82, 1.0]),  # bit 1 (MSB): rho (2 = 10)
        np.array([+0.82, 1.0]),  # bit 0 (LSB): sigma (1 = 01)
    ]
    lbl2 = {0: r"$0$", 2: r"$\rho$", 1: r"$\sigma$", 3: r"$1$"}
    off2 = {
        0: (0.0, -0.22, "center", "top"),
        2: (-0.18, 0.0, "right", "center"),
        1: (+0.18, 0.0, "left", "center"),
        3: (0.0, +0.22, "center", "bottom"),
    }
    col2 = {0: "#111111", 1: "#00D624", 2: "#FFE600", 3: "#FFFFFF"}

    # ------------------------------------------------------------------
    # 3. A_3 (n = 3): 3D cube Hasse projection (matching hand-drawn sketch!)
    #    Atoms (left to right): rho (100=4), mu (010=2), eps (001=1)
    #    Rank 2 (left to right): omega (110=6), nu (101=5), sigma (011=3)
    #    Slight horizontal tilt of middle vector ensures mu and nu don't overlap edges!
    # ------------------------------------------------------------------
    b3 = [
        np.array([-0.92, 0.88]),  # bit 2: rho   (4 = 100)
        np.array([-0.14, 1.08]),  # bit 1: mu    (2 = 010) -- slightly offset left of vertical!
        np.array([+0.92, 0.88]),  # bit 0: eps   (1 = 001)
    ]
    lbl3 = {
        0: r"$0$",
        4: r"$\rho$",
        2: r"$\mu$",
        1: r"$\varepsilon$",
        6: r"$\omega$",
        5: r"$\nu$",
        3: r"$\sigma$",
        7: r"$1$",
    }
    off3 = {
        0: (0.0, -0.22, "center", "top"),
        4: (-0.17, -0.04, "right", "center"),
        2: (+0.14, -0.10, "left", "top"),
        1: (+0.17, -0.04, "left", "center"),
        6: (-0.17, +0.06, "right", "center"),
        5: (-0.13, +0.10, "right", "bottom"),
        3: (+0.17, +0.06, "left", "center"),
        7: (0.0, +0.22, "center", "bottom"),
    }
    col3 = {
        0: "#111111",
        1: "#8C1EFF",  # eps (purple in 3d_cube_colors_labels.png)
        2: "#1455FF",  # mu  (blue)
        3: "#FFE600",  # sigma (yellow)
        4: "#00D624",  # rho (green)
        5: "#FF7800",  # nu  (orange)
        6: "#F21818",  # omega (red)
        7: "#FFFFFF",
    }

    # ------------------------------------------------------------------
    # 4. A_4 (n = 4): 4D hypercube (tesseract) Hasse projection!
    #    Basis vectors (MSB to LSB):
    #      bit 3 (8): alpha (far left)
    #      bit 2 (4): varphi (inner left)
    #      bit 1 (2): mu (inner right)
    #      bit 0 (1): varepsilon (far right)
    #    Carefully tuned basis vectors matching the hand-drawn sketch's exact
    #    octagonal silhouette & clean separation of ALL 16 vertices (esp. delta vs gamma!):
    # ------------------------------------------------------------------
    b4 = [
        np.array([-1.32, 0.72]),  # bit 3 (8): alpha
        np.array([-0.55, 0.94]),  # bit 2 (4): varphi
        np.array([+0.34, 0.80]),  # bit 1 (2): mu
        np.array([+1.18, 0.86]),  # bit 0 (1): varepsilon
    ]
    # Wait: let's verify pairwise sums (Rank 2) horizontally:
    #   rho   (12 = a+phi):  x = -1.87, y = 1.66  (far left)
    #   tau   (10 = a+mu):   x = -0.98, y = 1.52  (mid-left, directly above alpha & below omega!)
    #   delta ( 6 = phi+mu): x = -0.21, y = 1.74  (center-left)
    #   gamma ( 9 = a+eps):  x = -0.14? Too close to delta! Let's widen separation between delta and gamma!
    # Look at the author's sketch:
    #   delta = phi + mu is to the LEFT of center and slightly HIGHER or LOWER than gamma = alpha + eps!
    #   Make alpha + eps sit clearly to the RIGHT of phi + mu!
    #   Specifically, choose:
    #     x_alpha + x_eps > x_phi + x_mu  by ~0.75!
    #   Let's set:
    b4 = [
        np.array([-1.25, 0.76]),  # bit 3 (8): alpha   (-1.25, 0.76)
        np.array([-0.58, 0.92]),  # bit 2 (4): varphi  (-0.58, 0.92)
        np.array([+0.22, 0.78]),  # bit 1 (2): mu      (+0.22, 0.78)
        np.array([+1.45, 0.96]),  # bit 0 (1): eps     (+1.45, 0.96)
    ]
    # Check ALL 16 positions with these b4 vectors (before centering):
    #   Rank 0: 0 = (0.00, 0.00)
    #   Rank 1: alpha=(-1.25,0.76), phi=(-0.58,0.92), mu=(+0.22,0.78), eps=(+1.45,0.96)
    #   Rank 2:
    #     rho   (12=a+phi) = (-1.83, 1.68)  [far left]
    #     tau   (10=a+mu)  = (-1.03, 1.54)  [mid-left]
    #     delta ( 6=phi+mu)= (-0.36, 1.70)  [center-left]
    #     gamma ( 9=a+eps) = (+0.20, 1.72)  [center-right -> 0.56 separation from delta!]
    #     theta ( 5=phi+eps)=(+0.87, 1.88)  [mid-right]
    #     sigma ( 3=mu+eps)= (+1.67, 1.74)  [far right]
    #   Rank 3:
    #     omega (14=a+phi+mu)  = (-1.61, 2.46)
    #     nu    (13=a+phi+eps) = (-0.38, 2.64)
    #     psi   (11=a+mu+eps)  = (+0.42, 2.50)
    #     beta  ( 7=phi+mu+eps)= (+1.09, 2.66)
    #   Rank 4: 1 = (-0.16, 3.42)
    # Let's make 0 and 1 vertically aligned (sum of x = 0!) so the tesseract stands perfectly upright!
    # Require x_a + x_phi + x_mu + x_eps = 0, AND (x_a + x_eps) - (x_phi + x_mu) = +0.68:
    #   => x_a + x_eps = +0.34,  x_phi + x_mu = -0.34!
    # Pick: x_a = -1.22, x_eps = +1.56? Slightly asymmetric outer silhouette; even nicer:
    #   Let x_a = -1.30, x_eps = +1.62 -> sum = +0.32;
    #   Let x_phi = -0.58, x_mu = +0.26 -> sum = -0.32!
    #   Wait: check outer symmetry! Look at the sketch:
    #     Left outer chain: 0 -> alpha -> rho -> omega -> 1
    #     Right outer chain: 0 -> eps -> sigma -> beta -> 1
    #     For left & right outer silhouettes to be balanced AND delta/gamma cleanly separated:
    #       Make delta and gamma separated BOTH horizontally AND vertically!
    b4 = [
        np.array([-1.28, 0.84]),  # bit 3 (8): alpha
        np.array([-0.54, 0.90]),  # bit 2 (4): varphi
        np.array([+0.28, 0.72]),  # bit 1 (2): mu
        np.array([+1.54, 0.96]),  # bit 0 (1): eps
    ]
    # Wait: let's check symmetric y for outer chains while separating delta & gamma cleanly:
    # Let x_a + x_phi + x_mu + x_eps = 0:
    #   x_a = -1.32, x_phi = -0.58, x_mu = +0.32, x_eps = +1.58 (sum = 0.00!)
    #   y_a = 0.92,  y_phi = 0.78,  y_mu = 0.84,  y_eps = 0.88  (sum = 3.42)
    # Check Rank 2:
    #   rho   (a+phi) = (-1.90, 1.70) [far left]
    #   tau   (a+mu)  = (-1.00, 1.76) [mid-left]
    #   delta (phi+mu)= (-0.26, 1.62) [center-left, slightly lower]
    #   gamma (a+eps) = (+0.26, 1.80) [center-right, slightly higher -> huge distance 0.55!]
    #   theta (phi+eps)=(+1.00, 1.66) [mid-right]
    #   sigma (mu+eps)= (+1.90, 1.72) [far right -> EXACT horizontal mirror of rho = -1.90!!]
    # Check Rank 3:
    #   omega (14 = -eps) = (-1.58, 2.54) [mirror of eps!]
    #   nu    (13 = -mu)  = (-0.32, 2.58) [mirror of mu!]
    #   psi   (11 = -phi) = (+0.58, 2.64) [mirror of phi!]
    #   beta  ( 7 = -a)   = (+1.32, 2.50) [mirror of alpha!]
    # OH!! THAT'S CENTRALLY SYMMETRIC AROUND (0, 1.71) FOR COMPLEMENTARY PAIRS!!
    # Let's check: (x_v + x_{~v}) = 0 and (y_v + y_{~v}) = 3.42 FOR EVERY SINGLE PAIR (v, ~v)!!
    b4 = [
        np.array([-1.32, 0.92]),  # bit 3 (8): alpha
        np.array([-0.58, 0.78]),  # bit 2 (4): varphi
        np.array([+0.32, 0.84]),  # bit 1 (2): mu
        np.array([+1.58, 0.88]),  # bit 0 (1): eps
    ]
    # Wait: verify NO vertex falls on any non-incident edge (minimum point-to-segment distance check)!
    raw4 = compute_cube_coords(b4)
    min_d = 999.0
    for u, v in cube_edges(4):
        p1, p2 = raw4[u], raw4[v]
        dv = p2 - p1
        l2 = np.dot(dv, dv)
        for w, pw in raw4.items():
            if w in (u, v):
                continue
            t = max(0.0, min(1.0, np.dot(pw - p1, dv) / l2))
            d = np.linalg.norm(pw - (p1 + t * dv))
            if d < min_d:
                min_d = d
    print(f"A_4 minimum vertex-to-nonincident-edge clearance: {min_d:.4f}")

    lbl4 = {
        0:  r"$0$",
        8:  r"$\alpha$",
        4:  r"$\varphi$",
        2:  r"$\mu$",
        1:  r"$\varepsilon$",
        12: r"$\rho$",
        10: r"$\tau$",
        6:  r"$\delta$",
        9:  r"$\gamma$",
        5:  r"$\theta$",
        3:  r"$\sigma$",
        14: r"$\omega$",
        13: r"$\nu$",
        11: r"$\psi$",
        7:  r"$\beta$",
        15: r"$1$",
    }
    off4 = {
        0:  (0.0, -0.22, "center", "top"),
        8:  (-0.18, -0.08, "right", "top"),
        4:  (-0.16, +0.04, "right", "center"),
        2:  (+0.16, -0.10, "left", "top"),
        1:  (+0.18, -0.08, "left", "top"),
        12: (-0.18, 0.0, "right", "center"),
        10: (-0.17, +0.02, "right", "center"),
        6:  (-0.14, -0.14, "right", "top"),
        9:  (+0.15, +0.10, "left", "bottom"),
        5:  (+0.16, -0.10, "left", "top"),
        3:  (+0.18, 0.0, "left", "center"),
        14: (-0.18, +0.08, "right", "bottom"),
        13: (-0.15, +0.12, "right", "bottom"),
        11: (-0.15, +0.06, "right", "bottom"),
        7:  (+0.18, +0.08, "left", "bottom"),
        15: (0.0, +0.22, "center", "bottom"),
    }

    # Draw all 4 cubes horizontally in progression (matching the hand-drawn sketch!)
    draw_cube(ax, 1, b1, lbl1, off1, x_offset=0.6,  y_scale=2.0, node_colors=col1,
              title_str=r"$A_1\;(n=1)$", edge_lw=1.6, node_size=62)
    draw_cube(ax, 2, b2, lbl2, off2, x_offset=2.6,  y_scale=2.3, node_colors=col2,
              title_str=r"$A_2\;(n=2)$", edge_lw=1.5, node_size=62)
    draw_cube(ax, 3, b3, lbl3, off3, x_offset=5.6,  y_scale=3.1, node_colors=col3,
              title_str=r"$A_3\;(n=3)$", edge_lw=1.4, node_size=62)
    draw_cube(ax, 4, b4, lbl4, off4, x_offset=10.0, y_scale=4.0, node_colors=None,
              title_str=r"$A_4\;(n=4)$", edge_lw=1.35, node_size=54)

    ax.set_aspect("equal")
    ax.set_xlim(-0.3, 13.0)
    ax.set_ylim(-0.95, 4.55)
    ax.axis("off")

    fig.tight_layout(pad=0.25)
    pdf_path = os.path.join(OUT_DIR, "fig_hypercubes_a1_a4.pdf")
    png_path = os.path.join(OUT_DIR, "fig_hypercubes_a1_a4.png")
    fig.savefig(pdf_path, bbox_inches="tight")
    fig.savefig(png_path, dpi=300, bbox_inches="tight")
    plt.close(fig)
    print(f"Saved {pdf_path}")
    print(f"Saved {png_path}")


if __name__ == "__main__":
    main()
