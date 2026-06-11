#include <iostream>
// #include <cstdlib>
#include <fstream>
using namespace std;


const int k = 3;                     // |A|
void output_z3_tests();              // auxiliary function to help create binaryfunccommutingT.z3
void findallunaries();               // output T*(¹)
void findallbinaries();              // output T*(²)
void writeallbinariesforz3();        // output T*(²) in SMT-LIB2.0 format for use in func_Tc2c2.z3
void writeallbinariesforternaries(); // output T*(²) for use in findallternaries_optimised()
void findallternaries();             // output T*(³) (naive approach, too slow)
void findallternaries_optimised();   // output T*(³) as explained in Remark 13, giving 1048578 functions
void readTcent3(char const* fname);  // read 1048578 ternary functions from input file fname
                                     // (coded as 3 integers each, as output by findallternaries_optimised()) and
                                     // check whether all of these commute with the binary function f₂ from Lemma 12
                                     // Thus f₂ ∈ T*(³)*(²) is verified.
bool commuteT1(int* unary);          // checks if a unary function (the argument) commutes with Snow's T
bool commuteT2(int* b);              // checks if a binary function (the argument) commutes with Snow's T
bool commuteT3(int* b);              // checks if a ternary function (the argument) commutes with Snow's T
bool commutef2ternary(int* tern);    // checks if a ternary function (the argument) commutes with the binary operation f₂ from Lemma 12

bool commuteT1(int* unary)
/* Checks whether a unary operation on {0,1,2} with value table
 *  (int* unary) commutes with Snow's quaternary operation T */
{
  // we check if unary(T(x0,x1,x2,x3))
  //             = T(unary(x0),unary(x1),unary(x2),unary(x3))
  // for all (x0,x1,x2,x3) ∈ {0,1,2}⁴
  // array unary should have length k (this is not checked)
  const int special1 = 50;  // the index of the first special argument tuple of T, where T returns 1
  const int special2 = 44;  // the index of the second special argument tuple, where T returns 1
  int x[5];   // an array to store tuples (x0,x1,x2,x3) and their value x4 = T(x0,x1,x2,x3)
  x[4] = 0;   // the "default" value of T is 0
  int cnt=0;  // a counter for the current tuple in {0,1,2}⁴
  for (x[0]=0; x[0]<k; ++(x[0])) // iterate over all tuples (x0,x1,x2,x3) ∈ {0,1,2}⁴
  for (x[1]=0; x[1]<k; ++(x[1]))
  for (x[2]=0; x[2]<k; ++(x[2]))
  for (x[3]=0; x[3]<k; ++(x[3]))
  {
    if (cnt==special1 or cnt==special2)
    // for the two special tuples we temporarily modify the value of T
    {
      x[4] = 1;
      //for (int i= 0; i<4; ++i)
      //  std:cout << x[i];
      //std::cout << std::endl;
    }
    // apply the unary operation component-wise to (x0,x1,x2,x3) and
    // distinguish whether the result is a special tuple for T or not
    if ((unary[x[0]]==1 and unary[x[1]] ==2 and unary[x[2]]==1 and
         unary[x[3]]==2) or
        (unary[x[0]]==1 and unary[x[1]] ==1 and unary[x[2]]==2 and
         unary[x[3]]==2))
    {
       // if non-commutation can be inferred, stop
       if (unary[x[4]]!=1) return false;
    }
    else
    {
       // if non-commutation can be inferred, stop
       if (unary[x[4]]!=0) return false;
    }
    // the current tuple has passed the commutation test,
    // thus reset x4 to the default value of T if necessary
    if (cnt==special1 or cnt==special2)
      x[4] = 0;
    ++cnt;  // go to the next tuple
  }
  // if all tuples have passed the test positively, then unary and T commute
  return true;
}

bool commuteT2(int* b)
/* Checks whether a binary operation on {0,1,2} with value table
 *  (int* b) commutes with Snow's quaternary operation T */
{
  // we check if b(T(x0,x1,x2,x3),
  //               T(x5,x6,x7,x8))
  //             = T(b(x0,x5),b(x1,x6),b(x2,x7),b(x3,x8))
  // the encoding of the table of the binary function b(x,y) is b[3x+y]
  // (row-wise), so b is expected to have length k^2 = 9
  const int arityT = 4;
  const int m = arityT + 1;
  const int t1 = m-1;
  const int t2 = 2*m-1;
  int x[2*m]; // 8 places (a (2×4)-matrix of arguments) + 2 for the 2 T-values
  int y[m]; // to store b(x0,x5), b(x1,x6), b(x2,x7), b(x3,x8) and b(T(x0,x1,x2,x3),T(x5,x6,x7,x8))
  for (x[0]=0; x[0]<k; ++(x[0])) // iterate over all (4×2)-matrices in {0,1,2}⁴×²
  for (x[1]=0; x[1]<k; ++(x[1]))
  for (x[2]=0; x[2]<k; ++(x[2]))
  for (x[3]=0; x[3]<k; ++(x[3]))
  for (x[5]=0; x[5]<k; ++(x[5]))
  for (x[6]=0; x[6]<k; ++(x[6]))
  for (x[7]=0; x[7]<k; ++(x[7]))
  for (x[8]=0; x[8]<k; ++(x[8]))
  {
    x[t1] = 0; // default value for T(x0,x1,x2,x3)
    x[t2] = 0; // default value for T(x5,x6,x7,x8)
    const bool special1 = ((x[0]==1 and x[1]==2 and x[2]==1 and x[3]==2)
                          or
                          (x[0]==1 and x[1]==1 and x[2]==2 and x[3]==2));
    const bool special2 = ((x[5]==1 and x[6]==2 and x[7]==1 and x[8]==2)
                          or
                          (x[5]==1 and x[6]==1 and x[7]==2 and x[8]==2));
    if (special1) x[t1]=1;  // modify the default T-value if the first row is special
    if (special2) x[t2]=1;  // modify the default T-value if the second row is special
    for (int i=0; i<m; ++i) // compute the 4 column values of b
      y[i] = b[3*x[i]+x[i+5]];
    const bool specialy = ((y[0]==1 and y[1]==2 and y[2]==1 and y[3]==2)
                          or
                          (y[0]==1 and y[1]==1 and y[2]==2 and y[3]==2));
    // check the commutation condition, distinguishing cases whether
    // the resulting tuple from the columns is special for T, if so,
    // modify the expected value to T(y) = 1
    if (specialy) // T(y) = 1
    {
      // if non-commutation can be inferred, stop
      if (y[t1]!=1)
        return false;
    }
    else // T(y) = 0
    {
      // if non-commutation can be inferred, stop
      if (y[t1]!=0)
        return false;
    }
  }
  // if all matrices have passed the test positively, then b and T commute
  return true;
}

bool commuteT3(int* b)
/* Checks whether a ternary operation on {0,1,2} with value table
 *  (int* b) commutes with Snow's quaternary operation T */
{
  // we check if b(T(x0,x1,x2,x3),
  //               T(x5,x6,x7,x8),
  //               T(x10,x11,x12,x13))
  //             = T(b(x0,x5,x10),b(x1,x6,x11),b(x2,x7,x12),b(x3,x8,x13))
  // the encoding of the table of the ternary function b(x,y,z) is b[9x + 3y +z]
  // (row-wise), so b is expected to have length k^3 = 27

  // The procedure is quite similar to the function commuteT2, only
  // with bigger (3×4)-matrices
  // (extended by storage for the row values to a (3×5)-matrix)
  const int arityT = 4;
  const int m = arityT + 1;
  const int t1 = m-1;
  const int t2 = 2*m-1;
  const int t3 = 3*m-1;
  int x[3*m]; // 12 places + 3 for the 3 T-values
  int y[m]; // to store b(x0,x5,x10), b(x1,x6,x11), b(x2,x7,x12), b(x3,x8,x13) and b(T(x0,x1,x2,x3),T(x5,x6,x7,x8),T(x10,x11,x12,x13))
  for (x[ 0]=0; x[ 0]<k; ++(x[ 0]))
  for (x[ 1]=0; x[ 1]<k; ++(x[ 1]))
  for (x[ 2]=0; x[ 2]<k; ++(x[ 2]))
  for (x[ 3]=0; x[ 3]<k; ++(x[ 3]))
  for (x[ 5]=0; x[ 5]<k; ++(x[ 5]))
  for (x[ 6]=0; x[ 6]<k; ++(x[ 6]))
  for (x[ 7]=0; x[ 7]<k; ++(x[ 7]))
  for (x[ 8]=0; x[ 8]<k; ++(x[ 8]))
  for (x[10]=0; x[10]<k; ++(x[10]))
  for (x[11]=0; x[11]<k; ++(x[11]))
  for (x[12]=0; x[12]<k; ++(x[12]))
  for (x[13]=0; x[13]<k; ++(x[13]))
  {
    x[t1] = 0; // T(x0,x1,x2,x3)
    x[t2] = 0; // T(x5,x6,x7,x8)
    x[t3] = 0; // T(x10,x11,x12,x13)
    const bool special1 = ((x[0]==1 and x[1]==2 and x[2]==1 and x[3]==2)
                          or
                          (x[0]==1 and x[1]==1 and x[2]==2 and x[3]==2));
    const bool special2 = ((x[5]==1 and x[6]==2 and x[7]==1 and x[8]==2)
                          or
                          (x[5]==1 and x[6]==1 and x[7]==2 and x[8]==2));
    const bool special3 = ((x[10]==1 and x[11]==2 and x[12]==1 and x[13]==2)
                          or
                          (x[10]==1 and x[11]==1 and x[12]==2 and x[13]==2));
    if (special1) x[t1]=1;
    if (special2) x[t2]=1;
    if (special3) x[t3]=1;
    for (int i=0; i<m; ++i)
      y[i] = b[9*x[i]+3*x[i+5]+x[i+10]];
    const bool specialy = ((y[0]==1 and y[1]==2 and y[2]==1 and y[3]==2)
                          or
                          (y[0]==1 and y[1]==1 and y[2]==2 and y[3]==2));
    if (specialy) // T(y) = 1
    {
      if (y[t1]!=1)
        return false;
    }
    else // T(y) = 0
    {
      if (y[t1]!=0)
        return false;
    }
  }
  return true;
}

bool commutef2ternary(int* t)
// Check if f₂ (from Lemma 12) commutes with some ternary function t on {0,1,2}
// The function f₂ on {0,1,2}² is given by
// f₂(x,y) = 1 if {x,y} = {1,2}
// f₂(x,y) = 0 otherwise
// This can be implemented by f(x,y) = (x+y==3)?1:0
{
  // we check if t(f2(x0,x1),
  //               f2(x3,x4),
  //               f2(x6,x7))
  //             = f2(t(x0,x3,x6),t(x1,x4,x7))
  // for this we put f2(x0,x1) = x2
  //                 f2(x3,x4) = x5
  //                 f2(x6,x7) = x8
  // and test whether
  //             t(x2,x5,x8) = f2(t(x0,x3,x6),t(x1,x4,x7)).
  // the encoding of the table of the ternary function t(x,y,z) is t[9x + 3y +z]
  // (row-wise), so t is expected to have length k^3 = 27
  const int arityf2 = 2;
  const int m = arityf2 + 1;
  int x[3*m]; // 6 places + 3 for the 3 T-values
  // int y[m]; // to store t(x0,x3,x6), t(x1,x4,x7) and t(x2,x5,x8)
  for (x[ 0]=0; x[ 0]<k; ++(x[ 0]))
  for (x[ 1]=0; x[ 1]<k; ++(x[ 1]))
  {    x[ 2] = ((x[0]+x[1] == 3) ? 1 :0); // f2(x0,x1) = x2
  for (x[ 3]=0; x[ 3]<k; ++(x[ 3]))
  for (x[ 4]=0; x[ 4]<k; ++(x[ 4]))
  {    x[ 5] = ((x[3]+x[4] == 3) ? 1 :0); // f2(x3,x4) = x5
  for (x[ 6]=0; x[ 6]<k; ++(x[ 6]))
  for (x[ 7]=0; x[ 7]<k; ++(x[ 7]))
  {    x[ 8] = ((x[6]+x[7] == 3) ? 1 :0); // f2(x6,x7) = x8
    //for (int i=0; i<k; ++i)
    //  y[i] = t[9*x[i]+3*x[i+3]+x[i+6]];
    // OR
    // y[0] = t[9*x[0]+3*x[3]+x[6]] //  t(x0,x3,x6)
    // y[1] = t[9*x[1]+3*x[4]+x[7]] //  t(x1,x4,x7)
    // y[2] = t[9*x[2]+3*x[5]+x[8]] //  t(x2,x5,x8)
    // We inline these values directly into the check of the commutation condition:
    if( ((t[9*x[0]+3*x[3]+x[6]] + t[9*x[1]+3*x[4]+x[7]] == 3) ? 1:0)  != t[9*x[2]+3*x[5]+x[8]])
    {
      // if non-commutation can be inferred, show the reason and stop:
      std::cout << "problematic matrix:" << std::endl;
      for(int i = 0; i<3;++i)
      {
        for(int j = 0; j<3;++j)
          std::cout << x[3*i+j];
        std::cout << std::endl;
      }
      std::cout << "results of t" << std::endl;
      std::cout << t[9*x[0]+3*x[3]+x[6]]
                << t[9*x[1]+3*x[4]+x[7]]
                << t[9*x[2]+3*x[5]+x[8]] << std::endl;
      return false;
    }
  }}}
  // If all matrices have passed the commutation test, we return true.
  return true;
}

void output_z3_tests()
/* An unrelated auxiliary function printing some parts of the file
 * binaryfunccommutingT.z3 (the many tests towards the end, showing
 * that actually all functions listed in Lemma 6 really commute with
 * Snow's quaternary function T.*/
{
  int v[4];
  for (v[0]=0; v[0]<k; ++(v[0]))
  for (v[1]=0; v[1]<k; ++(v[1]))
  for (v[2]=0; v[2]<k; ++(v[2]))
  for (v[3]=0; v[3]<k; ++(v[3]))
  {
    std::cout <<
      "    (push)" << std::endl <<
      "      (assert  (conj4 (= a02 v" << v[0] <<
                            ") (= a20 v" << v[1] <<
                            ") (= a12 v" << v[2] <<
                            ") (= a21 v" << v[3] << ")))" << std::endl <<
      "      (check-sat)" << std::endl <<
      "    (pop)" << std::endl;
  }
  std::cout << std::endl;
  for (v[0]=0; v[0]<k; ++(v[0]))
  for (v[1]=0; v[1]<k; ++(v[1]))
  for (v[2]=0; v[2]<k; ++(v[2]))
  for (v[3]=0; v[3]<k; ++(v[3]))
  {
    std::cout << v[0] << v[1] << v[2] << v[3] << std::endl;
  }
  std::cout << std::endl;
  for (v[0]=0; v[0]<k; ++(v[0]))
  for (v[1]=0; v[1]<k; ++(v[1]))
  for (v[2]=0; v[2]<k; ++(v[2]))
  for (v[3]=0; v[3]<k; ++(v[3]))
  {
    bool output = true;
    for (int i = 0; i < 4; ++i)
    {
      if (v[i] != 0) // hence v[i] is in {1,2}
      {
        for (int j=i+1; j<4; ++j)
        {
          if (v[j] != 0 and v[j] != v[i])
          {
            //we have a bad tuple that should not be output
            output = false;
            break;
          }
        }
        break;
      }
    }
    if (output)
    {
      std::cout <<
        "    (push)" << std::endl <<
        "      (assert  (conj4 (= a02 v" << v[0] <<
                              ") (= a20 v" << v[1] <<
                              ") (= a12 v" << v[2] <<
                              ") (= a21 v" << v[3] << ")))" << std::endl <<
        "      (check-sat)" << std::endl <<
        "    (pop)" << std::endl;
      //std::cout << v[0] << v[1] << v[2] << v[3] << std::endl;
    }
  }
}

void findallunaries()  // output T*(¹)
/* Iterate over (the value tables of) all unary operations on {0,1,2}
 * and output those to standard output that commute with Snow's T.
 * This can be used to verify the correctness of Lemma 4 for k=3.*/
{
  int S[k] = {0};
  for (S[0]=0; S[0]<k; ++(S[0]))
  for (S[1]=0; S[1]<k; ++(S[1]))
  for (S[2]=0; S[2]<k; ++(S[2]))
    if (commuteT1(S))
    {
      for (int i=0; i<k; ++i)
        std::cout << S[i];
      std::cout << std::endl;
    }
}

void findallbinaries()  // output T*(²)
/* Iterate over (the value tables of) all binary operations on {0,1,2}
 * and output those to standard output that commute with Snow's T.
 * Each binary operation is output as a (3×3)-operation table.
 * This can be used to verify the correctness of Lemma 6.*/
{
  int B[k*k] = {0};
  for (B[0]=0; B[0]<k; ++(B[0]))
  for (B[1]=0; B[1]<k; ++(B[1]))
  for (B[2]=0; B[2]<k; ++(B[2]))
  for (B[3]=0; B[3]<k; ++(B[3]))
  for (B[4]=0; B[4]<k; ++(B[4]))
  for (B[5]=0; B[5]<k; ++(B[5]))
  for (B[6]=0; B[6]<k; ++(B[6]))
  for (B[7]=0; B[7]<k; ++(B[7]))
  for (B[8]=0; B[8]<k; ++(B[8]))
    if (commuteT2(B))
    {
      for (int i=0; i<k; ++i)
      {
        for (int j=0; j<k; ++j)
          std::cout << B[3*i+j];
        std::cout << std::endl;
      }
      std::cout << std::endl;
    }
}

void writeallbinariesforz3() // output T*(²) in the SMT-LIB2.0 dialect understood by the Z3 theorem prover
/* This is an auxiliary function to produce parts of the file
 * func_Tc2c2.z3 , where a binary operation is sought that commutes
 * with all 65 binary functions in T*(²) given in Lemma 6.
 *
 * Specifically we determine all binary operations in T*(²) and for
 * each of the output a definition in the SMT-LIB2.0 dialect understood
 * by the Z3 theorem prover. Moreover, we assert in this language that
 * some binary operation f commutes with each of the 65 functions.*/
{
  int B[k*k] = {0};
  unsigned int l=1;
  for (B[0]=0; B[0]<k; ++(B[0]))
  for (B[1]=0; B[1]<k; ++(B[1]))
  for (B[2]=0; B[2]<k; ++(B[2]))
  for (B[3]=0; B[3]<k; ++(B[3]))
  for (B[4]=0; B[4]<k; ++(B[4]))
  for (B[5]=0; B[5]<k; ++(B[5]))
  for (B[6]=0; B[6]<k; ++(B[6]))
  for (B[7]=0; B[7]<k; ++(B[7]))
  for (B[8]=0; B[8]<k; ++(B[8]))
    if (commuteT2(B))
    {
      std::cout << "; define a binary function s" << l << std::endl;
      std::cout << "(declare-fun s" << l <<" (A A) A)" << std::endl;
      for (int i=0; i<k; ++i)
      for (int j=0; j<k; ++j)
      {
        std::cout << "(assert (= (s"<<l<<" v"<<i<<" v"<<j<<") v"
                  << B[3*i+j]<<"))" << std::endl;
      }
      ++l;
    }
  std::cout << ";" << std::endl;
  for (unsigned int i=1; i<l; ++i)
  {
    std::cout << "; assert that f commutes with s"<< i << std::endl;
    std::cout << "(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  "
              << "(= (s"<<i<<" (f a1 a2) (f a3 a4)) (f (s"<<i<<" a1 a3) (s"<<i<<" a2 a4)))))"
              << std::endl;
  }
}

void writeallbinariesforternaries()
/* Iterate over (the value tables of) all binary operations on {0,1,2}
 * and output those to standard output that commute with Snow's T.
 * Each binary operation is printed in one line as a comma separated
 * list of 9 values, enumerating the operation table row-wise.
 * The result has been used in the code for the function
 * findallternaries_optimised() for the definition of the array bindata.*/
{
  int B[k*k] = {0};
  unsigned int l=1;
  for (B[0]=0; B[0]<k; ++(B[0]))
  for (B[1]=0; B[1]<k; ++(B[1]))
  for (B[2]=0; B[2]<k; ++(B[2]))
  for (B[3]=0; B[3]<k; ++(B[3]))
  for (B[4]=0; B[4]<k; ++(B[4]))
  for (B[5]=0; B[5]<k; ++(B[5]))
  for (B[6]=0; B[6]<k; ++(B[6]))
  for (B[7]=0; B[7]<k; ++(B[7]))
  for (B[8]=0; B[8]<k; ++(B[8]))
    if (commuteT2(B))
    {
      for (int i=0; i<k; ++i)
      for (int j=0; j<k; ++j)
      {
        std::cout << B[3*i+j]<<", ";
      }
      std::cout << std::endl;
      ++l;
    }
}

void findallternaries() // output T*(³)
/* Iterate over (the value tables of) all ternary operations on {0,1,2}
 * and output those to standard output that commute with Snow's T.
 * This approach took way too long. So it had to be abandoned. */
{
  int B[k*k*k] = {0};
  B[0]=0;
  //for (B[ 0]=0; B[ 0]<k; ++(B[ 0]))
  for (B[ 1]=0; B[ 1]<2; ++(B[ 1]))
  for (B[ 2]=0; B[ 2]<k; ++(B[ 2]))
  for (B[ 3]=0; B[ 3]<2; ++(B[ 3]))
  for (B[ 4]=0; B[ 4]<2; ++(B[ 4]))
  for (B[ 5]=0; B[ 5]<k; ++(B[ 5]))
  for (B[ 6]=0; B[ 6]<k; ++(B[ 6]))
  for (B[ 7]=0; B[ 7]<k; ++(B[ 7]))
  for (B[ 8]=0; B[ 8]<k; ++(B[ 8]))
  for (B[ 9]=0; B[ 9]<2; ++(B[ 9]))
  for (B[10]=0; B[10]<2; ++(B[10]))
  for (B[11]=0; B[11]<k; ++(B[11]))
  for (B[12]=0; B[12]<2; ++(B[12]))
  for (B[13]=0; B[13]<2; ++(B[13]))
  for (B[14]=0; B[14]<k; ++(B[14]))
  for (B[15]=0; B[15]<k; ++(B[15]))
  for (B[16]=0; B[16]<k; ++(B[16]))
  for (B[17]=0; B[17]<k; ++(B[17]))
  for (B[18]=0; B[18]<k; ++(B[18]))
  for (B[19]=0; B[19]<k; ++(B[19]))
  for (B[20]=0; B[20]<k; ++(B[20]))
  for (B[21]=0; B[21]<k; ++(B[21]))
  for (B[22]=0; B[22]<k; ++(B[22]))
  for (B[23]=0; B[23]<k; ++(B[23]))
  for (B[24]=0; B[24]<k; ++(B[24]))
  for (B[25]=0; B[25]<k; ++(B[25]))
  for (B[26]=0; B[26]<k; ++(B[26]))
    if (commuteT3(B))
    {
      for (int l=0; l<k; ++l)
      {
        for (int i=0; i<k; ++i)
        for (int j=0; j<k; ++j)
          std::cout << B[9*l+3*i+j];
        std::cout << " ";
      }
      std::cout << std::endl;
    }
}

void findallternaries_optimised()
/* Enumerate (the value tables of) all ternary operations on {0,1,2}
 * that commute with Snow's T, that is T*(³), using the method
 * described in Remark 13.
 * This results in 1048578 ternary operations. */
{
  const int numbin = 65;  // the number of operations in T*(²)
  int B[k*k*k] = {0};     // value table of a ternary operation
  B[0]=0;
  int bindata[numbin*k*k] =
      {0, 0, 0, 0, 0, 0, 0, 0, 0,
       0, 0, 0, 0, 0, 0, 0, 0, 1,
       0, 0, 0, 0, 0, 0, 0, 0, 2,
       0, 0, 0, 0, 0, 0, 0, 1, 0,
       0, 0, 0, 0, 0, 0, 0, 1, 1,
       0, 0, 0, 0, 0, 0, 0, 2, 0,
       0, 0, 0, 0, 0, 0, 0, 2, 2,
       0, 0, 0, 0, 0, 0, 1, 0, 0,
       0, 0, 0, 0, 0, 0, 1, 0, 1,
       0, 0, 0, 0, 0, 0, 1, 1, 0,
       0, 0, 0, 0, 0, 0, 1, 1, 1,
       0, 0, 0, 0, 0, 0, 2, 0, 0,
       0, 0, 0, 0, 0, 0, 2, 0, 2,
       0, 0, 0, 0, 0, 0, 2, 2, 0,
       0, 0, 0, 0, 0, 0, 2, 2, 2,
       0, 0, 0, 0, 0, 1, 0, 0, 0,
       0, 0, 0, 0, 0, 1, 0, 0, 1,
       0, 0, 0, 0, 0, 1, 0, 1, 0,
       0, 0, 0, 0, 0, 1, 0, 1, 1,
       0, 0, 0, 0, 0, 1, 1, 0, 0,
       0, 0, 0, 0, 0, 1, 1, 0, 1,
       0, 0, 0, 0, 0, 1, 1, 1, 0,
       0, 0, 0, 0, 0, 1, 1, 1, 1,
       0, 0, 0, 0, 0, 2, 0, 0, 0,
       0, 0, 0, 0, 0, 2, 0, 0, 2,
       0, 0, 0, 0, 0, 2, 0, 2, 0,
       0, 0, 0, 0, 0, 2, 0, 2, 2,
       0, 0, 0, 0, 0, 2, 2, 0, 0,
       0, 0, 0, 0, 0, 2, 2, 0, 2,
       0, 0, 0, 0, 0, 2, 2, 2, 0,
       0, 0, 0, 0, 0, 2, 2, 2, 2,
       0, 0, 0, 1, 1, 1, 2, 2, 2,
       0, 0, 1, 0, 0, 0, 0, 0, 0,
       0, 0, 1, 0, 0, 0, 0, 0, 1,
       0, 0, 1, 0, 0, 0, 0, 1, 0,
       0, 0, 1, 0, 0, 0, 0, 1, 1,
       0, 0, 1, 0, 0, 0, 1, 0, 0,
       0, 0, 1, 0, 0, 0, 1, 0, 1,
       0, 0, 1, 0, 0, 0, 1, 1, 0,
       0, 0, 1, 0, 0, 0, 1, 1, 1,
       0, 0, 1, 0, 0, 1, 0, 0, 0,
       0, 0, 1, 0, 0, 1, 0, 0, 1,
       0, 0, 1, 0, 0, 1, 0, 1, 0,
       0, 0, 1, 0, 0, 1, 0, 1, 1,
       0, 0, 1, 0, 0, 1, 1, 0, 0,
       0, 0, 1, 0, 0, 1, 1, 0, 1,
       0, 0, 1, 0, 0, 1, 1, 1, 0,
       0, 0, 1, 0, 0, 1, 1, 1, 1,
       0, 0, 2, 0, 0, 0, 0, 0, 0,
       0, 0, 2, 0, 0, 0, 0, 0, 2,
       0, 0, 2, 0, 0, 0, 0, 2, 0,
       0, 0, 2, 0, 0, 0, 0, 2, 2,
       0, 0, 2, 0, 0, 0, 2, 0, 0,
       0, 0, 2, 0, 0, 0, 2, 0, 2,
       0, 0, 2, 0, 0, 0, 2, 2, 0,
       0, 0, 2, 0, 0, 0, 2, 2, 2,
       0, 0, 2, 0, 0, 2, 0, 0, 0,
       0, 0, 2, 0, 0, 2, 0, 0, 2,
       0, 0, 2, 0, 0, 2, 0, 2, 0,
       0, 0, 2, 0, 0, 2, 0, 2, 2,
       0, 0, 2, 0, 0, 2, 2, 0, 0,
       0, 0, 2, 0, 0, 2, 2, 0, 2,
       0, 0, 2, 0, 0, 2, 2, 2, 0,
       0, 0, 2, 0, 0, 2, 2, 2, 2,
       0, 1, 2, 0, 1, 2, 0, 1, 2};
  //put all binary funcs in T*(²) in a numbin×9 matrix
  int binaries[numbin][k*k];
  for (int i=0; i<numbin; ++i)
  for (int j=0; j<k*k; ++j)
    binaries[i][j] = bindata[9*i+j];
  int indices12[k*k] = {0,1,2,12,13,14,24,25,26}; //identification of x1=x2
  int indices23[k*k] = {0,4,8,9,13,17,18,22,26};  //identification of x2=x3
  int indices13[k*k] = {0,3,6,10,13,16,20,23,26}; //identification of x1=x3
  for (int a = 0; a < numbin; ++a)      // iterate over T*(²) to fill values of tuples of the form (x,x,y)
  {
    for (int l = 0; l < k*k; ++l)       // fill values of all (x,x,y)-tuples
      B[indices12[l]] = binaries[a][l];
    for (int b = 0; b < numbin; ++b)    // iterate over T*(²) to fill values of tuples of the form (x,y,y)
    {
      if ((binaries[b][0] != binaries[a][0]) or
          (binaries[b][4] != binaries[a][4]) or           // only consider those that agree with the values already prescribed
          (binaries[b][8] != binaries[a][8])) continue;   // on the three tuples of the form (x,x,x)
      for (int l = 0; l < k*k; ++l)     // fill values of all (x,y,y)-tuples
        B[indices23[l]] = binaries[b][l];
      for (int c = 0; c < numbin; ++c)  // iterate over T*(²) to fill values of tuples of the form (x,y,x)
      {
        if ((binaries[c][0] != binaries[a][0]) or
            (binaries[c][4] != binaries[a][4]) or         // only consider those that agree with the values already prescribed
            (binaries[c][8] != binaries[a][8])) continue; // on the three tuples of the form (x,x,x)
        for (int l = 0; l < k*k; ++l)   // fill values of all (x,y,x)-tuples
          B[indices13[l]] = binaries[c][l];
        // Next: fill the values of the remaining triples with pairwise distinct entries.
        // These are: 5,7,11,15,19,21
        for (B[ 5]=0; B[ 5]<k; ++(B[ 5]))
        for (B[ 7]=0; B[ 7]<k; ++(B[ 7]))
        for (B[11]=0; B[11]<k; ++(B[11]))
        for (B[15]=0; B[15]<k; ++(B[15]))
        for (B[19]=0; B[19]<k; ++(B[19]))
        for (B[21]=0; B[21]<k; ++(B[21])) // Now the ternary operation B is completely defined
        {
          if (commuteT3(B))               // Check whether it commutes with T.
          {
            for (int l=0; l<k; ++l)       // If yes, output it as three blocks of nine values each, separated by a space; one function per line.
            {
              for (int i=0; i<k; ++i)
              for (int j=0; j<k; ++j)
                std::cout << B[9*l+3*i+j];
              std::cout << " ";
            }
            std::cout << std::endl;
          }
        }
      }
    }
  }
}

void readTcent3(char const* fname)
// Tests if the function f₂ (from Lemma 12) given by
// f₂(x,y) = 1 if {x,y} = {1,2}
// f₂(x,y) = 0 otherwise
// commutes with every ternary function in the centraliser of T,
// that is, if f₂ ∈ T*(³)*.
//
// The functions in T*(³)* are read from the file named fname
// whose number of lines is hard coded below.
// Each line should consist of 3 9-digit integers separated by spaces,
// e.g., "000000111 000001010 011000111", and only the digits 0,1,2 are
// allowed.
// A suitable input file is Tcent3_sorted.txt
{
  const unsigned int lines = 1048578; // number of lines of the file (use wc -l)
  std::ifstream infile(fname);
  unsigned int l = 0;
  int data[k];
  const int base=10;
  const int ksquared=k*k;
  bool f2commuteswithallternariesinTcent3 = true;
  while (infile.good() && l<lines)
  {
    for (int i = 0; i < k; ++i)
    {
      infile >> data[i];
      if (data[i]<0)
        std::cerr << "ERROR: file input corrupted, read a negative number " << std::endl;
      if (infile.eof())
      {
        if (i != 0)
          std::cerr << "ERROR: End of file too early. Number of numbers is not divisible by 3." << std::endl;
        break;
      }
      if (infile.fail())
      {
        std::cerr << "ERROR: Could not read from file." << fname << std::endl;
        break;
      }
    }
    //read 3 numbers successfully
    int ternary[k*ksquared];
    for (int i =0;i<k;++i)
    {
      int l = (i+1)*ksquared;
      for (int j=0;j<ksquared;++j)
      {
        --l;
        ternary[l] = data[i]%base;
        data[i] /= base;
      }
      if ( data[i] != 0)
        std::cerr << "ERROR: still remaining digits, read too large number" << std::endl;
      // reconstructed original digits
    }
    // reconstructed ternary function, can now be used
    if (! commutef2ternary(ternary)) // If the current ternary function does not commute with f₂, complain and stop
    {
      f2commuteswithallternariesinTcent3 = false;
      std::cout << "RESULT: f2 is not the right candidate," << std::endl
                << "        since it does not commute with the following" << std::endl
                << "        ternary t:" << std::endl
                << "        ";
      for (int i =0; i< k*ksquared; ++i)
      {
        std::cout << ternary[i];
        if (i%ksquared  + 1 == ksquared)
          std::cout << " ";
      }
      std::cout << std::endl;
      break;
    }
    if (infile.eof() || infile.fail())
      break;
    ++l;
  }
  infile.close();
  // If all ternary operations read have successfully passed the commutation test, acknowledge that f₂ is a suitable candidate.
  if (f2commuteswithallternariesinTcent3)
    std::cout << "RESULT: f2 commutes with every ternary t in T*" << std::endl;
  return ;
}

int main()
{
  //# Uncomment suitable lines before compilation to achieve different tasks
  //# All output goes to standard output, errors go to standard error.
  //# If need be redirect output to a file of your choice. 

  //# TASK 0: auxiliary outputs for binaryfunccommutingT.z3
  //#########
      //output_z3_tests();
      //std::cout << std::endl;
      //std::cout << std::endl<< "------------------" << std::endl;

  //# TASK 1: output T*(¹)
  //#########
      //std::cout << std::endl<< "unaries:" << std::endl;
      //findallunaries();
      //std::cout << std::endl<< "------------------" << std::endl;

  //# TASK 2: output T*(²)
  //#########
      //std::cout << std::endl<< "binaries:" << std::endl;
      //findallbinaries();
      //std::cout << std::endl<< "------------------" << std::endl;

  //# TASK 3: output T*(²) in SMT-LIB2.0 format for use in func_Tc2c2.z3
  //#########
      //std::cout << std::endl<< ";binaries for Z3:" << std::endl;
      //writeallbinariesforz3(); 
      //std::cout << std::endl<< ";------------------" << std::endl;

  //# TASK 4: output T*(³)
  //#########
      //std::cout << std::endl<< "ternaries:" << std::endl;
      //findallternaries(); // too slow, don't use!
      //writeallbinariesforternaries(); // auxiliary subtask to write the code for findallternaries_optimised()

      //findallternaries_optimised();   // redirecting output returns "Tcent3.txt", which can be sorted to "Tcent3_sorted.txt"
      readTcent3("Tcent3_sorted.txt");  // Check if f₂ from Lemma 12 is in T*(³)*. Answer: positive.
  return 0;
}

