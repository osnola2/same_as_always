# Modal Functions & Sheffer Generator

## Project Overview
This project is a computational solver designed to search for **Sheffer functions** (functionally complete primitives) for specific modal or many-valued logics. A Sheffer function is a single connective (like NAND or NOR in classical logic) that can generate all other functions in the logic through composition.

## Codebase Architecture
The logic operates over different structural domains (Line, Square, Cube) and tests candidate functions against maximal clones using Post's/Rosenberg's functional completeness criteria.

*   **`sheffer_generator.py`**: The core execution script. It generates massive candidate tuples of boolean functions and checks them against relation matrices to see if they fail to preserve all maximal clones (meaning they are Sheffer functions).
*   **`pol_check.py`**: Contains the `check_pol` function which verifies if a given modal function preserves a specific relation matrix (a maximal clone).
*   **`modal_functions.py` & `modal_profiles_v_2.py`**: Define how these multi-dimensional functions evaluate. A "modal profile" checks the bitwise overlap of inputs, and based on this profile, dynamically selects which underlying basic boolean function to apply.
*   **`matrices_ln.py`, `matrices_sqr.py`, `matrices_cube.py`**: Define the relation matrices (`K_1`, `K_2`, `K_3`) representing the maximal pre-complete classes for the Line, Square, and Cube domains.
*   **`basic_functions_ln.py`, `basic_functions_sqr.py`, `basic_functions_cube.py`**: Define the fundamental boolean operations used as building blocks for the modal functions.
*   **`modal_atoms.py`**: Likely defines the atomic bitmasks and structures used by the domains.

---

## Plan for Organization and Documentation

To make this codebase more maintainable, readable, and efficient, we propose the following plan:

### Phase 1: Code Cleanup and Refactoring
1. **Flatten Deeply Nested `if` Statements:**
   * In `sheffer_generator.py`, the deep nesting of `if not (check_pol(...))` makes the code difficult to read. This can be refactored using Python's `any()` function.
2. **Optimize Loops:**
   * The candidate generation `candidates = [...]` creates a massive list in memory. This should be refactored to use a generator (`yield`) or `itertools.product` to reduce memory overhead and improve performance.
3. **Consolidate Repetitive Logic:**
   * The `rmodfun_1`, `rmodfun_2`, and `rmodfun_3` functions share almost identical logic. These can be generalized into a single higher-order function.

### Phase 2: Documentation
1. **Add Standard Docstrings:**
   * Implement PEP 257 compliant docstrings for all functions, especially complex mathematical checks.
2. **Inline Comments:**
   * Add inline comments explaining the mathematical theory behind the bitwise operations in `modal_profiles_v_2.py` and the relation matrices.
3. **Type Hinting:**
   * Add Python type hints to improve IDE support and code clarity.

### Phase 3: Project Structure
1. **Module Reorganization:**
   * Move all matrix-related files into a `matrices/` subdirectory.
   * Move all basic function definitions into a `basic_functions/` subdirectory.
2. **Entry Point:**
   * Wrap the execution logic in `sheffer_generator.py` under a `if __name__ == "__main__":` block to prevent execution on import.
