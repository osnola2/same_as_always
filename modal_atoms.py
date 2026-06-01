from numpy import base_repr


# """
# We are here trying to make more effecient and more readable

# """

# def line vert?
# def square vert?

# this is for verbose purposes only. It shows numbers 0-7 as
# vertices of a cube.


def ln_vert(number):
    return base_repr(number, base=2)


def sqr_vert(number):
    return base_repr(number, base=2).zfill(2)


def cube_vert(number):
    return base_repr(number, base=2).zfill(3)


# for i in range(8):
#     print(i, cube_vert(i))


# for i in range(8):
#     print(i, i ^ 7)
#     print(cube_vert(i), cube_vert(i ^ 7))
#     print("*" * 7)
