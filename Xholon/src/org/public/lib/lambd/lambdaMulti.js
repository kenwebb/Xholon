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

xh.lambd = {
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
  ycomb: f => (x => x(x))(y => f(x => y(y)(x)))
  
  // TODO compose, pipe
};

var testLambd = () => {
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
}

testLambd();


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

xh.lambd.test01 = () => {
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

