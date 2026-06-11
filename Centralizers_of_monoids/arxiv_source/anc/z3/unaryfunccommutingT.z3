; vim: ft=smt2
; copy this into https://www.rise4fun.com/z3
;
;
; The following script verifies the correctness of Lemma 4, describing
; the unary functions in the centraliser of T, for the case k=3.
;
;
; define a finite domain
(declare-datatypes () ((A v0 v1 v2)))
; define the quaternary function T
(define-fun T ((x!1 A) (x!2 A) (x!3 A) (x!4 A)) A
  (ite (or (and (= x!1 v1) (and (= x!2 v2)
             (and (= x!3 v1) (= x!4 v2))))
           (and (= x!1 v1) (and (= x!2 v1)
             (and (= x!3 v2) (= x!4 v2))))
       ) v1 v0)
)
; define a unary function s
(declare-const a A)
(declare-const b A)
(declare-const c A)
(declare-fun s (A) A)
(assert (= (s v0) a))
(assert (= (s v1) b))
(assert (= (s v2) c))
; stipulate that s commutes with T
(echo "Let s be a unary function on {0,1,2} commuting with T.")
(assert
   (forall
     ((a1 A) (a2 A) (a3 A) (a4 A))
     (= (s (T a1 a2 a3 a4)) (T (s a1) (s a2) (s a3) (s a4)))
   )
)
(push)
(assert (not (= a v0)))
(echo "Assume s(0)≠0.")
(check-sat)
; returns unsat, so we prove a=0
(pop)
(echo "Hence s(0)=0")
(assert (= a v0))
(push)
(assert (= b v2))
(echo "Assume s(1)=2.")
(check-sat)
; returns unsat, so we prove b ∈ {0,1}
(pop)
(echo "Hence s(1)∈{0,1}.")
(assert (not (= b v2)))
(push)
(assert (= b v1))
(assert (not (= c v2)))
(echo "Assume s(1)=1 but s(2)≠2.")
(check-sat)
; returns unsat, so we prove b = 1 ⇒ c = 2
(pop)
(echo "Thus, s(1)=1 ⇒ s(2)=2, i.e., s=id.")
; the latter assignment (abc) = (012) is indeed valid
(push)
(assert (= b v1))
(assert (= c v2))
(echo "Does s=id commute with T?")
(check-sat)
; returns sat, so (abc)=(012) is okay
(pop)
; all remaining assignments are possible:
(assert (= b v0))
(echo "Suppose now that s(0)=s(1)=0.")
(push)
(assert (= c v0))
(echo "If s(2)=0, does s commute with T?")
(check-sat)
; returns sat, so (abc)=(000) is okay
(pop)
(push)
(assert (= c v1))
(echo "If s(2)=1, does s commute with T?")
(check-sat)
; returns sat, so (abc)=(001) is okay
(pop)
(push)
(assert (= c v2))
(echo "If s(2)=2, does s commute with T?")
(check-sat)
; returns sat, so (abc)=(002) is okay
(pop)


