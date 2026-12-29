/**
Ken Webb
2026 Jan 25
A library of lambda calculus and related functions.

based mostly on:
http://127.0.0.1:8080/wb/editwb.html?app=Lambda+Calculus+-+2025+Dec+30&src=lstr
https://gist.github.com/kenwebb/a3e08c9caf59947e9f3a73ac748f79b3

a function name ending in "GM" is from the Greg Michaelson book

TODO:
- add all functions from the above "Lambda" Xholon workbook
- add this file to Xholon.html and other .html files
 */

if (typeof xh == "undefined") {
  xh = {};
}

//xh.anim = function(xhnode, selection, duration) {
// usage: xh.lambd();
xh.lambd = function() {
  
  const pair = (x, y) => m => m(x, y)
  const pairGM = x => y => m => m(x, y)
  const head = z => z((p, q) => p)
  const tail= z => z((p, q) => q)
  const display = x => console.log(x)
  const boxify = pr => typeof pr === "function" ? "[" + boxify(head(pr)) + ", " + boxify(tail(pr)) + "]" : JSON.stringify(pr)
  const list = arr => arr.length > 0 ? pair(arr.pop(), list(arr)) : null
  const listArgs = (...args) => list(args.reverse())
  const append = (list1, list2) => is_null(list1) ? list2 : pair(head(list1), append(tail(list1), list2))
  const is_null = thing => thing === null
  const length = (items, count = 0) => is_null(items) ? count : length(tail(items), count + 1)
  const reverse = (lst, acc = null) => is_null(lst) ? acc : reverse(tail(lst), pair(head(lst), acc))
  
  // 3 functions from LOGO
  const last = lst => head(reverse(lst))
  const butlast = lst => reverse(tail(reverse(lst)))
  const emptyq = lst => lst === null ? true : false
  
  // Y Combinator for doing recursion
  const ycomb = f => (x => x(x))(y => f(x => y(y)(x)))
  
  // testing
  const test = () => {
    var pair01 = pair(1,2);
    var pair02 = pairGM(3)(4);
    console.log(pair01); // function pair(m)
    console.log(head(pair01)); // 1
    console.log(tail(pair02)); // 4
    console.log(boxify(pair01)); // [1,2]
    return "OK";
  }
  //console.log(test()); // "OK"
  //return(this.lambd); // this is xh  NO
  return {pair, pairGM, head, tail, test, display, boxify, list, listArgs, append, is_null, length, reverse, last, butlast, emptyq, ycomb}
}
/*
var lambd = xh.lambd();
lambd.test();
console.log(lambd); // Object { pair: pair(x, y), pairGM: pairGM(x), head: head(z), tail: tail(z), test: test() }
console.log(typeof lambd); // object
//console.log(typeof lambd()); // function
console.log(typeof lambd.pair); // function
//console.log(typeof lambd().pair); // undefined
var pair03 = lambd.pair("five","six");
console.log(lambd.head(pair03)); // five
*/
// the following is like using a module .mjs file with export and import 
//var pair = lambd.pair;
//var head = lambd.head;
// use destructuring
var {pair, pairGM, head, tail, test, display, boxify, list, listArgs, append, is_null, length, reverse, last, butlast, emptyq, ycomb} = xh.lambd();
console.log(head(pair(101, 102))); // 101
test();
console.log(boxify(listArgs(1,2,3,4,5,6,7,8,9)));

// ************************************************************************
// this works
var abc = function() {
  var one = function(a,b) {return a + b};
  var two = function(a,b) {return a * b};
  var three = (a,b) => b;
  return {
    add: one,
    multiply: two,
    second: three
  }
}
console.log(abc().add(12, 34));
console.log(abc().second(112, 234));

function arith() {
  // Inner function to add two numbers
  function add(x, y) {
    return x + y;
  }

  // Inner function to multiply two numbers
  function multiply(x, y) {
    return x * y;
  }

  return {
    add: add,
    multiply: multiply
  };
}

// Test case: Using the add sub-function
var arithmetic = arith();
var sum = arithmetic.add(11, 22);
console.log("Sum of 11 and 22:", sum); // Output: Sum of 11 and 22: 33


//Another test case for multiply
var product = arithmetic.multiply(5, 4);
console.log("Product of 5 and 4:", product); // Output: Product of 5 and 4: 20


// BELOW ARE MY OLD STYLE FUNCTIONS THAT DON'T QUITE WORK
// TODO use:
xh.λ = () => {
   const pair = (x, y) => m => m(x, y)
   
   //export(pair, head, tail);
   // save as .mjs
   // see xhSvgAnim.js  var functions within xh.anim{}
   //  turnleft calls turnright()
 }

// OR use export and import

// OR
//xh.λ = {

xh.lambdOLD01 = {
  pair: (x, y) => m => m(x, y),
  pairGM: x => y => m => m(x, y),
  head: z => z((p, q) => p),
  tail: z => z((p, q) => q),
  display: x => console.log(x),
  boxify: pr => typeof pr === "function" ? "[" + boxify(head(pr)) + ", " + boxify(tail(pr)) + "]" : JSON.stringify(pr),
  list: arr => arr.length > 0 ? pair(arr.pop(), list(arr)) : null,
  listArgs: (...args) => list(args.reverse()),
  append: (list1, list2) => is_null(list1) ? list2 : pair(head(list1), append(tail(list1), list2)),
  is_null: thing => thing === null,
  length: (items, count = 0) => is_null(items) ? count : length(tail(items), count + 1),
  reverse: (lst, acc = null) => is_null(lst) ? acc : reverse(tail(lst), pair(head(lst), acc)),
  
  // 3 functions from LOGO
  last: lst => head(reverse(lst)),
  butlast: lst => reverse(tail(reverse(lst))),
  emptyq: lst => lst === null ? true : false,
  
  // Y Combinator for doing recursion
  ycomb: f => (x => x(x))(y => f(x => y(y)(x))),
  
  // TODO compose, pipe
  
  // LOGO
  BUTFIRST: this.tail,
  BUTLAST: this.butlast,
  COUNT: this.length,
  EMPTYq: this.emptyq,
  FIRST: this.head,
  FPUT: "TODO",
  ITEM: "TODO",
  LAST: this.last,
  LIST: this.listArgs,
  
  // Lisp
  // TODO
  
  // testing
  test: (λ) => {
    var pair01 = λ.pair(1,2);
    var pair02 = λ.pairGM(3)(4);
    console.log(pair01);
    console.log(λ.head(pair01));
    console.log(λ.tail(pair02));
    console.log(λ.boxify(pair01));
  }
  
};
//xh.λ.test(xh.λ);

/*var testLambd = () => {
  var pair = xh.lambd.pair;
  var pairGM = xh.lambd.pairGM;
  var head = xh.lambd.head;
  var tail = xh.lambd.tail;
  //var boxify = xh.lambd.boxify; // fails because of recursion
  var boxify = pr => typeof pr === "function" ? "[" + boxify(head(pr)) + ", " + boxify(tail(pr)) + "]" : JSON.stringify(pr);
  
  var pair01 = pair(1,2);
  var pair02 = pairGM(3)(4);
  console.log(pair01);
  console.log(head(pair01));
  console.log(tail(pair02));
  console.log(boxify(pair01));
}*/

//testLambd();


// TODO Logo functions; maybe in separate .js file?
xh.logo = {
  BUTFIRST: xh.lambd.tail,
  BUTLAST: xh.lambd.butlast,
  COUNT: xh.lambd.length,
  EMPTYq: xh.lambd.emptyq,
  FIRST: xh.lambd.head,
  FPUT: "TODO",
  ITEM: "TODO",
  LAST: xh.lambd.last,
  LIST: xh.lambd.listArgs
  
  /* logo tests
  const list1 = LIST(1,2,3,4,5);
  console.log(list1);
  console.log(boxify(list1));
  console.log(COUNT(list1));
  console.log(COUNT(LIST(1,2,3,4,5)));
  console.log(LAST(list1));
  console.log(boxify(BUTLAST(list1)));
  console.log(EMPTYq(list1));
  console.log(EMPTYq(LIST()));
  */
};

xh.lisp = {
  CONS: xh.lambd.pair,
  CAR: xh.lambd.head,
  CDR: xh.lambd.tail,
  LIST: xh.lambd.listArgs,
  APPEND: xh.lambd.append,
  LENGTH: xh.lambd.length,
  REVERSE: xh.lambd.reverse
};

xh.lambdOLD01.test01 = () => {
  const listArgs = xh.lambd.listArgs;
  const boxify = xh.lambd.boxify;
  
  const lyst01 = listArgs("one", "two", "three", "four");
  console.log(lyst01);
  console.log(boxify(lyst01)); // OK ["one", ["two", ["three", ["four", null]]]]
  
  const lyst02 = listArgs("one", "two", listArgs("three", "four"));
  console.log(lyst02);
  console.log(boxify(lyst02)); // OK ["one", ["two", [["three", ["four", null]], null]]]
  
  const lyst03 = listArgs("one", "two", listArgs("three", "four"), "five", "six", listArgs(1,2,3,4));
  console.log(lyst03);
  console.log(boxify(lyst03)); // OK ["one", ["two", [["three", ["four", null]], ["five", ["six", null]]]]]
  
  const lyst04 = listArgs("one", "two", listArgs("three", "four"), "five", "six", listArgs(1,2,3,4));
  console.log(lyst04);
  console.log(boxify(lyst04)); // ["one", ["two", [["three", ["four", null]], ["five", ["six", [[1, [2, [3, [4, null]]]], null]]]]]]
  
  // using Y Comniator
  const ycomb = xh.lambd.ycomb;
  var facc = ycomb(f => n => n > 1 ? n * f(n-1) : 1);
  console.log(facc(0), facc(1), facc(2), facc(3), facc(4));
  
  var fibb = ycomb(f => n => n > 1 ? f(n - 1) + f(n - 2) : n);
  console.log(fibb(0), fibb(1), fibb(2), fibb(3), fibb(4), fibb(5), fibb(6), fibb(7), fibb(8), fibb(9), fibb(10)); // 
  
  return;
};

