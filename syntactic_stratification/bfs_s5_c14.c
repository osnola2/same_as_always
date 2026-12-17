/*
 * Accelerated Exact OpenMP C 2D (c, v) syntactic stratification solver for S5
 * up to c = 14+!
 *
 * For B_32 = mu^1 U tau^2, exploits THREE 100% exact algebraic symmetries:
 *   1. Strict nesting L(c-1, v) subseteq L(c, v) (since id in mu^1):
 *      only frontier sets Delta(c, v) = L(c, v) \ L(c-1, v) need to be composed.
 *   2. Exact outer-negation closure (a in L(c,v) <=> ~a in L(c,v) for c >= 1):
 *      canonical half-representatives (MSB == 0) in 256 MB half-bitsets
 *      (4x fewer pairs, 2x fewer bitset writes, 2x less RAM).
 *   3. Exact p <-> q swap involution sigma32(a) (fixes bit 31, commutes with
 *      tau^2 and mu^1): for non-same-layer binary pairs and unary ops, only
 *      outer elements with a <= sigma32(a) are scanned, followed by one fast
 *      mirror pass over NEW_BS (another 2x exact speedup!).
 *
 * Usage: bfs_s5_c14.exe [max_c] [mode: verify|all|b32only]
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>
#include "s5_tables.h"

#define FULL_WORDS (1ULL << 26) /* 2^32 bits = 512 MB */
#define HALF_WORDS (1ULL << 25) /* 2^31 bits = 256 MB (MSB == 0) */
#define MAX_DIM 20

static uint64_t *BS_A = NULL;
static uint64_t *BS_B = NULL;

static const uint32_t PROF_MASKS[15] = {
    (1U  << 0),  (14U << 0),
    (2U  << 4),  (13U << 4),
    (4U  << 8),  (11U << 8),
    (8U  << 12), (7U  << 12),
    (3U  << 16), (12U << 16),
    (5U  << 20), (10U << 20),
    (9U  << 24), (6U  << 24),
    (15U << 28)
};

static const uint8_t SWAP4[16] = {
    0, 1, 4, 5, 2, 3, 6, 7, 8, 9, 12, 13, 10, 11, 14, 15
};
static const uint8_t POP4[16] = {
    0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3, 2, 3, 3, 4
};

static inline uint32_t canon31(uint32_t v) {
    return (v & 0x80000000U) ? ~v : v;
}

/* Exact p <-> q swap on 32-bit Moody octuple (bit 31 is invariant!) */
static inline uint32_t sigma32(uint32_t oct) {
    uint32_t f0 = SWAP4[oct & 0xF];
    uint32_t f1 = SWAP4[(oct >> 8) & 0xF];   /* old f2 */
    uint32_t f2 = SWAP4[(oct >> 4) & 0xF];   /* old f1 */
    uint32_t f3 = SWAP4[(oct >> 12) & 0xF];
    uint32_t f4 = SWAP4[(oct >> 20) & 0xF];  /* old f5 */
    uint32_t f5 = SWAP4[(oct >> 16) & 0xF];  /* old f4 */
    uint32_t f6 = SWAP4[(oct >> 24) & 0xF];
    uint32_t f7 = SWAP4[(oct >> 28) & 0xF];
    return f0 | (f1 << 4) | (f2 << 8) | (f3 << 12) |
           (f4 << 16) | (f5 << 20) | (f6 << 24) | (f7 << 28);
}

static inline void bs_set_full(uint64_t *bs, uint32_t v) {
    uint64_t idx = (uint64_t)v >> 6;
    uint64_t mask = 1ULL << (v & 63U);
    if (!(__atomic_load_n(&bs[idx], __ATOMIC_RELAXED) & mask)) {
        __atomic_fetch_or(&bs[idx], mask, __ATOMIC_RELAXED);
    }
}

static inline void bs_set_half(uint64_t *bs, uint32_t v) {
    uint32_t c = (v & 0x80000000U) ? ~v : v;
    uint64_t idx = (uint64_t)c >> 6;
    uint64_t mask = 1ULL << (c & 63U);
    if (!(__atomic_load_n(&bs[idx], __ATOMIC_RELAXED) & mask)) {
        __atomic_fetch_or(&bs[idx], mask, __ATOMIC_RELAXED);
    }
}

static inline int is_sheffer_u32(uint32_t oct) {
    uint8_t f0 = oct & 0xF;
    uint8_t f1 = (oct >> 4) & 0xF;
    uint8_t f2 = (oct >> 8) & 0xF;
    uint8_t f3 = (oct >> 12) & 0xF;
    uint8_t f7 = (oct >> 28) & 0xF;
    uint8_t a1 = (f0 & 1) | (f1 & 2) | (f2 & 4) | (f3 & 8);
    if (a1 != 1 && a1 != 7) return 0;
    if ((POP4[f7] & 1) == 0) return 0;

    uint8_t f4 = (oct >> 16) & 0xF;
    uint8_t f5 = (oct >> 20) & 0xF;
    uint8_t f6 = (oct >> 24) & 0xF;
    int core = (a1 == 7) ? 1 : 0;
    if (!A2_OK[(core << 12) | (f4 << 8) | (f5 << 4) | f6]) return 0;

    uint8_t fs[7] = {f0, f1, f2, f3, f4, f5, f6};

    {
        int pres = 1;
        for (int i = 0; i < R20_NROWS && pres; i++) {
            uint8_t x = R20_ROWS[i][0];
            for (int j = 0; j < R20_NROWS; j++) {
                uint8_t y = R20_ROWS[j][0];
                if (!R20_MEM[TAU3[fs[SLOT3[x][y]]][x][y]]) { pres = 0; break; }
            }
        }
        if (pres) return 0;
    }
    {
        int pres = 1;
        for (int i = 0; i < R21_NROWS && pres; i++) {
            uint8_t x0 = R21_ROWS[i][0], x1 = R21_ROWS[i][1];
            for (int j = 0; j < R21_NROWS; j++) {
                uint8_t y0 = R21_ROWS[j][0], y1 = R21_ROWS[j][1];
                uint8_t o0 = TAU3[fs[SLOT3[x0][y0]]][x0][y0];
                uint8_t o1 = TAU3[fs[SLOT3[x1][y1]]][x1][y1];
                if (!R21_MEM[(o0 << 3) | o1]) { pres = 0; break; }
            }
        }
        if (pres) return 0;
    }
    {
        int pres = 1;
        for (int i = 0; i < R22_NROWS && pres; i++) {
            uint8_t x0 = R22_ROWS[i][0], x1 = R22_ROWS[i][1];
            for (int j = 0; j < R22_NROWS; j++) {
                uint8_t y0 = R22_ROWS[j][0], y1 = R22_ROWS[j][1];
                uint8_t o0 = TAU3[fs[SLOT3[x0][y0]]][x0][y0];
                uint8_t o1 = TAU3[fs[SLOT3[x1][y1]]][x1][y1];
                if (!R22_MEM[(o0 << 3) | o1]) { pres = 0; break; }
            }
        }
        if (pres) return 0;
    }
    {
        int pres = 1;
        for (int i = 0; i < R23_NROWS && pres; i++) {
            uint8_t x0 = R23_ROWS[i][0], x1 = R23_ROWS[i][1];
            for (int j = 0; j < R23_NROWS; j++) {
                uint8_t y0 = R23_ROWS[j][0], y1 = R23_ROWS[j][1];
                uint8_t o0 = TAU3[fs[SLOT3[x0][y0]]][x0][y0];
                uint8_t o1 = TAU3[fs[SLOT3[x1][y1]]][x1][y1];
                if (!R23_MEM[(o0 << 3) | o1]) { pres = 0; break; }
            }
        }
        if (pres) return 0;
    }
    return 1;
}

static inline int is_sym_u32(uint32_t oct) {
    return sigma32(oct) == oct;
}

typedef struct {
    uint32_t *data;
    size_t len;
} Arr;

/* ============================================================================
 * FAST HALF-BITSET + DELTA-FRONTIER + SIGMA-SYMMETRY ENGINE FOR B_32
 * ============================================================================ */

static void b32_apply_unary_half_sym(uint64_t *bs, const Arr *in) {
    size_t N = in->len;
    const uint32_t *arr = in->data;
    #pragma omp parallel for schedule(static)
    for (size_t i = 0; i < N; i++) {
        uint32_t a = arr[i];
        if (a > sigma32(a)) continue; /* mirror pass recovers sigma32(U(a)) */
        uint32_t z_mask = 0, o_mask = 0;
        for (int p = 0; p < 15; p++) {
            uint32_t pm = PROF_MASKS[p];
            uint32_t ap = a & pm;
            if (ap == 0) z_mask |= pm;
            else if (ap == pm) o_mask |= pm;
        }
        uint32_t c_mask = ~(z_mask | o_mask);
        uint32_t c_neg = c_mask & (~a);
        uint32_t c_pos = c_mask & a;
        bs_set_half(bs, 0U);
        bs_set_half(bs, z_mask);
        bs_set_half(bs, c_neg);
        bs_set_half(bs, z_mask | c_neg);
        bs_set_half(bs, c_pos);
        bs_set_half(bs, z_mask | c_pos);
        bs_set_half(bs, c_mask);
        bs_set_half(bs, z_mask | c_mask);
    }
}

static void b32_apply_binary_half_sym(uint64_t *bs, const Arr *L1, const Arr *L2, int same_layer) {
    size_t N1 = L1->len, N2 = L2->len;
    if (N1 == 0 || N2 == 0) return;
    const uint32_t *A = L1->data, *B = L2->data;

    bs_set_half(bs, 0U);
    #pragma omp parallel for schedule(static)
    for (size_t i = 0; i < N1; i++) {
        uint32_t a = A[i];
        if (a <= sigma32(a)) bs_set_half(bs, a);
    }
    if (!same_layer) {
        #pragma omp parallel for schedule(static)
        for (size_t j = 0; j < N2; j++) {
            uint32_t b = B[j];
            if (b <= sigma32(b)) bs_set_half(bs, b);
        }
    }

    if (same_layer) {
        /* For unordered pair {a, b} in A x A, cover one representative per sigma-orbit:
         * if a < sigma(a), pair with all b in A where b >= a and b <= sigma(a)? No: simpler & 100% exact:
         * Every unordered pair {a, b} has min(a, b, sigma(a), sigma(b)) achieved by some element x with x <= sigma(x)!
         * So iterate outer i over a <= sigma(a), and inner j over ALL b with (b >= a) and (sigma(b) >= a)!
         * Wait: verify! Let m = min(a, b, sigma(a), sigma(b)). Clearly m <= sigma(m), and whichever of {a, b} or
         * {sigma(a), sigma(b)} achieves m has first element m and second element y satisfying y >= m AND sigma(y) >= m!
         * That gives an EXACT 2x reduction on same_layer too! */
        #pragma omp parallel for schedule(dynamic, 32)
        for (size_t i = 0; i < N1; i++) {
            uint32_t a = A[i];
            if (a > sigma32(a)) continue;
            uint32_t na = ~a;
            for (size_t j = i; j < N1; j++) {
                uint32_t b = A[j];
                if (sigma32(b) < a) continue;
                uint32_t nb = ~b;
                bs_set_half(bs, na & nb);
                bs_set_half(bs, na & b);
                bs_set_half(bs, a & nb);
                bs_set_half(bs, a & b);
                bs_set_half(bs, a ^ b);
            }
        }
    } else if (N1 >= N2) {
        #pragma omp parallel for schedule(dynamic, 32)
        for (size_t i = 0; i < N1; i++) {
            uint32_t a = A[i];
            if (a > sigma32(a)) continue;
            uint32_t na = ~a;
            for (size_t j = 0; j < N2; j++) {
                uint32_t b = B[j], nb = ~b;
                bs_set_half(bs, na & nb);
                bs_set_half(bs, na & b);
                bs_set_half(bs, a & nb);
                bs_set_half(bs, a & b);
                bs_set_half(bs, a ^ b);
            }
        }
    } else {
        #pragma omp parallel for schedule(dynamic, 32)
        for (size_t j = 0; j < N2; j++) {
            uint32_t b = B[j];
            if (b > sigma32(b)) continue;
            uint32_t nb = ~b;
            for (size_t i = 0; i < N1; i++) {
                uint32_t a = A[i], na = ~a;
                bs_set_half(bs, na & nb);
                bs_set_half(bs, na & b);
                bs_set_half(bs, a & nb);
                bs_set_half(bs, a & b);
                bs_set_half(bs, a ^ b);
            }
        }
    }
}

static void mirror_sigma_half_bs(uint64_t *bs) {
    /* Close half-bitset under sigma32: if x in bs, also set sigma32(x) in bs.
     * To avoid read-write races on bs, only need to copy bits where x != sigma32(x).
     * Because atomic_fetch_or only SETS bits (monotone) and sigma32 is an involution,
     * reading a newly set mirror bit and mirroring it back is idempotent and harmless! */
    #pragma omp parallel for schedule(static)
    for (uint64_t w = 0; w < HALF_WORDS; w++) {
        uint64_t bits = __atomic_load_n(&bs[w], __ATOMIC_RELAXED);
        if (!bits) continue;
        uint32_t base = (uint32_t)(w << 6);
        while (bits) {
            int tz = __builtin_ctzll(bits);
            uint32_t oct = base | (uint32_t)tz;
            uint32_t s = sigma32(oct);
            if (s != oct) {
                uint64_t idx = (uint64_t)s >> 6;
                uint64_t m = 1ULL << (s & 63U);
                if (!(__atomic_load_n(&bs[idx], __ATOMIC_RELAXED) & m)) {
                    __atomic_fetch_or(&bs[idx], m, __ATOMIC_RELAXED);
                }
            }
            bits &= bits - 1;
        }
    }
}

static void run_b32_fast(int max_c, int report_from_c) {
    printf("\n=== B_32 = U_16 U B_16 [FAST half-BS + Delta + sigma-sym] (c <= %d, OpenMP threads=%d) ===\n",
           max_c, omp_get_max_threads());
    fflush(stdout);

    uint64_t *NEW_BS = BS_A;
    uint64_t *OLD_BS = BS_A + HALF_WORDS;
    uint64_t *CUM_BS = BS_B;

    memset(NEW_BS, 0, HALF_WORDS * sizeof(uint64_t));
    memset(OLD_BS, 0, HALF_WORDS * sizeof(uint64_t));
    memset(CUM_BS, 0, HALF_WORDS * sizeof(uint64_t));

    Arr deltas[MAX_DIM][MAX_DIM];
    memset(deltas, 0, sizeof(deltas));

    uint64_t col_ops[MAX_DIM]  = {0};
    uint64_t col_shef[MAX_DIM] = {0};
    uint64_t col_comm[MAX_DIM] = {0};

    /* Sorted canonical half-reps of q (0x33333333) and p (0x55555555) */
    deltas[0][1].data = (uint32_t *)malloc(2 * sizeof(uint32_t));
    deltas[0][1].data[0] = canon31(0xCCCCCCCCU); /* 0x33333333 < 0x55555555 */
    deltas[0][1].data[1] = canon31(0xAAAAAAAAU);
    deltas[0][1].len = 2;

    uint64_t cum_ops = 0, cum_shef = 0, cum_comm = 0;

    for (int c = 1; c <= max_c; c++) {
        double tc = omp_get_wtime();
        for (int v = 1; v <= c + 1; v++) {
            double tv = omp_get_wtime();

            if (c >= 2) {
                for (int prev_c = 1; prev_c < c; prev_c++) {
                    size_t n = deltas[prev_c][v].len;
                    const uint32_t *d = deltas[prev_c][v].data;
                    if (n == 0) continue;
                    #pragma omp parallel for schedule(static)
                    for (size_t i = 0; i < n; i++) {
                        uint32_t x = d[i];
                        uint64_t idx = (uint64_t)x >> 6;
                        uint64_t mask = 1ULL << (x & 63U);
                        __atomic_fetch_or(&OLD_BS[idx], mask, __ATOMIC_RELAXED);
                    }
                }
            }

            if (deltas[c - 1][v].len > 0) {
                b32_apply_unary_half_sym(NEW_BS, &deltas[c - 1][v]);
            }

            for (int c1 = 0; c1 < c; c1++) {
                int c2 = c - 1 - c1;
                for (int v1 = 1; v1 < v; v1++) {
                    int v2 = v - v1;
                    if (v1 > c1 + 1 || v2 > c2 + 1) continue;
                    if (deltas[c1][v1].len == 0 || deltas[c2][v2].len == 0) continue;
                    if (c1 > c2 || (c1 == c2 && v1 > v2)) continue;
                    b32_apply_binary_half_sym(NEW_BS, &deltas[c1][v1], &deltas[c2][v2], (c1 == c2 && v1 == v2));
                }
            }

            /* Close NEW_BS under sigma32 (p <-> q swap) */
            mirror_sigma_half_bs(NEW_BS);

            int keep = (c < max_c);
            int nthreads = omp_get_max_threads();
            uint64_t d_half_cnt = 0;
            uint64_t d_shef = 0, d_comm = 0;
            uint64_t new_cum_ops = 0, new_cum_shef = 0, new_cum_comm = 0;

            if (!keep) {
                #pragma omp parallel for reduction(+:d_half_cnt,d_shef,d_comm,new_cum_ops,new_cum_shef,new_cum_comm) schedule(static)
                for (uint64_t w = 0; w < HALF_WORDS; w++) {
                    uint64_t oldv = OLD_BS[w];
                    uint64_t bits = NEW_BS[w];
                    if (oldv) OLD_BS[w] = 0;
                    if (!bits) continue;
                    NEW_BS[w] = 0;
                    uint64_t delta_bits = bits & ~oldv;
                    if (!delta_bits) continue;

                    uint64_t oldc = CUM_BS[w];
                    uint64_t newly_cum = delta_bits & ~oldc;
                    if (newly_cum) CUM_BS[w] = oldc | delta_bits;

                    uint32_t base = (uint32_t)(w << 6);
                    while (delta_bits) {
                        int tz = __builtin_ctzll(delta_bits);
                        uint64_t m = 1ULL << tz;
                        uint32_t oct = base | (uint32_t)tz;
                        uint32_t noct = ~oct;
                        int is_new_cum = (newly_cum & m) != 0;
                        d_half_cnt++;
                        if (is_new_cum) new_cum_ops += 2;
                        if (is_sheffer_u32(oct)) {
                            d_shef++;
                            if (is_new_cum) new_cum_shef++;
                            if (is_sym_u32(oct)) {
                                d_comm++;
                                if (is_new_cum) new_cum_comm++;
                            }
                        }
                        if (is_sheffer_u32(noct)) {
                            d_shef++;
                            if (is_new_cum) new_cum_shef++;
                            if (is_sym_u32(noct)) {
                                d_comm++;
                                if (is_new_cum) new_cum_comm++;
                            }
                        }
                        delta_bits &= delta_bits - 1;
                    }
                }
                deltas[c][v].data = NULL;
                deltas[c][v].len = 0;
            } else {
                uint64_t *t_cnt = (uint64_t *)calloc((size_t)nthreads, sizeof(uint64_t));
                #pragma omp parallel
                {
                    int tid = omp_get_thread_num();
                    uint64_t lc = 0;
                    #pragma omp for schedule(static)
                    for (uint64_t w = 0; w < HALF_WORDS; w++) {
                        uint64_t oldv = OLD_BS[w];
                        uint64_t bits = NEW_BS[w];
                        if (oldv) OLD_BS[w] = 0;
                        if (!bits) continue;
                        uint64_t db = bits & ~oldv;
                        NEW_BS[w] = db;
                        if (db) lc += (uint64_t)__builtin_popcountll(db);
                    }
                    t_cnt[tid] = lc;
                }
                uint64_t *t_off = (uint64_t *)calloc((size_t)nthreads, sizeof(uint64_t));
                for (int t = 0; t < nthreads; t++) { t_off[t] = d_half_cnt; d_half_cnt += t_cnt[t]; }

                uint32_t *out = NULL;
                if (d_half_cnt > 0) {
                    out = (uint32_t *)malloc((size_t)d_half_cnt * sizeof(uint32_t));
                    if (!out) { fprintf(stderr, "OOM allocating %llu half-uint32!\n", (unsigned long long)d_half_cnt); exit(1); }
                }

                #pragma omp parallel reduction(+:d_shef,d_comm,new_cum_ops,new_cum_shef,new_cum_comm)
                {
                    int tid = omp_get_thread_num();
                    uint64_t pos = t_off[tid];
                    #pragma omp for schedule(static)
                    for (uint64_t w = 0; w < HALF_WORDS; w++) {
                        uint64_t delta_bits = NEW_BS[w];
                        if (!delta_bits) continue;
                        NEW_BS[w] = 0;
                        uint64_t oldc = CUM_BS[w];
                        uint64_t newly_cum = delta_bits & ~oldc;
                        if (newly_cum) CUM_BS[w] = oldc | delta_bits;

                        uint32_t base = (uint32_t)(w << 6);
                        while (delta_bits) {
                            int tz = __builtin_ctzll(delta_bits);
                            uint64_t m = 1ULL << tz;
                            uint32_t oct = base | (uint32_t)tz;
                            uint32_t noct = ~oct;
                            int is_new_cum = (newly_cum & m) != 0;
                            out[pos++] = oct;
                            if (is_new_cum) new_cum_ops += 2;
                            if (is_sheffer_u32(oct)) {
                                d_shef++;
                                if (is_new_cum) new_cum_shef++;
                                if (is_sym_u32(oct)) {
                                    d_comm++;
                                    if (is_new_cum) new_cum_comm++;
                                }
                            }
                            if (is_sheffer_u32(noct)) {
                                d_shef++;
                                if (is_new_cum) new_cum_shef++;
                                if (is_sym_u32(noct)) {
                                    d_comm++;
                                    if (is_new_cum) new_cum_comm++;
                                }
                            }
                            delta_bits &= delta_bits - 1;
                        }
                    }
                }
                free(t_cnt); free(t_off);
                deltas[c][v].data = out;
                deltas[c][v].len = (size_t)d_half_cnt;
            }

            col_ops[v]  += 2ULL * d_half_cnt;
            col_shef[v] += d_shef;
            col_comm[v] += d_comm;
            cum_ops  += new_cum_ops;
            cum_shef += new_cum_shef;
            cum_comm += new_cum_comm;

            if (c >= report_from_c && v >= 3 && v <= c) {
                printf("  (%2d, %2d) | Ops=%11llu | Shef=%9llu | Comm=%7llu | dHalf=%10llu  (%.2fs)\n",
                       c, v, (unsigned long long)col_ops[v], (unsigned long long)col_shef[v],
                       (unsigned long long)col_comm[v], (unsigned long long)d_half_cnt,
                       omp_get_wtime() - tv);
                fflush(stdout);
            }
        }
        printf("  ==> c<=%2d CUMULATIVE: Ops=%11llu (%.4f%% of 2^32) | Shef=%9llu (%.4f%% of 42.1M) | Comm=%7llu  [layer %.2fs]\n",
               c, (unsigned long long)cum_ops, 100.0 * (double)cum_ops / 4294967296.0,
               (unsigned long long)cum_shef, 100.0 * (double)cum_shef / 42100768.0,
               (unsigned long long)cum_comm, omp_get_wtime() - tc);
        fflush(stdout);
    }

    for (int c = 0; c < max_c; c++)
        for (int v = 0; v < MAX_DIM; v++)
            free(deltas[c][v].data);
}

/* ============================================================================
 * GENERAL FULL-BITSET ENGINE FOR B_3, B_3', B_7
 * ============================================================================ */

static void apply_unary_full(uint64_t *bs, const Arr *in, const uint8_t *u_list, int nu) {
    size_t N = in->len;
    const uint32_t *arr = in->data;
    #pragma omp parallel for schedule(static)
    for (size_t i = 0; i < N; i++) {
        uint32_t a = arr[i];
        uint32_t z_mask = 0, o_mask = 0;
        for (int p = 0; p < 15; p++) {
            uint32_t pm = PROF_MASKS[p];
            uint32_t ap = a & pm;
            if (ap == 0) z_mask |= pm;
            else if (ap == pm) o_mask |= pm;
        }
        uint32_t c_mask = ~(z_mask | o_mask);
        uint32_t c_neg = c_mask & (~a);
        uint32_t c_pos = c_mask & a;
        for (int k = 0; k < nu; k++) {
            uint8_t u = u_list[k];
            uint32_t out = 0;
            if (u & 1) out |= z_mask;
            if (u & 2) out |= c_neg;
            if (u & 4) out |= c_pos;
            if (u & 8) out |= o_mask;
            bs_set_full(bs, out);
        }
    }
}

static void apply_binary_gen_full(uint64_t *bs, const Arr *L1, const Arr *L2, const uint8_t *b_list, int nb_ops) {
    size_t N1 = L1->len, N2 = L2->len;
    if (N1 == 0 || N2 == 0 || nb_ops == 0) return;
    const uint32_t *A = L1->data, *B = L2->data;
    #pragma omp parallel for schedule(dynamic, 32)
    for (size_t i = 0; i < N1; i++) {
        uint32_t a = A[i], na = ~a;
        for (size_t j = 0; j < N2; j++) {
            uint32_t b = B[j], nb = ~b;
            uint32_t m00 = na & nb, m01 = na & b, m10 = a & nb, m11 = a & b;
            for (int k = 0; k < nb_ops; k++) {
                uint8_t code = b_list[k];
                uint32_t v = 0;
                if (code & 1) v |= m00;
                if (code & 2) v |= m01;
                if (code & 4) v |= m10;
                if (code & 8) v |= m11;
                bs_set_full(bs, v);
            }
        }
    }
}

static Arr extract_merge_full(uint64_t *bs, uint64_t *cum_bs, int keep_array,
                              uint64_t *out_ops, uint64_t *out_shef, uint64_t *out_comm,
                              uint64_t *new_ops, uint64_t *new_shef, uint64_t *new_comm) {
    int nthreads = omp_get_max_threads();
    uint64_t total = 0, shef = 0, comm = 0;
    uint64_t nops = 0, nshef = 0, ncomm = 0;

    if (!keep_array) {
        #pragma omp parallel for reduction(+:total,shef,comm,nops,nshef,ncomm) schedule(static)
        for (uint64_t w = 0; w < FULL_WORDS; w++) {
            uint64_t bits = bs[w];
            if (!bits) continue;
            bs[w] = 0;
            uint64_t oldc = cum_bs[w];
            uint64_t newly = bits & ~oldc;
            if (newly) cum_bs[w] = oldc | bits;
            uint32_t base = (uint32_t)(w << 6);
            while (bits) {
                int tz = __builtin_ctzll(bits);
                uint64_t m = 1ULL << tz;
                uint32_t oct = base | (uint32_t)tz;
                int is_new = (newly & m) != 0;
                total++;
                if (is_new) nops++;
                if (is_sheffer_u32(oct)) {
                    shef++;
                    if (is_new) nshef++;
                    if (is_sym_u32(oct)) {
                        comm++;
                        if (is_new) ncomm++;
                    }
                }
                bits &= bits - 1;
            }
        }
        *out_ops = total; *out_shef = shef; *out_comm = comm;
        *new_ops = nops;  *new_shef = nshef; *new_comm = ncomm;
        Arr empty = {NULL, 0};
        return empty;
    }

    uint64_t *t_cnt = (uint64_t *)calloc((size_t)nthreads, sizeof(uint64_t));
    #pragma omp parallel
    {
        int tid = omp_get_thread_num();
        uint64_t lc = 0;
        #pragma omp for schedule(static)
        for (uint64_t w = 0; w < FULL_WORDS; w++) {
            if (bs[w]) lc += (uint64_t)__builtin_popcountll(bs[w]);
        }
        t_cnt[tid] = lc;
    }
    uint64_t *t_off = (uint64_t *)calloc((size_t)nthreads, sizeof(uint64_t));
    for (int t = 0; t < nthreads; t++) { t_off[t] = total; total += t_cnt[t]; }

    uint32_t *out = (uint32_t *)malloc((size_t)total * sizeof(uint32_t));
    if (!out && total > 0) { fprintf(stderr, "OOM allocating %llu uint32!\n", (unsigned long long)total); exit(1); }

    #pragma omp parallel reduction(+:shef,comm,nops,nshef,ncomm)
    {
        int tid = omp_get_thread_num();
        uint64_t pos = t_off[tid];
        #pragma omp for schedule(static)
        for (uint64_t w = 0; w < FULL_WORDS; w++) {
            uint64_t bits = bs[w];
            if (!bits) continue;
            bs[w] = 0;
            uint64_t oldc = cum_bs[w];
            uint64_t newly = bits & ~oldc;
            if (newly) cum_bs[w] = oldc | bits;
            uint32_t base = (uint32_t)(w << 6);
            while (bits) {
                int tz = __builtin_ctzll(bits);
                uint64_t m = 1ULL << tz;
                uint32_t oct = base | (uint32_t)tz;
                int is_new = (newly & m) != 0;
                out[pos++] = oct;
                if (is_new) nops++;
                if (is_sheffer_u32(oct)) {
                    shef++;
                    if (is_new) nshef++;
                    if (is_sym_u32(oct)) {
                        comm++;
                        if (is_new) ncomm++;
                    }
                }
                bits &= bits - 1;
            }
        }
    }
    free(t_cnt); free(t_off);
    *out_ops = total; *out_shef = shef; *out_comm = comm;
    *new_ops = nops;  *new_shef = nshef; *new_comm = ncomm;
    Arr res = {out, (size_t)total};
    return res;
}

static void run_general(const char *name, const uint8_t *u_list, int nu,
                        const uint8_t *b_list, int nb_ops, int max_c, int report_from_c) {
    printf("\n=== %s (c <= %d, OpenMP threads=%d) ===\n", name, max_c, omp_get_max_threads());
    fflush(stdout);
    memset(BS_A, 0, FULL_WORDS * sizeof(uint64_t));
    memset(BS_B, 0, FULL_WORDS * sizeof(uint64_t));

    Arr layers[MAX_DIM][MAX_DIM];
    memset(layers, 0, sizeof(layers));
    layers[0][1].data = (uint32_t *)malloc(2 * sizeof(uint32_t));
    layers[0][1].data[0] = 0xAAAAAAAAU;
    layers[0][1].data[1] = 0xCCCCCCCCU;
    layers[0][1].len = 2;
    BS_B[0xAAAAAAAAULL >> 6] |= (1ULL << (0xAAAAAAAAU & 63U));
    BS_B[0xCCCCCCCCULL >> 6] |= (1ULL << (0xCCCCCCCCU & 63U));

    uint64_t cum_ops = 2, cum_shef = 0, cum_comm = 0;

    for (int c = 1; c <= max_c; c++) {
        double tc = omp_get_wtime();
        for (int v = 1; v <= c + 1; v++) {
            double tv = omp_get_wtime();
            if (layers[c - 1][v].len > 0) {
                apply_unary_full(BS_A, &layers[c - 1][v], u_list, nu);
            }
            for (int c1 = 0; c1 < c; c1++) {
                int c2 = c - 1 - c1;
                for (int v1 = 1; v1 < v; v1++) {
                    int v2 = v - v1;
                    if (v1 > c1 + 1 || v2 > c2 + 1) continue;
                    if (layers[c1][v1].len == 0 || layers[c2][v2].len == 0) continue;
                    apply_binary_gen_full(BS_A, &layers[c1][v1], &layers[c2][v2], b_list, nb_ops);
                }
            }
            uint64_t n_ops = 0, n_shef = 0, n_comm = 0;
            uint64_t new_o = 0, new_s = 0, new_cm = 0;
            int keep = (c < max_c);
            layers[c][v] = extract_merge_full(BS_A, BS_B, keep, &n_ops, &n_shef, &n_comm, &new_o, &new_s, &new_cm);
            cum_ops += new_o; cum_shef += new_s; cum_comm += new_cm;
            if (c >= report_from_c && v >= 3 && v <= c) {
                printf("  (%2d, %2d) | Ops=%11llu | Shef=%9llu | Comm=%7llu  (%.2fs)\n",
                       c, v, (unsigned long long)n_ops, (unsigned long long)n_shef,
                       (unsigned long long)n_comm, omp_get_wtime() - tv);
                fflush(stdout);
            }
        }
        printf("  ==> c<=%2d CUMULATIVE: Ops=%11llu (%.4f%% of 2^32) | Shef=%9llu (%.4f%% of 42.1M) | Comm=%7llu  [layer %.2fs]\n",
               c, (unsigned long long)cum_ops, 100.0 * (double)cum_ops / 4294967296.0,
               (unsigned long long)cum_shef, 100.0 * (double)cum_shef / 42100768.0,
               (unsigned long long)cum_comm, omp_get_wtime() - tc);
        fflush(stdout);
    }

    for (int c = 0; c < max_c; c++)
        for (int v = 0; v < MAX_DIM; v++)
            free(layers[c][v].data);
}

int main(int argc, char **argv) {
    int max_c = (argc > 1) ? atoi(argv[1]) : 12;
    const char *mode = (argc > 2) ? argv[2] : "verify";

    double t0 = omp_get_wtime();
    BS_A = (uint64_t *)calloc(FULL_WORDS, sizeof(uint64_t));
    BS_B = (uint64_t *)calloc(FULL_WORDS, sizeof(uint64_t));
    if (!BS_A || !BS_B) { fprintf(stderr, "Failed to allocate 1 GB bitsets!\n"); return 1; }

    uint8_t u3[2] = {3, 14}, b3_imp[1] = {11}, b3_and[1] = {8};
    uint8_t u7[3] = {3, 8, 14}, b7[4] = {8, 14, 11, 9};

    if (strcmp(mode, "verify") == 0) {
        run_b32_fast(max_c, max_c);
    } else if (strcmp(mode, "all") == 0) {
        run_general("B_3 = {~, ->, <>}", u3, 2, b3_imp, 1, max_c, max_c);
        run_general("B_3' = {~, &, <>}", u3, 2, b3_and, 1, max_c, max_c);
        run_general("B_7 = {~, &, |, ->, <->, [], <>}", u7, 3, b7, 4, max_c, max_c);
        run_b32_fast(max_c, max_c);
    } else {
        run_b32_fast(max_c, max_c);
    }

    printf("\nALL DONE in %.2fs!\n", omp_get_wtime() - t0);
    free(BS_A); free(BS_B);
    return 0;
}
