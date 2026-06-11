import traceback
import sys

out_path = r"c:\Users\User\Desktop\Python\Modal_Functions\Centralizers_of_monoids\True_Clone_Machinery\result_count.txt"

try:
    # Add to path just in case
    sys.path.insert(0, r"c:\Users\User\Desktop\Python\Modal_Functions\Centralizers_of_monoids\True_Clone_Machinery")
    import clean_clone_chaser
    funcs = clean_clone_chaser.get_unique_generating_functions()
    N = len(funcs)
    matrix = clean_clone_chaser.build_commutation_matrix(funcs)
    clones = clean_clone_chaser.compute_centraliser_clones(matrix, N)

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(f"N={N}, Clones={len(clones)}")
except Exception as e:
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("ERROR: " + traceback.format_exc())
