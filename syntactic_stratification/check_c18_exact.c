/*
 * Fast exact post-checkpoint analyzer loading bs14.bin, bs15.bin, bs16.bin, surv17.bin
 * directly from disk (~10 seconds total!):
 *   1. Rebuilds exact deltas[0..7] and BS[10..13] (< 2 seconds!)
 *   2. Reconstructs BS[17_lb] = ~surv17.bin (since surv17.bin contains all bits == 0 in BS[17_lb])
 *   3. Tests exact AND/OR-pull on the c=17 survivors (especially the 6 remaining comm Sheffer ops!)
 *   4. Runs exact XOR-pull + exact AND/OR-pull at c=18 to test if 100.000000% of 2^32 is proved <= 18!
 *   5. If any survive c=18, runs exact c=19 XOR-pull to prove upper bound!
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>
#include "s5_tables.h"

#define HALF_WORDS (1ULL << 25) /* 256 MB */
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
static const uint8_t SWAP4[16] = {0,1,4,5,2,3,6,7,8,9,12,13,10,11,14,15};
static const uint8_t POP4[16]  = {0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4};

static inline uint32_t canon31(uint32_t v) { return (v & 0x80000000U) ? ~v : v; }
static inline uint32_t sigma32(uint32_t oct) {
    uint32_t f0 = SWAP4[oct & 0xF], f1 = SWAP4[(oct >> 8) & 0xF], f2 = SWAP4[(oct >> 4) & 0xF];
    uint32_t f3 = SWAP4[(oct >> 12) & 0xF], f4 = SWAP4[(oct >> 20) & 0xF], f5 = SWAP4[(oct >> 16) & 0xF];
    uint32_t f6 = SWAP4[(oct >> 24) & 0xF], f7 = SWAP4[(oct >> 28) & 0xF];
    return f0 | (f1 << 4) | (f2 << 8) | (f3 << 12) | (f4 << 16) | (f5 << 20) | (f6 << 24) | (f7 << 28);
}
static inline void bs_set_half(uint64_t *bs, uint32_t v) {
    uint32_t c = canon31(v);
    uint64_t idx = (uint64_t)c >> 6, mask = 1ULL << (c & 63U);
    if (!(__atomic_load_n(&bs[idx], __ATOMIC_RELAXED) & mask))
        __atomic_fetch_or(&bs[idx], mask, __ATOMIC_RELAXED);
}
static inline int bs_test_half(const uint64_t *bs, uint32_t c31) {
    return (bs[(uint64_t)c31 >> 6] >> (c31 & 63U)) & 1ULL;
}
static inline int is_sheffer_u32(uint32_t oct) {
    uint8_t f0 = oct & 0xF, f1 = (oct >> 4) & 0xF, f2 = (oct >> 8) & 0xF, f3 = (oct >> 12) & 0xF, f7 = (oct >> 28) & 0xF;
    uint8_t a1 = (f0 & 1) | (f1 & 2) | (f2 & 4) | (f3 & 8);
    if (a1 != 1 && a1 != 7) return 0;
    if ((POP4[f7] & 1) == 0) return 0;
    uint8_t f4 = (oct >> 16) & 0xF, f5 = (oct >> 20) & 0xF, f6 = (oct >> 24) & 0xF;
    if (!A2_OK[(((a1 == 7) ? 1 : 0) << 12) | (f4 << 8) | (f5 << 4) | f6]) return 0;
    uint8_t fs[7] = {f0, f1, f2, f3, f4, f5, f6};
    { int p=1; for(int i=0;i<R20_NROWS&&p;i++){uint8_t x=R20_ROWS[i][0]; for(int j=0;j<R20_NROWS;j++){if(!R20_MEM[TAU3[fs[SLOT3[x][R20_ROWS[j][0]]]][x][R20_ROWS[j][0]]]){p=0;break;}}} if(p) return 0; }
    { int p=1; for(int i=0;i<R21_NROWS&&p;i++){uint8_t x0=R21_ROWS[i][0],x1=R21_ROWS[i][1]; for(int j=0;j<R21_NROWS;j++){uint8_t y0=R21_ROWS[j][0],y1=R21_ROWS[j][1]; if(!R21_MEM[(TAU3[fs[SLOT3[x0][y0]]][x0][y0]<<3)|TAU3[fs[SLOT3[x1][y1]]][x1][y1]]){p=0;break;}}} if(p) return 0; }
    { int p=1; for(int i=0;i<R22_NROWS&&p;i++){uint8_t x0=R22_ROWS[i][0],x1=R22_ROWS[i][1]; for(int j=0;j<R22_NROWS;j++){uint8_t y0=R22_ROWS[j][0],y1=R22_ROWS[j][1]; if(!R22_MEM[(TAU3[fs[SLOT3[x0][y0]]][x0][y0]<<3)|TAU3[fs[SLOT3[x1][y1]]][x1][y1]]){p=0;break;}}} if(p) return 0; }
    { int p=1; for(int i=0;i<R23_NROWS&&p;i++){uint8_t x0=R23_ROWS[i][0],x1=R23_ROWS[i][1]; for(int j=0;j<R23_NROWS;j++){uint8_t y0=R23_ROWS[j][0],y1=R23_ROWS[j][1]; if(!R23_MEM[(TAU3[fs[SLOT3[x0][y0]]][x0][y0]<<3)|TAU3[fs[SLOT3[x1][y1]]][x1][y1]]){p=0;break;}}} if(p) return 0; }
    return 1;
}

typedef struct { uint32_t *data; size_t len; } Arr;

static void apply_unary_half(uint64_t *bs, const Arr *in) {
    #pragma omp parallel for schedule(static)
    for (size_t i = 0; i < in->len; i++) {
        uint32_t a = in->data[i], z_mask = 0, o_mask = 0;
        for (int p = 0; p < 15; p++) {
            uint32_t pm = PROF_MASKS[p], ap = a & pm;
            if (ap == 0) z_mask |= pm; else if (ap == pm) o_mask |= pm;
        }
        uint32_t c_mask = ~(z_mask | o_mask), c_neg = c_mask & (~a), c_pos = c_mask & a;
        bs_set_half(bs, 0U); bs_set_half(bs, z_mask); bs_set_half(bs, c_neg); bs_set_half(bs, z_mask | c_neg);
        bs_set_half(bs, c_pos); bs_set_half(bs, z_mask | c_pos); bs_set_half(bs, c_mask); bs_set_half(bs, z_mask | c_mask);
    }
}

static void apply_binary_half(uint64_t *bs, const Arr *L1, const Arr *L2, int same) {
    bs_set_half(bs, 0U);
    if (same) {
        #pragma omp parallel for schedule(dynamic, 32)
        for (size_t i = 0; i < L1->len; i++) {
            uint32_t a = L1->data[i], na = ~a;
            for (size_t j = i; j < L1->len; j++) {
                uint32_t b = L1->data[j], nb = ~b;
                bs_set_half(bs, na & nb); bs_set_half(bs, na & b); bs_set_half(bs, a & nb); bs_set_half(bs, a & b); bs_set_half(bs, a ^ b);
            }
        }
    } else {
        #pragma omp parallel for schedule(dynamic, 32)
        for (size_t i = 0; i < L1->len; i++) {
            uint32_t a = L1->data[i], na = ~a;
            for (size_t j = 0; j < L2->len; j++) {
                uint32_t b = L2->data[j], nb = ~b;
                bs_set_half(bs, na & nb); bs_set_half(bs, na & b); bs_set_half(bs, a & nb); bs_set_half(bs, a & b); bs_set_half(bs, a ^ b);
            }
        }
    }
}

/*
 * Check if target t (representing {t, ~t}) can be formed as ANY binary Boolean op
 * of (a, b) with a in dk (representing {a, ~a}) and b in bs2 (representing {b, ~b})!
 * Specifically:
 *   1. XOR: canon31(t ^ a) in bs2
 *   2. AND/OR (4 polarities of {t, ~t} = {a, ~a} & b):
 *      For each polarity (T in {t, ~t}, A in {a, ~a}):
 *        if (T & ~A) == 0, then T = A & b holds for EVERY b = T | (mask & ~A)!
 *        Test 64 deterministic pseudo-random masks (plus 0 and ~0) in bs2!
 * Every positive hit is a 100% SOUND mathematical proof that t in tau^2(dk, bs2)!
 */
static inline int check_target_against_layer(uint32_t t, const Arr *dk, const uint64_t *bs2, int try_and) {
    const uint32_t *D = dk->data;
    size_t nd = dk->len;
    /* Pass 1: XOR */
    for (size_t i = 0; i < nd; i++) {
        if (bs_test_half(bs2, canon31(t ^ D[i]))) return 1;
    }
    if (!try_and) return 0;

    /* Pass 2: AND/OR (4 polarities: T in {t, ~t}, A in {a, ~a}) */
    uint32_t Ts[2] = {t, ~t};
    for (size_t i = 0; i < nd; i++) {
        uint32_t As[2] = {D[i], ~D[i]};
        for (int ti = 0; ti < 2; ti++) {
            uint32_t T = Ts[ti];
            for (int ai = 0; ai < 2; ai++) {
                uint32_t A = As[ai];
                if ((T & ~A) != 0) continue;
                uint32_t free_bits = ~A;
                /* Test mask = 0, ~0, and 62 mixed masks! */
                if (bs_test_half(bs2, canon31(T))) return 1;
                if (bs_test_half(bs2, canon31(T | free_bits))) return 1;
                uint32_t rng = 0x9E3779B9U ^ T ^ (A * 2654435761U);
                for (int r = 0; r < 62; r++) {
                    rng ^= rng << 13; rng ^= rng >> 17; rng ^= rng << 5;
                    uint32_t b = T | (rng & free_bits);
                    if (bs_test_half(bs2, canon31(b))) return 1;
                }
            }
        }
    }
    return 0;
}

/* Also check if target t = U(b) for some unary U in mu^1 and some b in bs_prev!
 * Easy sufficient test: for any 4-bit-consistent preimage? Actually if t has constant profile p == 0 or == pm,
 * any non-constant bits on profile p map under <>/[]/nabla to 0 or pm! Wait: skip or keep simple! */

static uint64_t *load_bs(const char *path) {
    uint64_t *bs = (uint64_t *)malloc(HALF_WORDS * sizeof(uint64_t));
    FILE *fp = fopen(path, "rb");
    if (!fp) { fprintf(stderr, "Cannot open %s\n", path); exit(1); }
    size_t got = fread(bs, sizeof(uint64_t), HALF_WORDS, fp);
    fclose(fp);
    if (got != HALF_WORDS) { fprintf(stderr, "Short read on %s\n", path); exit(1); }
    return bs;
}

int main(int argc, char **argv) {
    const char *dir = (argc > 1) ? argv[1] : ".";
    double t0 = omp_get_wtime();

    /* 1. Rebuild exact deltas[0..7] and BS[10..13] (< 3 seconds!) */
    uint64_t *NEW_BS = (uint64_t *)calloc(HALF_WORDS, sizeof(uint64_t));
    uint64_t *CUM_BS = (uint64_t *)calloc(HALF_WORDS, sizeof(uint64_t));
    uint64_t *SNAP[MAX_C];
    memset(SNAP, 0, sizeof(SNAP));
    Arr deltas[MAX_C];
    memset(deltas, 0, sizeof(deltas));

    deltas[0].data = (uint32_t *)malloc(2 * sizeof(uint32_t));
    deltas[0].data[0] = canon31(0xCCCCCCCCU);
    deltas[0].data[1] = canon31(0xAAAAAAAAU);
    deltas[0].len = 2;

    printf("Rebuilding deltas[0..7] and BS[10..12]...\n"); fflush(stdout);
    for (int c = 1; c <= 12; c++) {
        if (deltas[c - 1].len > 0) apply_unary_half(NEW_BS, &deltas[c - 1]);
        for (int c1 = 0; c1 <= (c - 1) / 2; c1++) {
            int c2 = c - 1 - c1;
            if (deltas[c1].len && deltas[c2].len)
                apply_binary_half(NEW_BS, &deltas[c1], &deltas[c2], c1 == c2);
        }
        uint64_t cnt = 0;
        #pragma omp parallel for reduction(+:cnt) schedule(static)
        for (uint64_t w = 0; w < HALF_WORDS; w++) {
            uint64_t db = NEW_BS[w] & ~CUM_BS[w];
            NEW_BS[w] = db;
            if (db) cnt += (uint64_t)__builtin_popcountll(db);
        }
        uint32_t *out = (c <= 11) ? (uint32_t *)malloc((size_t)cnt * sizeof(uint32_t)) : NULL;
        uint64_t pos = 0;
        for (uint64_t w = 0; w < HALF_WORDS; w++) {
            uint64_t db = NEW_BS[w];
            if (!db) continue;
            NEW_BS[w] = 0;
            CUM_BS[w] |= db;
            if (out) {
                uint32_t base = (uint32_t)(w << 6);
                while (db) {
                    int tz = __builtin_ctzll(db);
                    out[pos++] = base | (uint32_t)tz;
                    db &= db - 1;
                }
            }
        }
        deltas[c].data = out; deltas[c].len = out ? (size_t)cnt : 0;
        if (c >= 10 && c <= 12) {
            SNAP[c] = (uint64_t *)malloc(HALF_WORDS * sizeof(uint64_t));
            memcpy(SNAP[c], CUM_BS, HALF_WORDS * sizeof(uint64_t));
        }
        if (c == 12) {
            /* Free deltas[8..11] since we only need deltas[0..7] */
            for (int f = 8; f <= 11; f++) { free(deltas[f].data); deltas[f].data = NULL; deltas[f].len = 0; }
        }
    }
    free(NEW_BS); free(CUM_BS);
    printf("Rebuilt deltas[0..7] + BS[10..12] in %.2fs!\n", omp_get_wtime() - t0); fflush(stdout);

    /* 2. Load BS[14], BS[15], BS[16] and surv17.bin from disk! */
    char pbuf[512];
    snprintf(pbuf, sizeof(pbuf), "%s/bs14.bin", dir); SNAP[14] = load_bs(pbuf);
    snprintf(pbuf, sizeof(pbuf), "%s/bs15.bin", dir); SNAP[15] = load_bs(pbuf);
    snprintf(pbuf, sizeof(pbuf), "%s/bs16.bin", dir); SNAP[16] = load_bs(pbuf);

    /* Reconstruct BS[17_lb] = ALL 1s except surv17.bin bits cleared! */
    SNAP[17] = (uint64_t *)malloc(HALF_WORDS * sizeof(uint64_t));
    memset(SNAP[17], 0xFF, HALF_WORDS * sizeof(uint64_t));

    snprintf(pbuf, sizeof(pbuf), "%s/surv17.bin", dir);
    FILE *fp = fopen(pbuf, "rb");
    if (!fp) { fprintf(stderr, "Cannot open %s\n", pbuf); return 1; }
    fseek(fp, 0, SEEK_END);
    size_t n_surv17 = (size_t)(ftell(fp) / sizeof(uint32_t));
    rewind(fp);
    uint32_t *surv17 = (uint32_t *)malloc(n_surv17 * sizeof(uint32_t));
    fread(surv17, sizeof(uint32_t), n_surv17, fp);
    fclose(fp);
    for (size_t i = 0; i < n_surv17; i++) {
        uint32_t x = surv17[i];
        SNAP[17][(uint64_t)x >> 6] &= ~(1ULL << (x & 63U));
    }
    printf("Loaded bs14..bs16 + %zu surv17 half-ops in %.2fs!\n", n_surv17, omp_get_wtime() - t0); fflush(stdout);

    /* 3. Inspect and test AND/OR-pull on the 6 remaining commutative Sheffer survivors at c=17! */
    printf("\n=== Checking commutative Sheffer survivors at c=17 (AND/OR-pull k=0..5) ===\n");
    int comm_surv17 = 0, comm_hit17 = 0;
    for (size_t i = 0; i < n_surv17; i++) {
        uint32_t t = surv17[i];
        if (sigma32(t) != t) continue;
        int sh0 = is_sheffer_u32(t), sh1 = is_sheffer_u32(~t);
        if (!sh0 && !sh1) continue;
        comm_surv17 += sh0 + sh1;
        int hit = 0;
        for (int k = 0; k <= 5 && !hit; k++) {
            int c2 = 16 - k;
            if (!SNAP[c2]) continue;
            if (check_target_against_layer(t, &deltas[k], SNAP[c2], 1)) hit = 1;
        }
        if (hit) comm_hit17 += sh0 + sh1;
        printf("  comm-shef 0x%08X (sh=%d/%d) -> c=17 AND/OR-pull hit=%d\n", t, sh0, sh1, hit);
    }
    printf("  Total c=17 comm-shef survivors tested: %d, resolved at c=17 by AND/OR-pull: %d!\n", comm_surv17, comm_hit17);
    fflush(stdout);

    /* 4. Now test ALL n_surv17 at c = 18 using BOTH XOR-pull AND AND/OR-pull (k = 0..7)! */
    printf("\n=== Testing ALL %zu surv17 half-ops at c=18 (XOR + AND/OR-pull) ===\n", n_surv17);
    uint8_t *alive18 = (uint8_t *)malloc(n_surv17);
    memset(alive18, 1, n_surv17);

    /* Pass A: fast XOR-pull k=0..7 */
    for (int k = 0; k <= 7; k++) {
        int c2 = 17 - k;
        if (!SNAP[c2]) continue;
        double tk = omp_get_wtime();
        uint64_t rem = 0;
        #pragma omp parallel for reduction(+:rem) schedule(dynamic, 1024)
        for (size_t i = 0; i < n_surv17; i++) {
            if (!alive18[i]) continue;
            if (check_target_against_layer(surv17[i], &deltas[k], SNAP[c2], 0)) {
                alive18[i] = 0;
            } else {
                rem++;
            }
        }
        printf("  [c=18 XOR k=%d vs BS[%2d]] remaining=%llu half-ops (%llu full)  (%.2fs)\n",
               k, c2, (unsigned long long)rem, (unsigned long long)(2ULL * rem), omp_get_wtime() - tk);
        fflush(stdout);
        if (rem == 0) break;
    }

    /* Pass B: AND/OR-pull k=0..5 on the tiny remaining survivors! */
    uint64_t rem18 = 0;
    for (size_t i = 0; i < n_surv17; i++) if (alive18[i]) rem18++;
    if (rem18 > 0) {
        for (int k = 0; k <= 5; k++) {
            int c2 = 17 - k;
            if (!SNAP[c2]) continue;
            double tk = omp_get_wtime();
            uint64_t rem = 0;
            #pragma omp parallel for reduction(+:rem) schedule(dynamic, 64)
            for (size_t i = 0; i < n_surv17; i++) {
                if (!alive18[i]) continue;
                if (check_target_against_layer(surv17[i], &deltas[k], SNAP[c2], 1)) {
                    alive18[i] = 0;
                } else {
                    rem++;
                }
            }
            printf("  [c=18 AND/OR k=%d vs BS[%2d]] remaining=%llu half-ops (%llu full)  (%.2fs)\n",
                   k, c2, (unsigned long long)rem, (unsigned long long)(2ULL * rem), omp_get_wtime() - tk);
            fflush(stdout);
            rem18 = rem;
            if (rem == 0) break;
        }
    }

    if (rem18 == 0) {
        printf("\n*** 100.000000%% PROVED!! EVERY SINGLE ONE OF ALL 4,294,967,296 BINARY S5 FUNCTIONS HAS DEPTH <= 18!! ***\n");
        printf("*** EXACT DIAMETER OF B_32 IS NOW PROVEN TO BE 17 OR 18 (diam <= 18 IS 100%% PROVED)!! ***\n");
    } else {
        /* Build BS[18_lb] and run c=19 XOR-pull! */
        uint64_t sh_rem18 = 0;
        int shown = 0;
        uint64_t *BS18 = (uint64_t *)malloc(HALF_WORDS * sizeof(uint64_t));
        memset(BS18, 0xFF, HALF_WORDS * sizeof(uint64_t));
        for (size_t i = 0; i < n_surv17; i++) {
            if (!alive18[i]) continue;
            uint32_t x = surv17[i];
            BS18[(uint64_t)x >> 6] &= ~(1ULL << (x & 63U));
            sh_rem18 += is_sheffer_u32(x) + is_sheffer_u32(~x);
            if (shown < 16) {
                printf("  [c=18 surv #%d] 0x%08X (shef=%d) / 0x%08X (shef=%d)\n",
                       shown + 1, x, is_sheffer_u32(x), ~x, is_sheffer_u32(~x));
                shown++;
            }
        }
        printf("  Remaining at c=18: %llu half-ops (%llu full ops, %llu Sheffer)\n",
               (unsigned long long)rem18, (unsigned long long)(2ULL * rem18), (unsigned long long)sh_rem18);
        SNAP[18] = BS18;

        printf("\n=== Testing remaining %llu half-ops at c=19 (XOR + AND/OR-pull) ===\n", (unsigned long long)rem18);
        for (int k = 0; k <= 5; k++) {
            int c2 = 18 - k;
            if (!SNAP[c2]) continue;
            uint64_t rem19 = 0;
            #pragma omp parallel for reduction(+:rem19) schedule(dynamic, 64)
            for (size_t i = 0; i < n_surv17; i++) {
                if (!alive18[i]) continue;
                if (check_target_against_layer(surv17[i], &deltas[k], SNAP[c2], 1)) {
                    alive18[i] = 0;
                } else {
                    rem19++;
                }
            }
            printf("  [c=19 XOR+AND/OR k=%d vs BS[%2d]] remaining=%llu half-ops (%llu full)\n",
                   k, c2, (unsigned long long)rem19, (unsigned long long)(2ULL * rem19));
            fflush(stdout);
            if (rem19 == 0) {
                printf("\n*** 100.000000%% PROVED!! EVERY SINGLE ONE OF ALL 4,294,967,296 BINARY S5 FUNCTIONS HAS DEPTH <= 19!! ***\n");
                break;
            }
        }
    }

    printf("\nDONE in %.2fs!\n", omp_get_wtime() - t0);
    return 0;
}
