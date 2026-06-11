// Programme written by Mike Behrisch, https://orcid.org/0000-0003-0050-8085, (2020).
#include <iostream>
#include <cstdlib>
#include <string>
#include <fstream>
#include <limits> // for <std::streamsize>::max()
#include <time.h>
#include <vector>
#include <map>
#include <set>



void build_pp_formula(const char* ifname, const char* ofname, const char* z3name);
void build_pp_formula_for_hard_coded_rho_sigma();
void transform_rho_into_rows();
void transform_sigma_into_rows();
unsigned long power(int base, int exp);
int read_input_file(const char* fname);
void debug__output_data();

//Try to find some σ in InvPol{ρ}

typedef std::vector<int> intvec;
typedef std::map<intvec,int> tuplemap;
typedef std::set<intvec> tupleset;
typedef std::vector<intvec> rowrel;
const int s = 81; // number of tuples in ρ
const int m = 5;  // arity of ρ
const int n = 9;  // number of tuples in σ
const int q = 3;  // arity of σ
int card = 0;     // cardinality of the carrier set

// relation ρ one column (tuple) after the other
//int rho[m*s] = {0, 1, 0, 1,
//                0, 0, 0, 0,
//                1, 1, 0, 0};
int rho[m*s] = {
                0,0,0,0,0,
                0,0,0,1,0,
                0,0,0,2,0,
                0,0,1,0,0,
                0,0,1,1,0,
                0,0,1,2,0,
                0,0,2,0,0,
                0,0,2,1,0,
                0,0,2,2,0,
                0,1,0,0,0,
                0,1,0,1,0,
                0,1,0,2,0,
                0,1,1,0,0,
                0,1,1,1,0,
                0,1,1,2,0,
                0,1,2,0,0,
                0,1,2,1,0,
                0,1,2,2,0,
                0,2,0,0,0,
                0,2,0,1,0,
                0,2,0,2,0,
                0,2,1,0,0,
                0,2,1,1,0,
                0,2,1,2,0,
                0,2,2,0,0,
                0,2,2,1,0,
                0,2,2,2,0,
                1,0,0,0,0,
                1,0,0,1,0,
                1,0,0,2,0,
                1,0,1,0,0,
                1,0,1,1,0,
                1,0,1,2,0,
                1,0,2,0,0,
                1,0,2,1,0,
                1,0,2,2,0,
                1,1,0,0,0,
                1,1,0,1,0,
                1,1,0,2,0,
                1,1,1,0,0,
                1,1,1,1,0,
                1,1,1,2,0,
                1,1,2,0,0,
                1,1,2,1,0,
                1,1,2,2,1,
                1,2,0,0,0,
                1,2,0,1,0,
                1,2,0,2,0,
                1,2,1,0,0,
                1,2,1,1,0,
                1,2,1,2,1,
                1,2,2,0,0,
                1,2,2,1,0,
                1,2,2,2,0,
                2,0,0,0,0,
                2,0,0,1,0,
                2,0,0,2,0,
                2,0,1,0,0,
                2,0,1,1,0,
                2,0,1,2,0,
                2,0,2,0,0,
                2,0,2,1,0,
                2,0,2,2,0,
                2,1,0,0,0,
                2,1,0,1,0,
                2,1,0,2,0,
                2,1,1,0,0,
                2,1,1,1,0,
                2,1,1,2,0,
                2,1,2,0,0,
                2,1,2,1,0,
                2,1,2,2,0,
                2,2,0,0,0,
                2,2,0,1,0,
                2,2,0,2,0,
                2,2,1,0,0,
                2,2,1,1,0,
                2,2,1,2,0,
                2,2,2,0,0,
                2,2,2,1,0,
                2,2,2,2,0
                };
// relation σ one column (tuple) after the other
//int sigma[q*n] = {0,0,
//                  1,0};
int sigma[q*n] = {0,0,0,
                  0,1,0,
                  0,2,0,
                  1,0,0,
                  1,1,0,
                  1,2,1,
                  2,0,0,
                  2,1,1,
                  2,2,0};
int z[m][s];
rowrel r;
std::vector<rowrel> list_of_relations;
std::vector<intvec> list_of_raw_relations;
intvec arities;
intvec cardinalities;

void debug(const char* s)
{
  std::cout << "DEBUG: " << s << std::endl;
}

int read_input_file(const char* fname)
{
  std::ifstream infile(fname,std::fstream::in);
  if (infile.fail())
  {
    std::cerr << "ERROR: Could not open file " << fname << std::endl;
    return 1;
  }
  std::cerr << "Input file " << fname << " opened successfully." << std::endl;
  

  const int toplines = 51;
  for( int i=0; i< toplines; ++i)  // ignore n lines
  {
    infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');

    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       It should start with at least " << toplines
                << " lines that are ignored by the programme." << std::endl;
      infile.close();
      return 2;
    }
  }
  infile >> card;
  if ((infile>>std::ws).fail())
  {
    std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
    std::cerr << "       Expected the cardinality of the carrier set (a single integer followed by a line break) here." << std::endl;
    infile.close();
    return 3;
  }
  infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');
  if ((infile>>std::ws).fail())
  {
    std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
    std::cerr << "       Expected a line after the cardinality of the base set." << std::endl;
    infile.close();
    return 4;
  }
  int number_rels=0;
  infile >> number_rels;
  if ((infile>>std::ws).fail())
  {
    std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
    std::cerr << "       Expected the number of relations (a single integer followed by a line break) here." << std::endl;
    infile.close();
    return 5;
  }
  list_of_relations.reserve(number_rels);
  list_of_raw_relations.reserve(number_rels+1);
  arities.reserve(number_rels+1);
  cardinalities.reserve(number_rels+1);
  for (int i=0; i < number_rels; ++i)
  {
    for (int j=0; j<2; ++j)
    {
      infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');
      if ((infile>>std::ws).fail())
      {
        std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
        std::cerr << "       Expected two lines at the beginning of relation " << (i+1) << '.' << std::endl;
        infile.close();
        return 6;
      }
    }
    int arity=0;
    infile >> arity;
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected the arity of relation " << (i+1)
                << " (a single integer followed by a line break) here." << std::endl;
      infile.close();
      return 7;
    }
    arities.push_back(arity);
    infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected a line after the arity of relation "
                << (i+1) << '.' << std::endl;
      infile.close();
      return 8;
    }
    int rcard = 0;
    infile >> rcard;
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected the cardinality of relation " << (i+1)
                << " (a single integer followed by a line break) here." << std::endl;
      infile.close();
      return 9;
    }
    cardinalities.push_back(rcard);
    infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected a line after the cardinality of relation "
                << (i+1) << '.' << std::endl;
      infile.close();
      return 10;
    }
    const int number_elems = rcard*arity;
    intvec colrel;
    colrel.reserve(number_elems);
    for (int t=0; t<rcard; ++t)
      for (int j=0; j<arity; ++j)
      {
        int elem=0;
        infile >> elem >> std::ws;
        if ( infile.fail() )
        {
          std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
          std::cerr << "       Expected " << number_elems
                    << " integer values (separated by a single <space> or <tab> or <newline>) to make up the tuples in relation "
                    << (i+1) << '.' << std::endl;
          infile.close();
          return 11;
        }
        colrel.push_back(elem);
      }  
    list_of_raw_relations.push_back(colrel);
    rowrel rel;
    rel.reserve(arity);
    // we need the relations as a vector with arity rows of length
    // rcard, but get it as a collection of rcard columns of length
    // arity, so we need to transpose the situation
    for (int rr=0; rr < arity; ++rr)
    {
      intvec tuple;
      tuple.reserve(rcard);
      for (int j=0; j<rcard; ++j)
      {
        tuple.push_back(colrel[j*arity+rr]);
      }
      rel.push_back(tuple);
    }
    list_of_relations.push_back(rel);
  }
  // σ
  {
    for (int j=0; j<2; ++j)
    {
      infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');
      if ((infile>>std::ws).fail())
      {
        std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
        std::cerr << "       Expected two lines at the beginning of the goal relation." << std::endl;
        infile.close();
        return 12;
      }
    }
    int arity=0;
    infile >> arity;
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected the arity of the goal relation (a single integer followed by a line break) here." << std::endl;
      infile.close();
      return 13;
    }
    arities.push_back(arity);
    infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected a line after the arity of the goal relation." << std::endl;
      infile.close();
      return 14;
    }
    int rcard = 0;
    infile >> rcard;
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected the cardinality of the goal relation (a single integer followed by a line break) here." << std::endl;
      infile.close();
      return 15;
    }
    cardinalities.push_back(rcard);
    infile.ignore(std::numeric_limits <std::streamsize>::max(), '\n');
    if ((infile>>std::ws).fail())
    {
      std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
      std::cerr << "       Expected a line after the cardinality of the goal relation." << std::endl;
      infile.close();
      return 16;
    }
    const int number_elems = rcard*arity;
    intvec colrel;
    colrel.reserve(number_elems);
    for (int t=0; t<rcard; ++t)
      for (int j=0; j<arity; ++j)
      {
        int elem=0;
        infile >> elem >> std::ws;
        if ( infile.fail() )
        {
          std::cerr << "ERROR: Input file " << fname << " corrupted." << std::endl;
          std::cerr << "       Expected " << number_elems
                    << " integer values (separated by a single <space> or <tab> or <newline>) to make up the tuples in the goal relation."
                    << std::endl;
          infile.close();
          return 17;
        }
        colrel.push_back(elem);
      }  
    list_of_raw_relations.push_back(colrel); // σ is stored among the list of raw relations
    r.reserve(arity);
    // we need the relations as a vector with arity rows of length
    // rcard, but get it as a collection of rcard columns of length
    // arity, so we need to transpose the situation
    for (int rr=0; rr < arity; ++rr)
    {
      intvec tuple;
      tuple.reserve(rcard);
      for (int j=0; j<rcard; ++j)
        tuple.push_back(colrel[j*arity+rr]);
      r.push_back(tuple);
    }
    // σ does not belong to the list of atomic input relations: NO list_of_relations.push_back(r);
  }

  infile.close();
  if (infile.fail())
  {
    std::cerr << "ERROR: Could not close file " << fname << std::endl;
    return 18;
  }
  std::cerr << "Input file " << fname << " closed successfully." << std::endl;
  return 0;
}

void debug__output_data()
{
  const int nrel = list_of_relations.size();
  std::cout
  << "We read the following data from the file:" << std::endl
  << "The cardinality of the carrier set is " << card << "." << std::endl
  << "We have " << nrel << " relations." << std::endl;
  {int i=0;
  for (std::vector<rowrel>::const_iterator rel = list_of_relations.cbegin();
                                      rel != list_of_relations.cend();
                                      ++rel,++i)
  {
    std::cout << "Relation " << (i+1) << " has cardinality " << cardinalities[i] << '.' << std::endl; 
    std::cout << "Relation " << (i+1) << " has arity " << arities[i] << '.' << std::endl; 
    std::cout << "Relation " << (i+1) << " has the following tuples as rows:" << std::endl; 
    for (rowrel::const_iterator tuple = rel->cbegin(); tuple!=rel->cend(); ++tuple)
    {
      for (intvec::const_iterator elem = tuple->cbegin(); elem!=tuple->cend(); ++elem)
        std::cout << *elem << ' ';
      std::cout << std::endl;
    }
  }
  std::cout << "The goal relation has cardinality " << cardinalities[i] << '.' << std::endl;
  std::cout << "The goal relation has arity " << arities[i] << '.' << std::endl;
  std::cout << "The goal relation has the following tuples as rows:" << std::endl;
  for (rowrel::const_iterator tuple = r.cbegin(); tuple!=r.cend(); ++tuple)
  {
    for (intvec::const_iterator elem = tuple->cbegin(); elem!=tuple->cend(); ++elem)
      std::cout << *elem << ' ';
    std::cout << std::endl;
  }
  }
  std::cout << "---------------------------" << std::endl;
}

void transform_rho_into_rows()
{
  for (int i=0;i<m;++i)
    for (int j=0; j<s; ++j)
      z[i][j] = rho[j*m+i];
}

void transform_sigma_into_rows()
{
  r.reserve(q);
  for (int i=0;i<q;++i)
  {
    intvec ri; 
    ri.reserve(n);
    for (int j=0; j<n; ++j)
      ri.push_back(sigma[j*q+i]);
    r.push_back(ri);
  }
}

unsigned long power(int base, int exp)
{
  unsigned long pow = 1;
  for (int i=0; i<exp;++i)
    pow *= base;
  return pow;
}

void build_pp_formula(const char* ifname, const char* ofname, const char* z3name)
// This should become the generic algorithm reading relations from the
// file input.txt
{
  //read input file, getting many ρs (stored in "list_of_relations") and one σ (stored in "r")
  const int read_fine = read_input_file(ifname);
  if (read_fine!=0)
  {
    std::cerr << "ERROR: Input file " << ifname << "could not be read correctly. (Error value = "
              << read_fine << ")" << std::endl;
    std::cerr << "       We will not attempt to construct a pp-formula." << std::endl;
    std::cerr << "ABORT!" << std::endl;
    return;
  }

  debug__output_data();
  const int nrels = list_of_relations.size();
  const int n = cardinalities[nrels]; // the number of columns of σ
  const int q = arities[nrels]; // the number of rows of σ
  int d=0; // number of distinct rows of length n produced by iterating
           // over all ρ-matrices, and all possible ρ
  // L vector of length d of tuples of length n
  tuplemap L;
  // a collection containing collections of atoms for each individual ρ
  std::vector<tupleset> allatoms;
  allatoms.reserve(nrels);
  {int i=0;
  for (std::vector<rowrel>::const_iterator rel = list_of_relations.cbegin();
                                           rel != list_of_relations.cend();
                                           ++rel,++i)
  {
    const int m = arities[i];
    const int s = cardinalities[i];
    // A set of tuples of length m (the arity of ρ) containing variable
    // (indices); the tuples will form the atoms using the current ρ in the
    // formula to be constructed
    tupleset A;
    // n is the cardinality of σ
    // s is the cardinality of the current ρ, called "rel"
    // run through all maps l: n→s (i.e. all matrices with columns from ρ)
    // prepare arrays with upper and lower bound for the iterations
    int upper[n];
    for (int i=0; i<n;++i)
      upper[i]=s;
    int l[n];
    for (int i=0; i<n;++i)
      l[i]=0;
    while(s>0) // make sure we do not run this loop if s == 0
    {
      intvec atom;
      atom.reserve(m);
      for (rowrel::const_iterator zi = rel->cbegin(); zi!=rel->cend(); ++zi)
      {
        // search v_i = z_i∘l where z_i are rows of ρ
        intvec ziol;
        ziol.reserve(n);
        for (int j=0; j<n; ++j)
          ziol.push_back((*zi)[l[j]]);
        tuplemap::const_iterator Lj = L.find(ziol);
        if (Lj != L.cend()) // z_i∘l found in L
        {
          // being found necessitates a variable identification in the
          // current atom with variables in previously constructed atoms
          atom.push_back(Lj->second);
        }
        else
        {
          // no being found a new variable x_d is introduced in the
          // current atom
          atom.push_back(d);
          // the previously unseen row ziol (z_i∘λ) needs to be
          // recorded and associated with the variable x_d
          L.insert(std::pair<intvec,int>(ziol,d));
          // the fresh variable is now bigger by one
          ++d;
        }
      }
      // atom with m variable indices <d has now been created
      A.insert(atom); // if it's already present nothing will happen, hopefully

      //handle incrementation
      bool done=false;  // assume we are not done yet, but check condition
      for(int i=n-1; i>=0; --i)
      {
        l[i]++;
        if (l[i] >= upper[i]) // overflow happens
        {  
          l[i]=0;     // re-initialise the variable, increment the next outer one
          if (i==0) // we have reached the top of the outermost loop, so end of the whole loop
            done = true;
        }
        else               // no more overflow, so done with incrementing
          break;
      }
      if(done) break;
    } // done iterating over all column submatrices produced from the current ρ "rel"
    // Before continuing with the next ρ we store the atoms constructed for the current ρ
    allatoms.push_back(A);
  }
  }

  std::ofstream outfile (ofname, std::ofstream::out);
  std::ostream *output_pointer;
  if (outfile.fail())
  {
    std::cerr << "ERROR: Could not open file " << ofname << " for output." << std::endl;
    std::cerr << "       Using console output instead." << std::endl;
    output_pointer = &(std::cout);
  }
  else
  {
    output_pointer = &outfile;
    std::cerr << "Output file " << ofname << " opened successfully." << std::endl;
  }
  std::ostream &output = *output_pointer;

  // n is the cardinality of σ
  // q is the arity of σ
  // d is the number of distinct rows found in all constructed ρ-matrices
  // preprocessing before output happens
  bool existential[d];
  int tuple[q];
  for (int j=0; j<d; ++j) // initially assume that all variables introduced so far are existentially quantified
    existential[j] = true;
  int t=-1;
  for (int i=0; i<q; ++i) // could also iterate over the rows of σ, i.e. the collection "r"
  {
    //search for ri among the list of distinct rows Lj,  0 ≤ j < d
    tuplemap::const_iterator Lj = L.find(r[i]);
    if (Lj != L.cend()) // r[i] found in L
    {
      const int j = Lj->second; // found at position j, corresponding to variable x_j
      existential[j]=false;
      tuple[i] = j;             // we need to project the direct
                                // product of all the distinct ρ-atoms
                                // to variable x_j in position i of the
                                // tuple describing members of σ
    }
    else
    {
      tuple[i]=t;               // a variable that is not occuring
                                // among the ρ-atoms, so a fictitious one
      --t;
    }
  }
  // Finally, the output
  output << "{(";
  for (int i=0; i<q; ++i)
  {
    if (tuple[i]<0) output << "y" << -tuple[i];
    else output << "x" << tuple[i];
    if (i<q-1) output << ",";
  }
  output << ") in A^" << q << "  |  E ";
  for (int j=0; j<d; ++j)
    if (existential[j]) output << "x" << j << " ";
  output << " :  " << std::endl;
  // need to iterate over all ρ_i, then over the corresponding tupleset
  {int i=0;
  for (std::vector<tupleset>::const_iterator A = allatoms.cbegin();true; ++i)
  {
    // A is the ρ-th tupleset
    for (tupleset::const_iterator Aj = A->cbegin();true;)
    {
      output << "R" << (i+1) << "(";
      for (intvec::const_iterator Aji = Aj->cbegin();true;)
      {
        output << "x" << *Aji;
        ++Aji;
        if (Aji == Aj->cend())
          break;
        else
          output << ",";
      }
      output << ")";
      ++Aj;
      if (Aj == A->cend())
        break;
      else
        output << " /\\ " << std::endl;
    }
    ++A;
    if (A == allatoms.cend())
      break;
    else
      output << " /\\ " << std::endl;
  }
  }
  output << "}" << std::endl;

  outfile.close();
  if (outfile.fail())
  {
    std::cerr << "ERROR: Could not close file " << ofname << std::endl;
    return ;
  }
  std::cerr << "Output file " << ofname << " closed successfully." << std::endl;

  // Output the results such that they can be checked automatically by z3
  std::ofstream z3file (z3name, std::ofstream::out);
  if (z3file.fail())
  {
    std::cerr << "ERROR: Could not open file " << z3name << " for output." << std::endl;
    std::cerr << "       Using console output instead." << std::endl;
    output_pointer = &(std::cout);
  }
  else
  {
    output_pointer = &z3file;
    std::cerr << "Output file " << z3name << " opened successfully." << std::endl;
  }
  std::ostream &z3out = *output_pointer;
  // handle output in z3 format...
  z3out << "; vim: ft=smt2" << std::endl
        << "; copy this into https://www.rise4fun.com/z3" << std::endl
        << ";;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;" << std::endl
        << "(echo \"If the result is >>sat<<, everything is fine.\")" << std::endl
        << "(echo \"If the result is >>unsat<<, you are in trouble.\")" << std::endl
        << ";; define a finite domain" << std::endl;
  z3out << "(declare-datatypes () ((A";
  for (int i=0; i < card; ++i)
    z3out << " v" << i;
  z3out << ")))" << std::endl;
  {int i=0;
  for (std::vector<intvec>::const_iterator rel = list_of_raw_relations.cbegin();
                                           rel != list_of_raw_relations.cend();
                                           ++rel,++i)
  {
    if (i+1 < (int) list_of_raw_relations.size())
      z3out << ";; define the relation R" << (i+1) << std::endl;
    else
      z3out << ";; define the goal relation S (extend this definition manually if your input file only uses a proper generating system)" << std::endl;

    z3out << "(define-fun ";
    if (i+1 < (int) list_of_raw_relations.size())
      z3out << "R" << (i+1);
    else
      z3out << "S";
    z3out <<  " ( ";
    for (int j=0; j<arities[i]; ++j)
      z3out << "(x" << j << " A) ";
    z3out << ") Bool (or" << std::endl;
    {int index=0;
    for (int t=0; t<cardinalities[i]; ++t)  
    {
      z3out << "(and ";
      for (int j=0; j<arities[i]; ++j,++index)
        z3out << "(= x" << j<< " v" << (*rel)[index] << ")";
      z3out << ")" << std::endl;
    }
    }
    z3out << "))" << std::endl;
  }
  }
  z3out << ";; check the resulting formula" << std::endl
        << "(assert (forall ( ";
  for (int i=0; i<q; ++i)
  {
    z3out << "(";
    if (tuple[i]<0) z3out << "y" << -tuple[i];
    else z3out << "x" << tuple[i];
    z3out << " A) ";
  }
  z3out << ")" << std::endl
        << "(=" << std::endl
        << "(S";
  for (int i=0; i<q; ++i)
  {
    if (tuple[i]<0) z3out << " y" << -tuple[i];
    else z3out << " x" << tuple[i];
  }
  z3out << ")" << std::endl
        << "(exists (";
  for (int j=0; j<d; ++j)
    if (existential[j]) z3out << "(x" << j << " A)";
  z3out << ")" << std::endl
        << "  (and" << std::endl;
  // need to iterate over all ρ_i, then over the corresponding tupleset
  {int i=0;
  for (std::vector<tupleset>::const_iterator A = allatoms.cbegin(); A != allatoms.cend(); ++A, ++i)
  {
    // A is the ρ-th tupleset
    for (tupleset::const_iterator Aj = A->cbegin(); Aj != A->cend(); ++Aj)
    {
      z3out << "(R" << (i+1);
      for (intvec::const_iterator Aji = Aj->cbegin(); Aji != Aj->cend(); ++Aji)
        z3out << " x" << *Aji;
      z3out << ")" << std::endl;
    }
  }
  }
  z3out << "  )))))" << std::endl
        << "(echo \"The result is:\")" << std::endl
        << "(check-sat)" << std::endl;

  z3file.close();
  if (z3file.fail())
  {
    std::cerr << "ERROR: Could not close file " << z3name << std::endl;
    return ;
  }
  std::cerr << "Output file " << z3name << " closed successfully." << std::endl;
}

void build_pp_formula_for_hard_coded_rho_sigma()
{
  transform_rho_into_rows();
  transform_sigma_into_rows();
  int d=0; // number of distinct rows of length n produced by iterating
           // over all ρ-matrices
  // L vector of length d of tuples of length n
  tuplemap L;
  // A set of tuples of length m
  tupleset A;
  const int third = s;
  int upper[n] = {s,s,third,0,0,0,0,0,0};
  // run through all maps l: n→s (i.e. all matrices with columns from ρ)
  int l[n];
  for (int i=0; i<n;++i)
    l[i]=0;
  while(s>0) // make sure we do not run this loop if s == 0
  {
    intvec atom;
    atom.reserve(m);
    for (int i=0; i<m; ++i)
    {
      // search v_i = z_i∘l where z_i are rows of ρ
      intvec ziol;
      ziol.reserve(n);
      for (int j=0; j<n; ++j)
        ziol.push_back(z[i][l[j]]);
      tuplemap::const_iterator Lj = L.find(ziol);
      if (Lj != L.cend()) // z_i∘l found in L
      {
        atom.push_back(Lj->second);
      }
      else
      {
        atom.push_back(d);
        L.insert(std::pair<intvec,int>(ziol,d));
        ++d;
      }
    }
    // atom with m variable indices <d has now been created
    A.insert(atom); // if it's already present nothing will happen, hopefully

    //handle incrementation
    bool done=false;  // assume we are not done yet, but check condition
    for(int i=n-1; i>=0; --i)
    {
      l[i]++;
      if (l[i] >= upper[i]) // overflow happens
      {  
        l[i]=0;     // re-initialise the variable, increment the next outer one
        if (i==0) // we have reached the top of the outermost loop, so end of the whole loop
          done = true;
      }
      else               // no more overflow, so done with incrementing
        break;
    }
    if(done) break;
  }
  bool existential[d];
  int tuple[q];
  for (int j=0; j<d; ++j)
    existential[j] = true;
  int t=-1;
  for (int i=0; i<q; ++i)
  {
    //search for ri among the list of distinct rows Lj,  0 ≤ j < d
    tuplemap::const_iterator Lj = L.find(r[i]);
    if (Lj != L.cend()) // r[i] found in L
    {
      const int j = Lj->second; // found at position j
      existential[j]=false;
      tuple[i] = j;
    }
    else
    {
      tuple[i]=t;
      --t;
    }
  }
  std::cout << "{(";
  for (int i=0; i<q; ++i)
  {
    if (tuple[i]<0) std::cout << "y" << -tuple[i];
    else std::cout << "x" << tuple[i];
    if (i<q-1) std::cout << ",";
  }
  std::cout << ") in A^" << q << "  |  E ";
  for (int j=0; j<d; ++j)
    if (existential[j]) std::cout << "x" << j << " ";
  std::cout << " :  " << std::endl;
  for (tupleset::const_iterator Aj = A.cbegin();true;)
  {
    std::cout << "R(";
    for (intvec::const_iterator Aji = Aj->cbegin();true;)
    {
      std::cout << "x" << *Aji;
      ++Aji;
      if (Aji == Aj->cend())
        break;
      else
        std::cout << ",";
    }
    std::cout << ")";
    ++Aj;
    if (Aj == A.cend())
      break;
    else
      std::cout << " /\\ " << std::endl;
  }
  std::cout << "}" << std::endl;
}

int main()
{
  const char* const ifname = "input.txt";
  const char* const ofname = "ppoutput.out";
  const char* const z3name = "checkppoutput.z3";
  build_pp_formula(ifname, ofname, z3name);
  return 0;
}
