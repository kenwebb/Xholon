/**
 * haskellGH.js
 * (C) Ken Webb, MIT license
 * March 25, 2020
 * 
 * implementations of various functions in Graham Hutton, Programming in Haskell, second ed.
 * many of these require ramda (R)
 * this builds on xhprelude.js
 */

// factorial  page 18
RP.factorial = function(n) {
  return RP.product(RP.take(n, RP.iterate(R.add, 1)));
}
console.log(RP.factorial(5));

// average  page 18
RP.average = function(ns) {
  return RP.sum(ns) / RP.length(ns);
}
console.log(RP.average([1,2,3,4]));

// recip  page 38
RP.recip = function(n) {
  return 1 / n;
}
console.log(RP.recip(5));

// signum  page 39
RP.signum = function(n) {
  if (n < 0) {
    return -1;
  }
  else if (n == 0) {
    return 0;
  }
  else {
    return 1;
  }
}
console.log(RP.signum(12));
console.log(RP.signum(0));
console.log(RP.signum(-0.003));

// pairs :: [a] -> [(a,a)]  page 50
RP.pairs = function(xs) {
  return R.zip(xs, R.tail(xs));
}
console.log(RP.pairs([1,2,3,4]));

