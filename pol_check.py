import itertools


def bpi(matrix):
    return [[k, m] for k in matrix for m in matrix]


def check_old(fun, mat, verbose=False):
    if verbose:
        print(mat)
        # print(bpi(mat))
        # print(fun.__name__)
    cases = len(bpi(mat))
    case = 0
    while case < cases:
        # print('cases', cases)
        # print('case', case)

        result = [
            fun(bpi(mat)[case][0][k], bpi(mat)[case][1][k])
            for k in range(len(mat[0]))
        ]
        if result in mat:
            # print(f"{result} still in matrix")
            # if verbose:
            #     print(bpi(mat)[case])
            #     print(f"{result = }")
            case = case + 1
            if case == cases:
                return True

        else:
            # print(f"relation = {mat}")
            # print(
            #     f"{fun.__name__} is a counter-polimorphism of this relation: {bpi(mat)[case]} => {result}"
            # )
            if verbose:
                # print(bpi(mat)[case])
                print(f"{result = }")
                print(f"{case = }")
                print(bpi(mat)[case])
                print(case)
                print("-" * 8)

            return False


# print(bpi([0, 1, 2, 3]))


def check_pol(fun, mat, verbose=False):
    if verbose:
        print(mat)
        print(f"{fun.__name__}")
    args = itertools.product(mat, mat)

    while args:
        for arg in args:
            if verbose:
                print(f"{arg  = }")
                print(
                    [fun(arg[0][k], arg[1][k]) for k in range(len(mat[0]))], mat
                )

            result = [fun(arg[0][k], arg[1][k]) for k in range(len(mat[0]))]
            if result not in mat:
                if verbose:
                    print(f"counterpol found = {result}")
                return False
        return True
