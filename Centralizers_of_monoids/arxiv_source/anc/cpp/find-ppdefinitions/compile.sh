#!/bin/sh
out="getppformula"
echo "Compiling to file >> ${out}."
g++ --std=c++11 -O3 -Wall -o "$out" ppdefinitions.cpp
echo "  Run ./${out} on the input specified in input.txt."
echo "  It will produce a file ppoutput.out containing the resulting formula"
echo "  and a second file checkppoutput.z3 with the help of which the"
echo "  correctness of the formula can be checked."
echo "  These files are overwritten with every new run of ./${out}."
