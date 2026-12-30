/**
Ken Webb
21 March 2024
SICP Javascript Edition 2022 book
 */

// 1.1.6 abs
((title, val) => {
  const abs = x => x >= 0 ? x : -x;
  console.log(title + ": " + abs(val));
})("1.1.6 abs", 66)

// ex 1.2
(() => {
  const funk = () => (5 + 4 + (2 - (3 - (6 + 4 / 5)))) / (3 * (6 - 2) * (2 - 7));
  console.log(funk());
})()

// 1.1.7 Newton's Method
((title, val) => {
  const sqrt_iter = (guess, x) => is_good_enough(guess, x) ? guess : sqrt_iter(improve(guess, x), x);
  const improve = (guess, x) => average(guess, x / guess);
  const average = (x, y) => (x + y) / 2;
  const abs = x => x >= 0 ? x : -x;
  const square = x => x * x;
  const is_good_enough = (guess, x) => abs(square(guess) - x) < 0.001;
  const sqrt = x => sqrt_iter(1, x);
  
  console.log(sqrt(val)); // 3.00009155413138
})("", 9)

// 1.1.8 block structure, p.25
((title, val) => {
  const sqrt = x => {
    const sqrt_iter = guess => is_good_enough(guess) ? guess : sqrt_iter(improve(guess));
    const improve = guess => average(guess, x / guess);
    const average = (x, y) => (x + y) / 2;
    const abs = x => x >= 0 ? x : -x;
    const square = x => x * x;
    const is_good_enough = guess => abs(square(guess) - x) < 0.001;
    return sqrt_iter(x);
  }
  console.log(sqrt(val)); // 3.00009155413138
})("", 9)

// 2.1.3
((title) => {
  const pair = (x, y) => (m => m === 0 ? x : m === 1 ? y : error(m, "argument not 0 or 1 -- pair"));
  const head = z => z(0);
  const tail = z => z(1);
  
  const x = pair(1, 2);
  console.log(x);
  console.log(head(x));
  console.log(tail(x));
})("SICP JS 2.1.3")

// ex 2.4
(() => {
  const pair = (x, y) => m => m(x, y);
  const head = z => z((p, q) => p);
  const tail = z => z((p, q) => q);
  const a = pair(3, 4);
  console.log(head(a)); // 3
  console.log(tail(a)); // 4
})()

// ex 2.6 ???
(() => {
  const zero = f => x => x;
  const add_1 = n => f => x => f(n(f)(x));
  console.log(zero()(0));
})("")



