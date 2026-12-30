/*
  joyjs01.js
  Ken Webb, 27 Feb 2021
  
  based on examples from:
  The Joy of JavaScripy, Luis Atencio, 2021
*/

// ch. 5
(() => {
  // p. 119
  const unique = letters => Array.from(new Set(letters));
  const join = arr => arr.join('');
  const toUpper = str => str.toUpperCase();
  const trace = thing => {console.log(thing); return thing;}
  
  const letters = ['aabbcc']
    .map(unique)
    .map(trace)
    .map(join)
    .map(trace)
    .map(toUpper)
    .map(trace)
    .pop();
  console.log(letters); // ABC
  
  // p. 122
  // Array#flat  Array.prototype.flat
  const result1 = [['aa'], ['bb'], ['cc']].flat().map(toUpper);
  console.log(result1); // ['AA', 'BB', 'CC']
  
  // p. 123
  const compose2 = (f, g) => (...args) => f(g(...args))
  const compose = (...fns) => fns.reduce(compose2)
  console.log(Function.map)
  //Function.prototype.map = f => compose(f, this) // DOES NOT WORK - arrow functions lack "this"
  Function.prototype.map = function (f) {
    return compose(
      f,
      this
    )
  }
  // testing
  console.log(compose(toUpper, join, unique)('aabbcc')) // 'ABC'
  console.log(unique.map(join).map(toUpper)('aabbcc'))  // 'ABC'
})()

// ch. 3
(() => {
  // p. 55  3.4 Assembling objects using mixin composition
  const HasBread = {bread: "Wheat", toasted: true}
  const HasToppings = {sauce: "Ranch"}
  const HasTomatoes = {tomato: "Cherry", cut: "diced"}
  const HasMeat = {meat: "Chicken", term: "Grilled"}
  
  const Sandwich = (size = "6", unit = "in") => Object.assign({size, unit}, HasBread, HasToppings, HasTomatoes, HasMeat)
  const Sandwich2 = (size = "6", unit = "in") => ({size, unit, ...HasBread, ...HasToppings, ...HasTomatoes, ...HasMeat})
  
  const footLong = Sandwich(1, "ft")
  console.log(footLong)
  console.log(footLong.tomato)
  
  const footLong2 = Sandwich(18, "in")
  console.log(footLong2)
  console.log(footLong2.tomato)
})()

// ch 4, p. 102, this is the code from the final PDF which is slightly different from the book
((title) => {
  console.log(title)
  const compose2 = (f, g) => (...args) => f(g(...args))
  const compose = (...fns) => fns.reduce(compose2)
  const curry = fn => (...args1) =>
    args1.length === fn.length
      ? fn(...args1)
      : (...args2) => {
        const args = [...args1, ...args2]
        return args.length >= fn.length ? fn(...args) : curry(fn)(...args)
      }
  
  const BTC = '₿';
  
  const Money = curry((currency, amount) =>
    compose(  //#A
      Object.seal,
      Object.freeze
    )({
      amount,
      currency,
      equals: other => //#B
        Object.is(currency, other.currency) && Object.is(amount,  
           other.amount), 
      round: (precision = 2) =>
        Money(currency, precisionRound(amount, precision)),
      minus: m => Money(currency, amount - m.amount),
      plus: m => Money(currency, amount + m.amount),
      times: m => Money(currency, amount * m.amount),
      compareTo: other => amount - other.amount,
      valueOf: () => precisionRound(amount, 2), //#C
      toString: () => `${currency} ${amount}`,   //#C
      asNegative: () => Money(currency, amount * -1)
    })
  );
  
  // Zero
  Money.zero = (currency = BTC) => Money(currency, 0); //#D
  
  // Static helper functions
  Money.sum = (m1, m2) => m1.add(m2);
  
  Money.subtract = (m1, m2) => m1.minus(m2);
  
  Money.multiply = (m1, m2) => m1.times(m2);
  
  function precisionRound(number, precision) {
    const factor = Math.pow(10, precision);
    return Math.round(number * factor) / factor;
  }
  
  // testing
  const five = Money('USD', 5);
  console.log(five.toString()); // USD 5
})("Money")

((title) => {
  console.log(title)
  // TODO
})()


