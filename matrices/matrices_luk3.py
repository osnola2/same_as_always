from typing import List

# 1. Singleton preservation (type T1, arity 1)
M1: List[List[int]] = [[0]]
M2: List[List[int]] = [[1]]
M3: List[List[int]] = [[2]]

# 2. Doubleton preservation (type T2, arity 1)
M4: List[List[int]] = [[0], [1]]
M5: List[List[int]] = [[0], [2]]
M6: List[List[int]] = [[1], [2]]

# 3. Equivalence relation preservation (type T3, arity 2)
M7: List[List[int]] = [[0, 0], [1, 1], [2, 2], [0, 1], [1, 0]]
M8: List[List[int]] = [[0, 0], [1, 1], [2, 2], [0, 2], [2, 0]]
M9: List[List[int]] = [[0, 0], [1, 1], [2, 2], [1, 2], [2, 1]]

# 4. Central relation preservation (type T4, arity 2)
M10: List[List[int]] = [[0, 0], [1, 1], [2, 2], [0, 1], [1, 0], [0, 2], [2, 0]]
M11: List[List[int]] = [[0, 0], [1, 1], [2, 2], [0, 1], [1, 0], [1, 2], [2, 1]]
M12: List[List[int]] = [[0, 0], [1, 1], [2, 2], [0, 2], [2, 0], [1, 2], [2, 1]]

# 5. Strict partial orders (type T5, arity 2)
M13: List[List[int]] = [[0, 0], [1, 1], [2, 2], [0, 1], [0, 2], [1, 2]]
M14: List[List[int]] = [[0, 0], [1, 1], [2, 2], [1, 0], [1, 2], [0, 2]]
M15: List[List[int]] = [[0, 0], [1, 1], [2, 2], [0, 2], [0, 1], [2, 1]]

# 6. Permutations with prime cycles (type T6, arity 2)
M16: List[List[int]] = [[0, 1], [1, 2], [2, 0]]

# 7. Affine / Linearity relation (type T7, arity 4)
# x - y + z = w (mod 3)
M17: List[List[int]] = [
    [x, y, z, (x - y + z) % 3]
    for x in range(3)
    for y in range(3)
    for z in range(3)
]

# Combined list of all 17 maximal clones on E3
K_luk3: List[List[List[int]]] = [
    M1, M2, M3,
    M4, M5, M6,
    M7, M8, M9,
    M10, M11, M12,
    M13, M14, M15,
    M16,
    M17
]
