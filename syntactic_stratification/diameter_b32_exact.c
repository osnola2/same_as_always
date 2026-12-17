/*
 * Exact 1D Diameter Prover for B_32 = mu^1 U tau^2 over ALL 2^32 binary S5 functions!
 *
 * Improvements over diameter_b32_1d.c:
 *   1. Skips slow k>=3 XOR-pull at c=16 (only fast k=0..2 prefill before exact forward pass).
 *   2. Checkpoints BS[14], BS[15], BS[16] (256 MB each) to disk so c<=16 never needs recomputing.
 *   3. At c=17, runs Unary(Delta(16)) + EXACT XOR-pull starting from k=0 (p,q against 92.85%-full BS[16]!)
 *      all the way through k=7, printing exact remaining survivors after each k.
 *   4. Saves any remaining c=17 survivors to disk and immediately runs exact c=18 XOR-pull
 *      (k=0..7, including k=1 against 92.85%-full BS[16]!) to prove diam <= 18 (or diam == 17!).
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>
#include "s5_tables.h"

#define HALF_WORDS (1ULL << 25) /* 2^31 bits = 256 MB */
#define MAX_C 20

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

static inline uint32_t sigma32(uint32_t oct) {
    uint32_t f0 = SWAP4[oct & 0xF];
    uint32_t f1 = SWAP4[(oct >> 8) & 0xF];
    uint32_t f2 = SWAP4[(oct >> 4) & 0xF];
    uint32_t f3 = SWAP4[(oct >> 12) & 0xF];
    uint32_t f4 = SWAP4[(oct >> 20) & 0xF];
    uint32_t f5 = SWAP4[(oct >> 16) & 0xF];
    uint32_t f6 = SWAP4[(oct >> 24) & 0xF];
    uint32_t f7 = SWAP4[(oct >> 28) & 0xF];
    return f0 | (f1 << 4) | (f2 << 8) | (f3 << 12) |
           (f4 << 16) | (f5 << 20) | (f6 << 24) | (f7 << 28);
}

static inline void bs_set_half(uint64_t *bs, uint32_t v) {
    uint32_t c = (v & 0x80000000U) ? ~v : v;
    uint64_t idx = (uint64_t)c >> 6;
    uint64_t mask = 1ULL << (c & 63U);
    if (!(__atomic_load_n(&bs[idx], __ATOMIC_RELAXED) & mask)) {
        __atomic_fetch_or(&bs[idx], mask, __ATOMIC_RELAXED);
    }
}

static inline int bs_test_half(const uint64_t *bs, uint32_t c31) {
    return (bs[(uint64_t)c31 >> 6] >> (c31 & 63U)) & 1ULL;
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

typedef struct {
    uint32_t *data;
    size_t len;
} Arr;

static void apply_unary_half_sym(uint64_t *bs, const Arr *in) {
    size_t N = in->len;
    const uint32_t *arr = in->data;
    #pragma omp parallel for schedule(static)
    for (size_t i = 0; i < N; i++) {
        uint32_t a = arr[i];
        if (a > sigma32(a)) continue;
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

static void apply_binary_half_sym(uint64_t *bs, const Arr *L1, const Arr *L2, int same_layer) {
    size_t N1 = L1->len, N2 = L2->len;
    if (N1 == 0 || N2 == 0) return;
    const uint32_t *A = L1->data, *B = L2->data;

    bs_set_half(bs, 0U);
    if (same_layer) {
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
    } else {
        const uint32_t *OUTER = (N1 >= N2) ? A : B;
        const uint32_t *INNER = (N1 >= N2) ? B : A;
        size_t NO = (N1 >= N2) ? N1 : N2;
        size_t NI = (N1 >= N2) ? N2 : N1;
        #pragma omp parallel for schedule(dynamic, 32)
        for (size_t i = 0; i < NO; i++) {
            uint32_t a = OUTER[i];
            if (a > sigma32(a)) continue;
            uint32_t na = ~a;
            const size_t PF = 8;
            for (size_t j = 0; j < NI; j++) {
                if (j + PF < NI) {
                    uint32_t bp = INNER[j + PF], nbp = ~bp;
                    uint32_t p0 = canon31(na & nbp), p1 = canon31(na & bp);
                    uint32_t p2 = canon31(a & nbp),  p3 = canon31(a & bp), p4 = canon31(a ^ bp);
                    __builtin_prefetch(&bs[(uint64_t)p0 >> 6], 1, 0);
                    __builtin_prefetch(&bs[(uint64_t)p1 >> 6], 1, 0);
                    __builtin_prefetch(&bs[(uint64_t)p2 >> 6], 1, 0);
                    __builtin_prefetch(&bs[(uint64_t)p3 >> 6], 1, 0);
                    __builtin_prefetch(&bs[(uint64_t)p4 >> 6], 1, 0);
                }
                uint32_t b = INNER[j], nb = ~b;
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

/* Single-k exact XOR-pull step: tests t ^ a in SNAP_BS[c - 1 - k] for a in deltas[k] */
static uint64_t xor_pull_step_k(uint64_t *NEW_BS, const uint64_t *CUM_BS,
                                const Arr *dk, const uint64_t *bs2) {
    uint64_t survivors = 0;
    const uint32_t *D = dk->data;
    size_t nd = dk->len;
    #pragma omp parallel for reduction(+:survivors) schedule(dynamic, 1024)
    for (uint64_t w = 0; w < HALF_WORDS; w++) {
        uint64_t uncov = ~(CUM_BS[w] | NEW_BS[w]);
        if (!uncov) continue;
        uint32_t base = (uint32_t)(w << 6);
        uint64_t newly_found = 0;
        while (uncov) {
            int tz = __builtin_ctzll(uncov);
            uint64_t m = 1ULL << tz;
            uint32_t t = base | (uint32_t)tz;
            if (t <= sigma32(t)) {
                int hit = 0;
                for (size_t i = 0; i < nd; i++) {
                    if (bs_test_half(bs2, canon31(t ^ D[i]))) {
                        hit = 1;
                        break;
                    }
                }
                if (hit) {
                    newly_found |= m;
                } else {
                    survivors += (t == sigma32(t)) ? 1ULL : 2ULL;
                }
            }
            uncov &= uncov - 1;
        }
        if (newly_found) {
            __atomic_fetch_or(&NEW_BS[w], newly_found, __ATOMIC_RELAXED);
        }
    }
    mirror_sigma_half_bs(NEW_BS);
    return survivors;
}

static void save_bs_file(const char *path, const uint64_t *bs) {
    FILE *fp = fopen(path, "wb");
    if (!fp) { fprintf(stderr, "Warning: could not open %s for writing\n", path); return; }
    fwrite(bs, sizeof(uint64_t), HALF_WORDS, fp);
    fclose(fp);
    printf("  [checkpoint] Saved %s (256 MB)\n", path);
    fflush(stdout);
}

int main(int argc, char **argv) {
    const char *out_dir = (argc > 1) ? argv[1] : ".";
    double t0 = omp_get_wtime();
    printf("=== Exact 1D Diameter Prover for B_32 = mu^1 U tau^2 (OpenMP threads=%d) ===\n",
           omp_get_max_threads());
    fflush(stdout);

    uint64_t *NEW_BS = (uint64_t *)calloc(HALF_WORDS, sizeof(uint64_t));
    uint64_t *CUM_BS = (uint64_t *)calloc(HALF_WORDS, sizeof(uint64_t));
    uint64_t *SNAP_BS[MAX_C];
    memset(SNAP_BS, 0, sizeof(SNAP_BS));

    Arr deltas[MAX_C];
    memset(deltas, 0, sizeof(deltas));

    deltas[0].data = (uint32_t *)malloc(2 * sizeof(uint32_t));
    deltas[0].data[0] = canon31(0xCCCCCCCCU); /* 0x33333333 */
    deltas[0].data[1] = canon31(0xAAAAAAAAU); /* 0x55555555 */
    deltas[0].len = 2;

    uint64_t cum_ops = 0, cum_shef = 0, cum_comm = 0;

    for (int c = 1; c <= 18; c++) {
        double tc = omp_get_wtime();

        /* 1. Unary from Delta(c-1) (when stored) */
        if (deltas[c - 1].len > 0) {
            apply_unary_half_sym(NEW_BS, &deltas[c - 1]);
        }

        int is_exact_layer = 0;
        if (c <= 15) {
            for (int c1 = 0; c1 <= (c - 1) / 2; c1++) {
                int c2 = c - 1 - c1;
                if (deltas[c1].len == 0 || deltas[c2].len == 0) continue;
                apply_binary_half_sym(NEW_BS, &deltas[c1], &deltas[c2], (c1 == c2));
            }
            mirror_sigma_half_bs(NEW_BS);
            is_exact_layer = 1;
        } else if (c == 16) {
            /* Fast pre-seed NEW_BS with CUM_BS + cheap k=0..2 XOR-pull (~20s) to avoid atomic contention */
            mirror_sigma_half_bs(NEW_BS);
            for (int k = 0; k <= 2; k++) {
                int c2 = c - 1 - k;
                if (SNAP_BS[c2]) {
                    double tk = omp_get_wtime();
                    uint64_t s = xor_pull_step_k(NEW_BS, CUM_BS, &deltas[k], SNAP_BS[c2]);
                    printf("  [c=16 prefill k=%d vs BS[%2d]] surv=%llu half-ops (%.2fs)\n",
                           k, c2, (unsigned long long)s, omp_get_wtime() - tk);
                    fflush(stdout);
                }
            }
            #pragma omp parallel for schedule(static)
            for (uint64_t w = 0; w < HALF_WORDS; w++) NEW_BS[w] |= CUM_BS[w];

            double tf = omp_get_wtime();
            for (int c1 = 0; c1 <= (c - 1) / 2; c1++) {
                int c2 = c - 1 - c1;
                if (deltas[c1].len == 0 || deltas[c2].len == 0) continue;
                double tp = omp_get_wtime();
                apply_binary_half_sym(NEW_BS, &deltas[c1], &deltas[c2], (c1 == c2));
                printf("    pair (%2d,%2d) done in %.2fs\n", c1, c2, omp_get_wtime() - tp);
                fflush(stdout);
            }
            mirror_sigma_half_bs(NEW_BS);
            printf("  [c=16] Exact full forward pass completed in %.2fs\n", omp_get_wtime() - tf);
            fflush(stdout);
            is_exact_layer = 1;
        } else {
            /* c == 17 or c == 18: Run exact XOR-pull step-by-step from k = 0 .. 7! */
            mirror_sigma_half_bs(NEW_BS);
            uint64_t surv = 0;
            for (int k = 0; k <= 7; k++) {
                int c2 = c - 1 - k;
                if (c2 < 0 || !SNAP_BS[c2]) continue;
                double tk = omp_get_wtime();
                surv = xor_pull_step_k(NEW_BS, CUM_BS, &deltas[k], SNAP_BS[c2]);
                printf("  [c=%2d XOR-pull k=%d (|D|=%zu) vs BS[%2d]] remaining=%llu half-ops (%llu full)  (%.2fs)\n",
                       c, k, deltas[k].len, c2,
                       (unsigned long long)surv, (unsigned long long)(2ULL * surv),
                       omp_get_wtime() - tk);
                fflush(stdout);
                if (surv == 0) break;
            }
            is_exact_layer = (surv == 0) ? 1 : 0;
        }

        /* Extract Delta(c) = NEW_BS & ~CUM_BS, update CUM_BS */
        int nthreads = omp_get_max_threads();
        uint64_t d_half = 0, d_shef = 0, d_comm = 0;
        uint64_t *t_cnt = (uint64_t *)calloc((size_t)nthreads, sizeof(uint64_t));
        #pragma omp parallel
        {
            int tid = omp_get_thread_num();
            uint64_t lc = 0;
            #pragma omp for schedule(static)
            for (uint64_t w = 0; w < HALF_WORDS; w++) {
                uint64_t db = NEW_BS[w] & ~CUM_BS[w];
                NEW_BS[w] = db;
                if (db) lc += (uint64_t)__builtin_popcountll(db);
            }
            t_cnt[tid] = lc;
        }
        uint64_t *t_off = (uint64_t *)calloc((size_t)nthreads, sizeof(uint64_t));
        for (int t = 0; t < nthreads; t++) { t_off[t] = d_half; d_half += t_cnt[t]; }

        /* Keep deltas[0..16] (at c=16 we only need deltas[16] for unary at c=17, and we can free deltas[8..15] first!) */
        if (c == 16) {
            for (int f = 8; f <= 15; f++) { free(deltas[f].data); deltas[f].data = NULL; deltas[f].len = 0; }
        }
        int keep_delta = (c <= 16);
        uint32_t *out = NULL;
        if (keep_delta && d_half > 0) {
            out = (uint32_t *)malloc((size_t)d_half * sizeof(uint32_t));
            if (!out) { fprintf(stderr, "OOM allocating %llu uint32 for Delta(%d)!\n", (unsigned long long)d_half, c); exit(1); }
        }

        #pragma omp parallel reduction(+:d_shef,d_comm)
        {
            int tid = omp_get_thread_num();
            uint64_t pos = t_off[tid];
            #pragma omp for schedule(static)
            for (uint64_t w = 0; w < HALF_WORDS; w++) {
                uint64_t db = NEW_BS[w];
                if (!db) continue;
                NEW_BS[w] = 0;
                CUM_BS[w] |= db;
                uint32_t base = (uint32_t)(w << 6);
                while (db) {
                    int tz = __builtin_ctzll(db);
                    uint32_t oct = base | (uint32_t)tz;
                    uint32_t noct = ~oct;
                    if (out) out[pos++] = oct;
                    if (is_sheffer_u32(oct)) {
                        d_shef++;
                        if (sigma32(oct) == oct) d_comm++;
                    }
                    if (is_sheffer_u32(noct)) {
                        d_shef++;
                        if (sigma32(noct) == noct) d_comm++;
                    }
                    db &= db - 1;
                }
            }
        }
        free(t_cnt); free(t_off);
        deltas[c].data = out;
        deltas[c].len = keep_delta ? (size_t)d_half : 0;

        cum_ops  += 2ULL * d_half;
        cum_shef += d_shef;
        cum_comm += d_comm;

        uint64_t rem_ops = 4294967296ULL - cum_ops;
        printf("c=%2d | dOps=%11llu | CUM_Ops=%11llu (%8.4f%%) | CUM_Shef=%9llu (%8.4f%%) | Comm=%6llu | Uncov=%11llu  [%.2fs]%s\n",
               c, (unsigned long long)(2ULL * d_half),
               (unsigned long long)cum_ops, 100.0 * (double)cum_ops / 4294967296.0,
               (unsigned long long)cum_shef, 100.0 * (double)cum_shef / 42100768.0,
               (unsigned long long)cum_comm, (unsigned long long)rem_ops,
               omp_get_wtime() - tc,
               is_exact_layer ? "" : " [LOWER BOUND - XOR-pull]");
        fflush(stdout);

        /* Save snapshots BS[9..17] (only 256 MB each!) */
        if (c >= 9 && c <= 17 && rem_ops > 0) {
            SNAP_BS[c] = (uint64_t *)malloc(HALF_WORDS * sizeof(uint64_t));
            if (SNAP_BS[c]) memcpy(SNAP_BS[c], CUM_BS, HALF_WORDS * sizeof(uint64_t));
        }

        /* Save disk checkpoints at c=14, 15, 16 */
        if (c >= 14 && c <= 16) {
            char pbuf[512];
            snprintf(pbuf, sizeof(pbuf), "%s/bs%d.bin", out_dir, c);
            save_bs_file(pbuf, CUM_BS);
        }

        /* At c=17, if survivors remain, save them to surv17.bin and print sample octuples! */
        if (c == 17 && rem_ops > 0) {
            char pbuf[512];
            snprintf(pbuf, sizeof(pbuf), "%s/surv17.bin", out_dir);
            FILE *fp = fopen(pbuf, "wb");
            int shown = 0;
            uint64_t saved = 0;
            for (uint64_t w = 0; w < HALF_WORDS; w++) {
                uint64_t uncov = ~CUM_BS[w];
                if (!uncov) continue;
                uint32_t base = (uint32_t)(w << 6);
                while (uncov) {
                    int tz = __builtin_ctzll(uncov);
                    uint32_t oct = base | (uint32_t)tz;
                    if (fp) fwrite(&oct, sizeof(uint32_t), 1, fp);
                    saved++;
                    if (shown < 16) {
                        printf("  [c=17 surv #%d] 0x%08X (shef=%d, sym=%d) / 0x%08X (shef=%d, sym=%d)\n",
                               shown + 1, oct, is_sheffer_u32(oct), sigma32(oct) == oct,
                               ~oct, is_sheffer_u32(~oct), sigma32(~oct) == ~oct);
                        shown++;
                    }
                    uncov &= uncov - 1;
                }
            }
            if (fp) fclose(fp);
            printf("  [checkpoint] Saved %llu c=17 surviving half-ops to %s\n", (unsigned long long)saved, pbuf);
            fflush(stdout);
        }

        if (rem_ops == 0) {
            printf("\n*** 100.000000%% PROVED!! EVERY SINGLE ONE OF ALL 4,294,967,296 BINARY S5 FUNCTIONS IS COVERED BY c <= %d!! ***\n", c);
            fflush(stdout);
            break;
        }
    }

    printf("\nTOTAL WALL TIME: %.2fs\n", omp_get_wtime() - t0);
    for (int c = 0; c < MAX_C; c++) { free(deltas[c].data); free(SNAP_BS[c]); }
    free(NEW_BS); free(CUM_BS);
    return 0;
}
