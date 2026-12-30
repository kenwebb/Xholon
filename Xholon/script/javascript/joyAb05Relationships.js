/**
 * Ken Webb, 18 May 2023
 * Joy of Abstraction, p. 56-57, 5.3 Arithmetic
 * "Let us statrt by thinking aout addition, and depict it as a relationship."
 * joyAb05Relationships.js
 * +1 etc.
 */
((anum) => {
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)
  
  const plusN = n => x => x + n
  
  // +1
  const plus1 = plusN(1)
  console.log(plus1(anum))
  
  // +2
  const plus2a = plusN(2)
  const plus2b = x => pipe(plus1, plus1)(x)
  console.log(plus2a(anum))
  console.log(pipe(plus1, plus1)(anum))
  console.log(plus2b(anum))
  
  // =
  console.log(pipe(plus1, plus1)(anum) == plus2a(anum))
  
  // +3
  console.log(pipe(plus1, plus1, plus1)(anum))
  
  // +0
  const plus0a = plusN(0)
  const plus0b = x => x
  console.log(pipe(plus0a, plus1, plus1, plus1, plus0a)(anum))
  console.log(plus0a(anum) == plus0b(anum))
})(100)

/*
I asked ChatGPT
Convert the following program to typescript: THE ABOVE JS CODE
*/

((anum: number) => {
  const compose = <T>(...fns: Array<(arg: T) => T>) => (x: T) => fns.reduceRight((y, f) => f(y), x);
  const pipe = <T>(...fns: Array<(arg: T) => T>) => (x: T) => fns.reduce((y, f) => f(y), x);

  const plusN = (n: number) => (x: number) => x + n;

  // +1
  const plus1 = plusN(1);
  console.log(plus1(anum));

  // +2
  const plus2a = plusN(2);
  const plus2b = (x: number) => pipe(plus1, plus1)(x);
  console.log(plus2a(anum));
  console.log(pipe(plus1, plus1)(anum));
  console.log(plus2b(anum));

  // =
  console.log(pipe(plus1, plus1)(anum) === plus2a(anum));

  // +3
  console.log(pipe(plus1, plus1, plus1)(anum));

  // +0
  const plus0a = plusN(0);
  const plus0b = (x: number) => x;
  console.log(pipe(plus0a, plus1, plus1, plus1, plus0a)(anum));
  console.log(plus0a(anum) === plus0b(anum));
})(100);

// Please note that the conversion assumes that you are using TypeScript and have a compatible environment set up.

