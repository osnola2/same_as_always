; vim: ft=smt2
; copy this into https://www.rise4fun.com/z3
;
;
; The following script verifies the correctness of Lemma 12, exhibiting
; a binary operation that commutes with all binary operations in the
; centraliser of T but which is not a binary term operation of T.
;
;
; define a finite domain
(declare-datatypes () ((A v0 v1 v2)))
;
; define a binary (goal) function f
(declare-const f00 A)
(declare-const f01 A)
(declare-const f02 A)
(declare-const f10 A)
(declare-const f11 A)
(declare-const f12 A)
(declare-const f20 A)
(declare-const f21 A)
(declare-const f22 A)
(declare-fun f (A A) A)
(assert (= (f v0 v0) f00))
(assert (= (f v0 v1) f01))
(assert (= (f v0 v2) f02))
(assert (= (f v1 v0) f10))
(assert (= (f v1 v1) f11))
(assert (= (f v1 v2) f12))
(assert (= (f v2 v0) f20))
(assert (= (f v2 v1) f21))
(assert (= (f v2 v2) f22))
;
; define a binary function s1
(define-fun s1 ((x!1 A) (x!2 A)) A
  (ite (= x!1 v0) v0 v0))
; define a binary function s2
(define-fun s2 ((x!1 A) (x!2 A)) A
  (ite (and (= x!1 v2) (= x!2 v2)) v1 v0))
; define a binary function s3
(define-fun s3 ((x!1 A) (x!2 A)) A
  (ite (and (= x!1 v2) (= x!2 v2)) v2 v0))
;;
;; s1 type functions
;;
(define-fun s11 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v0) (= x!2 v2))
       )
       v1 v0))
(define-fun s12 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v0))
       )
       v1 v0))
(define-fun s13 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v0)))
       )
       v1 v0))
(define-fun s14 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v1) (= x!2 v2))
       )
       v1 v0))
(define-fun s15 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v1) (= x!2 v2)))
       )
       v1 v0))
(define-fun s16 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2)))
       )
       v1 v0))
(define-fun s17 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2)))
       ))
       v1 v0))
(define-fun s18 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1))
       )
       v1 v0))
(define-fun s19 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v1 v0))
(define-fun s110 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v1 v0))
(define-fun s111 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1)))
       ))
       v1 v0))
(define-fun s112 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v1 v0))
(define-fun s113 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       ))
       v1 v0))
(define-fun s114 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       ))
       v1 v0))
(define-fun s115 ((x!1 A) (x!2 A)) A
  (ite (or (= x!1 v2) (= x!2 v2))
       v1 v0))
;;
;; s01 type functions
;;
(define-fun s011 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v0) (= x!2 v2)
       )
       v1 v0))
(define-fun s012 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v2) (= x!2 v0)
       )
       v1 v0))
(define-fun s013 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v0))
       )
       v1 v0))
(define-fun s014 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v1) (= x!2 v2)
       )
       v1 v0))
(define-fun s015 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v1) (= x!2 v2))
       )
       v1 v0))
(define-fun s016 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2))
       )
       v1 v0))
(define-fun s017 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2)))
       )
       v1 v0))
(define-fun s018 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v2) (= x!2 v1)
       )
       v1 v0))
(define-fun s019 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1))
       )
       v1 v0))
(define-fun s0110 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1))
       )
       v1 v0))
(define-fun s0111 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v1 v0))
(define-fun s0112 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1))
       )
       v1 v0))
(define-fun s0113 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v1 v0))
(define-fun s0114 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v0))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v1 v0))
(define-fun s0115 ((x!1 A) (x!2 A)) A
  (ite (xor (= x!1 v2) (= x!2 v2))
       v1 v0))
;;
;; s2 type functions
;;
(define-fun s21 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v0) (= x!2 v2))
       )
       v2 v0))
(define-fun s22 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v0))
       )
       v2 v0))
(define-fun s23 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v0)))
       )
       v2 v0))
(define-fun s24 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v1) (= x!2 v2))
       )
       v2 v0))
(define-fun s25 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v1) (= x!2 v2)))
       )
       v2 v0))
(define-fun s26 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2)))
       )
       v2 v0))
(define-fun s27 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2)))
       ))
       v2 v0))
(define-fun s28 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1))
       )
       v2 v0))
(define-fun s29 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v2 v0))
(define-fun s210 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v2 v0))
(define-fun s211 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1)))
       ))
       v2 v0))
(define-fun s212 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v2 v0))
(define-fun s213 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       ))
       v2 v0))
(define-fun s214 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       ))
       v2 v0))
(define-fun s215 ((x!1 A) (x!2 A)) A
  (ite (or (= x!1 v2) (= x!2 v2))
       v2 v0))
;;
;; s02 type functions
;;
(define-fun s021 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v0) (= x!2 v2)
       )
       v2 v0))
(define-fun s022 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v2) (= x!2 v0)
       )
       v2 v0))
(define-fun s023 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v0))
       )
       v2 v0))
(define-fun s024 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v1) (= x!2 v2)
       )
       v2 v0))
(define-fun s025 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v1) (= x!2 v2))
       )
       v2 v0))
(define-fun s026 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2))
       )
       v2 v0))
(define-fun s027 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v1) (= x!2 v2)))
       )
       v2 v0))
(define-fun s028 ((x!1 A) (x!2 A)) A
  (ite (
       and (= x!1 v2) (= x!2 v1)
       )
       v2 v0))
(define-fun s029 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1))
       )
       v2 v0))
(define-fun s0210 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1))
       )
       v2 v0))
(define-fun s0211 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v2) (= x!2 v0))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v2 v0))
(define-fun s0212 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1))
       )
       v2 v0))
(define-fun s0213 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v0) (= x!2 v2))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v2 v0))
(define-fun s0214 ((x!1 A) (x!2 A)) A
  (ite (
       or
       (and (= x!1 v2) (= x!2 v0))
       (or
       (and (= x!1 v1) (= x!2 v2))
       (and (= x!1 v2) (= x!2 v1)))
       )
       v2 v0))
(define-fun s0215 ((x!1 A) (x!2 A)) A
  (ite (xor (= x!1 v2) (= x!2 v2))
       v2 v0))
;
; assert that f commutes with s1
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s1 (f a1 a2) (f a3 a4)) (f (s1 a1 a3) (s1 a2 a4)))))
; assert that f commutes with s2
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s2 (f a1 a2) (f a3 a4)) (f (s2 a1 a3) (s2 a2 a4)))))
;; assert that f commutes with s3
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s3 (f a1 a2) (f a3 a4)) (f (s3 a1 a3) (s3 a2 a4)))))
;; assert that f commutes with s11
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s11 (f a1 a2) (f a3 a4)) (f (s11 a1 a3) (s11 a2 a4)))))
;; assert that f commutes with s12
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s12 (f a1 a2) (f a3 a4)) (f (s12 a1 a3) (s12 a2 a4)))))
;; assert that f commutes with s13
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s13 (f a1 a2) (f a3 a4)) (f (s13 a1 a3) (s13 a2 a4)))))
;; assert that f commutes with s14
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s14 (f a1 a2) (f a3 a4)) (f (s14 a1 a3) (s14 a2 a4)))))
;; assert that f commutes with s15
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s15 (f a1 a2) (f a3 a4)) (f (s15 a1 a3) (s15 a2 a4)))))
;; assert that f commutes with s16
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s16 (f a1 a2) (f a3 a4)) (f (s16 a1 a3) (s16 a2 a4)))))
;; assert that f commutes with s17
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s17 (f a1 a2) (f a3 a4)) (f (s17 a1 a3) (s17 a2 a4)))))
;; assert that f commutes with s18
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s18 (f a1 a2) (f a3 a4)) (f (s18 a1 a3) (s18 a2 a4)))))
;; assert that f commutes with s19
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s19 (f a1 a2) (f a3 a4)) (f (s19 a1 a3) (s19 a2 a4)))))
;; assert that f commutes with s110
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s110 (f a1 a2) (f a3 a4)) (f (s110 a1 a3) (s110 a2 a4)))))
;; assert that f commutes with s111
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s111 (f a1 a2) (f a3 a4)) (f (s111 a1 a3) (s111 a2 a4)))))
;; assert that f commutes with s112
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s112 (f a1 a2) (f a3 a4)) (f (s112 a1 a3) (s112 a2 a4)))))
;; assert that f commutes with s113
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s113 (f a1 a2) (f a3 a4)) (f (s113 a1 a3) (s113 a2 a4)))))
;; assert that f commutes with s114
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s114 (f a1 a2) (f a3 a4)) (f (s114 a1 a3) (s114 a2 a4)))))
;; assert that f commutes with s115
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s115 (f a1 a2) (f a3 a4)) (f (s115 a1 a3) (s115 a2 a4)))))
;; assert that f commutes with s011
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s011 (f a1 a2) (f a3 a4)) (f (s011 a1 a3) (s011 a2 a4)))))
;; assert that f commutes with s012
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s012 (f a1 a2) (f a3 a4)) (f (s012 a1 a3) (s012 a2 a4)))))
;; assert that f commutes with s013
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s013 (f a1 a2) (f a3 a4)) (f (s013 a1 a3) (s013 a2 a4)))))
;; assert that f commutes with s014
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s014 (f a1 a2) (f a3 a4)) (f (s014 a1 a3) (s014 a2 a4)))))
;; assert that f commutes with s015
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s015 (f a1 a2) (f a3 a4)) (f (s015 a1 a3) (s015 a2 a4)))))
;; assert that f commutes with s016
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s016 (f a1 a2) (f a3 a4)) (f (s016 a1 a3) (s016 a2 a4)))))
;; assert that f commutes with s017
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s017 (f a1 a2) (f a3 a4)) (f (s017 a1 a3) (s017 a2 a4)))))
;; assert that f commutes with s018
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s018 (f a1 a2) (f a3 a4)) (f (s018 a1 a3) (s018 a2 a4)))))
;; assert that f commutes with s019
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s019 (f a1 a2) (f a3 a4)) (f (s019 a1 a3) (s019 a2 a4)))))
;; assert that f commutes with s0110
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0110 (f a1 a2) (f a3 a4)) (f (s0110 a1 a3) (s0110 a2 a4)))))
;; assert that f commutes with s0111
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0111 (f a1 a2) (f a3 a4)) (f (s0111 a1 a3) (s0111 a2 a4)))))
;; assert that f commutes with s0112
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0112 (f a1 a2) (f a3 a4)) (f (s0112 a1 a3) (s0112 a2 a4)))))
;; assert that f commutes with s0113
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0113 (f a1 a2) (f a3 a4)) (f (s0113 a1 a3) (s0113 a2 a4)))))
;; assert that f commutes with s0114
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0114 (f a1 a2) (f a3 a4)) (f (s0114 a1 a3) (s0114 a2 a4)))))
;; assert that f commutes with s0115
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0115 (f a1 a2) (f a3 a4)) (f (s0115 a1 a3) (s0115 a2 a4)))))
;; assert that f commutes with s21
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s21 (f a1 a2) (f a3 a4)) (f (s21 a1 a3) (s21 a2 a4)))))
;; assert that f commutes with s22
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s22 (f a1 a2) (f a3 a4)) (f (s22 a1 a3) (s22 a2 a4)))))
;; assert that f commutes with s23
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s23 (f a1 a2) (f a3 a4)) (f (s23 a1 a3) (s23 a2 a4)))))
;; assert that f commutes with s24
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s24 (f a1 a2) (f a3 a4)) (f (s24 a1 a3) (s24 a2 a4)))))
;; assert that f commutes with s25
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s25 (f a1 a2) (f a3 a4)) (f (s25 a1 a3) (s25 a2 a4)))))
;; assert that f commutes with s26
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s26 (f a1 a2) (f a3 a4)) (f (s26 a1 a3) (s26 a2 a4)))))
;; assert that f commutes with s27
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s27 (f a1 a2) (f a3 a4)) (f (s27 a1 a3) (s27 a2 a4)))))
;; assert that f commutes with s28
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s28 (f a1 a2) (f a3 a4)) (f (s28 a1 a3) (s28 a2 a4)))))
;; assert that f commutes with s29
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s29 (f a1 a2) (f a3 a4)) (f (s29 a1 a3) (s29 a2 a4)))))
;; assert that f commutes with s210
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s210 (f a1 a2) (f a3 a4)) (f (s210 a1 a3) (s210 a2 a4)))))
;; assert that f commutes with s211
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s211 (f a1 a2) (f a3 a4)) (f (s211 a1 a3) (s211 a2 a4)))))
;; assert that f commutes with s212
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s212 (f a1 a2) (f a3 a4)) (f (s212 a1 a3) (s212 a2 a4)))))
;; assert that f commutes with s213
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s213 (f a1 a2) (f a3 a4)) (f (s213 a1 a3) (s213 a2 a4)))))
;; assert that f commutes with s214
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s214 (f a1 a2) (f a3 a4)) (f (s214 a1 a3) (s214 a2 a4)))))
;; assert that f commutes with s215
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s215 (f a1 a2) (f a3 a4)) (f (s215 a1 a3) (s215 a2 a4)))))
;; assert that f commutes with s021
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s021 (f a1 a2) (f a3 a4)) (f (s021 a1 a3) (s021 a2 a4)))))
;; assert that f commutes with s022
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s022 (f a1 a2) (f a3 a4)) (f (s022 a1 a3) (s022 a2 a4)))))
;; assert that f commutes with s023
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s023 (f a1 a2) (f a3 a4)) (f (s023 a1 a3) (s023 a2 a4)))))
;; assert that f commutes with s024
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s024 (f a1 a2) (f a3 a4)) (f (s024 a1 a3) (s024 a2 a4)))))
;; assert that f commutes with s025
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s025 (f a1 a2) (f a3 a4)) (f (s025 a1 a3) (s025 a2 a4)))))
;; assert that f commutes with s026
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s026 (f a1 a2) (f a3 a4)) (f (s026 a1 a3) (s026 a2 a4)))))
;; assert that f commutes with s027
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s027 (f a1 a2) (f a3 a4)) (f (s027 a1 a3) (s027 a2 a4)))))
;; assert that f commutes with s028
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s028 (f a1 a2) (f a3 a4)) (f (s028 a1 a3) (s028 a2 a4)))))
;; assert that f commutes with s029
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s029 (f a1 a2) (f a3 a4)) (f (s029 a1 a3) (s029 a2 a4)))))
;; assert that f commutes with s0210
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0210 (f a1 a2) (f a3 a4)) (f (s0210 a1 a3) (s0210 a2 a4)))))
;; assert that f commutes with s0211
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0211 (f a1 a2) (f a3 a4)) (f (s0211 a1 a3) (s0211 a2 a4)))))
;; assert that f commutes with s0212
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0212 (f a1 a2) (f a3 a4)) (f (s0212 a1 a3) (s0212 a2 a4)))))
;; assert that f commutes with s0213
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0213 (f a1 a2) (f a3 a4)) (f (s0213 a1 a3) (s0213 a2 a4)))))
;; assert that f commutes with s0214
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0214 (f a1 a2) (f a3 a4)) (f (s0214 a1 a3) (s0214 a2 a4)))))
;; assert that f commutes with s0215
(assert (forall ((a1 A) (a2 A) (a3 A) (a4 A))  (= (s0215 (f a1 a2) (f a3 a4)) (f (s0215 a1 a3) (s0215 a2 a4)))))
;
; exclude that f belongs to the clone generated by T
;
; f is not the first projection
(assert (or (not (= f00 v0)) (or (not (= f01 v0)) (or (not (= f02 v0)) (or (not (= f10 v1)) (or (not (= f11 v1)) (or (not (= f12 v1)) (or (not (= f20 v2)) (or (not (= f21 v2)) (not (= f22 v2)))))))))))
; f is not the second projection
(assert (or (not (= f00 v0)) (or (not (= f01 v1)) (or (not (= f02 v2)) (or (not (= f10 v0)) (or (not (= f11 v1)) (or (not (= f12 v2)) (or (not (= f20 v0)) (or (not (= f21 v1)) (not (= f22 v2)))))))))))
; f is not the constant zero function
(assert (or (not (= f00 v0)) (or (not (= f01 v0)) (or (not (= f02 v0)) (or (not (= f10 v0)) (or (not (= f11 v0)) (or (not (= f12 v0)) (or (not (= f20 v0)) (or (not (= f21 v0)) (not (= f22 v0)))))))))))
; f is not the indicator function of (1,2)
(assert (or (not (= f00 v0)) (or (not (= f01 v0)) (or (not (= f02 v0)) (or (not (= f10 v0)) (or (not (= f11 v0)) (or (not (= f12 v1)) (or (not (= f20 v0)) (or (not (= f21 v0)) (not (= f22 v0)))))))))))
; f is not the indicator function of (2,1)
(assert (or (not (= f00 v0)) (or (not (= f01 v0)) (or (not (= f02 v0)) (or (not (= f10 v0)) (or (not (= f11 v0)) (or (not (= f12 v0)) (or (not (= f20 v0)) (or (not (= f21 v1)) (not (= f22 v0)))))))))))
;
; ask if there is another model satisfying the constraints
;
(echo "Is there a binary function commuting with all binaries")
(echo "commuting with T, which is not generated by terms over T?")
(check-sat)
(get-value (f00))
(get-value (f01))
(get-value (f02))
(get-value (f10))
(get-value (f11))
(get-value (f12))
(get-value (f20))
(get-value (f21))
(get-value (f22))
; results in a binary function f(1,2) = f(2,1) = 1
; this might be a possible candidate to separate the two clones, because
; it does not belong to the binary part of the clone generated by T
;
; There are no other models:
(echo "Are there further binary functions in the centraliser of T*(²)")
(echo "that are not generated by terms over T?")
(assert (or (not (= f00 v0)) (or (not (= f01 v0)) (or (not (= f02 v0)) (or (not (= f10 v0)) (or (not (= f11 v0)) (or (not (= f12 v1)) (or (not (= f20 v0)) (or (not (= f21 v1)) (not (= f22 v0)))))))))))
(check-sat)

