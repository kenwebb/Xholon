/**
Ken Webb
2026 Jan 25
A library of lambda calculus and related functions.

based mostly on:
Lambda Calculus - 2025 Dec 30
https://primordion.com/Xholon/gwt/wb/editwb.html?app=a3e08c9caf59947e9f3a73ac748f79b3&src=gist
http://127.0.0.1:8080/wb/editwb.html?app=Lambda+Calculus+-+2025+Dec+30&src=lstr
https://gist.github.com/kenwebb/a3e08c9caf59947e9f3a73ac748f79b3

a function name ending in "GM" is from the Greg Michaelson book

also:
https://wal.sh/research/lambda-calculus-in-javascript.html  lcXXX functions
*/

if (typeof xh == "undefined") {
  xh = {};
}

// this works!
xh.lambd = function(action) {
  
  // GM book etc.
  const identity = x => x  // λx.x  p.23,31
  const apply = func => arg => func(arg)  // λfunc.λarg.(func arg)  p.28,31
  const self_apply = s => s(s)  // λs.(s s)  p.24,31
  const identity2 = x => apply(identity)(x)  // λx ((apply identity) x)  p.32
  const select_first = first => second => first  // λfirst.λsecond.first  p.34
  const select_second = first => second => second  // λfirst.λsecond.second  p.34
  const make_pair = first => second => func => func(first)(second)  // λfirst.λsecond.λfunc.((func first) second)  p.36
  const cond = e1 => e2 => c => c(e1)(e2)  // λe1.λe2.λc.((c e1) e2) a version of make_pair  p.50
  const gmTrue = x => y => x  // def true = select_first  p.51
  const gmFalse = x => y => y  // def false = select_second  p.51
  const gmNot = x => x(gmFalse)(gmTrue)   // def not = λx.(((cond false) true) x)  def not = λx.((x false) true)  p.51,52
  //identity, apply, self_apply, identity2, select_first, select_second, make_pair, cond, gmTrue, gmFalse, gmNot, gmZero, gmSucc, gmOne
  
  // some GM versions
  const gmZero = identity; // p.56
  const gmSucc = n => s => s(gmFalse)(n)  // p.56
  const gmOne = gmSucc(gmZero) // ???  p.56
  
  const testGM = () => {
    console.log(identity("testGM Greg Michaelson book:"));
    console.log(identity2("identity2"));
    const double0 = x => x*2
    const myval0 = 23
    console.log(double0(myval0)); // 46
    console.log(self_apply(identity)); // function identity(x)
    console.log(self_apply(double0)); // NaN
    console.log(apply(double0)(myval0)); // 46
    console.log(apply(identity)(identity)); // function identity(x)
    console.log(identity2(identity)); // function identity(x)
    console.log(apply(identity2)(identity)); //  // function identity(x)
    console.log(select_first(1)(22)); // 1
    console.log(select_second(1)(22)); // 22
    // make_pair ???
    const pair01 = make_pair("make_pair")({city: "Ottawa", country: "Canada"});
    console.log(pair01); // function make_pair(func)
    console.log(select_first(pair01)); // function select_first(second)
    const gte = x => y => x >= y;
    const maxx = cond(5)(6)(gte);
    console.log(maxx); // false
    const max = cond;
    console.log(max(6)(5)(gte)); // true
    console.log(gmTrue(1.1)(2.1)); // 1.1
    console.log(gmFalse(1.2)(2.2)); // 2.2
    console.log(gmNot(gmTrue)); // function gmFalse(x)
    console.log(gmNot(gmFalse)); // function gmTrue(x)
    console.log("TODO gmZero gmSucc gmOne");
    console.log("END testGM\n");
  }
  
  // Walsh web site  lc
  const lcTrue = x => y => x
  const lcFalse = x => y => y
  const lcIf = condition => then => else_ => condition(then)(else_)
  const lcNot = x => x(lcFalse)(lcTrue)
  // ex: lcNot(lcTrue)
  const lcZero = f => x => x
  const lcSucc = n => f => x => f(n(f)(x))
  const lcChurchToInt = n => n(x => x + 1)(0)
  const lcOne = lcSucc(lcZero)
  const lcTwo = lcSucc(lcOne)
  const lcAdd = m => n => f => x => m(f)(n(f)(x))
  const lcMult = m => n => f => m(n(f))
  const lcThree = lcSucc(lcTwo)
  //console.log(churchToInt(lcAdd(lcOne)(lcTwo)));
  //console.log(churchToInt(lcMult(lcTwo)(lcThree)));
  const lcFirst = p => p(x => y => x)
  const lcSecond = p => p(x => y => y)
  const lcPair = x => y => f => f(x)(y)
  const lcNil = x => lcTrue
  const lcCons = lcPair
  const lcIsNil = l => l(h => t => lcFalse)
  const lcHead = lcFirst
  const lcTail = lcSecond
  const lcIsZero = n => n(x => lcFalse)(lcTrue)
  const lcLeq = m => n => lcIsZero(lcSub(m)(n))
  const lcAnd = x => y => x(y)(lcFalse)  // 
  const lcOr = x => y => x(lcTrue)(y) //  def or = λx.λy.((x true) y)  p.54,55
  const lcEq = m => n => lcAnd(lcLeq(m)(n))(lcLeq(n)(m))
  const lcSub = m => n => n(n => f => x => n(g => h => h(g(f)))(y => x)(y => y))(m)
  const pred = x => x - 1 // ???
  
  // combinators  see also: web pages re combinators and javascript  glebec?
  const I = x => x
  const K = x => y => x
  const KI = x => y => y
  const testCombinators = () => {
    const a = "aaa";
    const b = "bbb";
    console.log("lambda.js testCombinators:");
    console.log("I(a)", I(a));
    console.log("K(a)(b)", K(a)(b));
    console.log("KI(a)(b)", KI(a)(b));
  }

  // SICP ch 2 pp 79+
  const pair79 = (x, y) => (m) => m === 0
    ? x
    : m === 1
    ? y
    : error(m, "arg not 0 or 1 -- pair")
  
  // SICP pair with an Object as content of the pair
  const pairWobj = (x, y, obj = {name: "testing"}) => (m) => m === 0
    ? x
    : m === 1
    ? y
    : m === 2
    ? obj
    : error(m, "arg not 0 or 1 or 2 -- pair")
  
  // SICP ch 2 pp 87+
  const scale_list = (items, factor) => is_null(items)
    ? null
    : pair(head(items) * factor, scale_list(tail(items), factor))
  // display(boxify(scale_list(list3, 10)));
  // p. 91
  const map = (fun, items) => is_null(items)
    ? null
    : pair(fun(head(items)), map(fun, tail(items)))
  const abs = n => Math.abs(n);
  const count_leaves = x => is_null(x)
    ? 0
    : ! is_pair(x)
    ? 1
    : count_leaves(head(x)) + count_leaves(tail(x))
  // display(count_leaves(list3)); // 14
  // display(count_leaves(list4)); // 4

  
  // SICP and GM books, etc.
  const pair = (x, y) => m => m(x, y)
  const pairGM = x => y => m => m(x, y) // OR x => y => m => m(x)(y) ?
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
  const testLambd = () => {
    const pair01 = pair(1,2);
    const pair02 = pairGM(3)(4);
    console.log(pair01); // function pair(m)
    console.log(head(pair01)); // 1
    console.log(tail(pair02)); // 4
    console.log(boxify(pair01)); // [1,2]
    return "OK";
  }
  
  // compose, pipe  see Eric Elliot, "Composing Software" p.69 p.16 p.7
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)
  const compose2 = (f, g) => x => f(g(x))
  
  // LOGO
  const BUTFIRST = tail
  const BUTLAST = butlast
  const COUNT = length
  const EMPTYq = emptyq
  const FIRST = head
  const FPUT = () => "TODO"
  const ITEM = () => "TODO"
  const LAST = last
  const LIST = listArgs
  
  // Lisp
  const CONS = pair
  const CAR = head
  const CDR = tail
  const LISTP = listArgs
  const APPEND = append
  const LENGTH = length
  const REVERSE = reverse
  
  const help = () => "TODO provide help information"
  
  switch (action) {
  case "tests": return {testLambd, testCombinators};
  case "gregm": return {identity, apply, self_apply, identity2, select_first, select_second, make_pair, cond, gmTrue, gmFalse, gmNot, gmZero, gmSucc, gmOne, testGM};
  case "logo": return {BUTFIRST, BUTLAST, COUNT, EMPTYq, FIRST, FPUT, ITEM, LAST, LIST};
  case "lisp": return {CONS, CAR, CDR, LISTP, APPEND, LENGTH, REVERSE};
  case "compose": return {compose, pipe, compose2};
  case "walsh": return {lcTrue, lcFalse, lcIf, lcNot, lcZero, lcSucc, lcChurchToInt, lcOne, lcTwo, lcAdd, lcMult, lcThree, lcFirst, lcSecond, lcPair, lcNil, lcHead, lcTail, lcIsZero, lcLeq, lcAnd, lcOr, lcEq, lcSub};
  case "combinators": return {I, K, KI, testCombinators};
  case "help": return {help};
  case "default": 
  default: // null, undefined
    return {pair, pairGM, head, tail, display, boxify, list, listArgs, append, is_null, length, reverse, last, butlast, emptyq, ycomb, testLambd, testCombinators, testGM}
  }
}
// the following lines are just for testing, and also show how a user should use xh.lambd
//var {pair, pairGM, head, tail, display, boxify, list, listArgs, append, is_null, length, reverse, last, butlast, emptyq, ycomb, testLambd} = xh.lambd("default");
//console.log(head(pair(101, 102))); // 101
//testLambd();
//console.log(boxify(listArgs(1,2,3,4,5,6,7,8,9)));

/*
// example of use from Dev Tools while running Food Recipes" model
var lambd = xh.lambd;
var {pair, pairGM, head, tail, display, boxify, list, listArgs, append, is_null, length, reverse, last, butlast, emptyq, ycomb, testLambd, testCombinators, testGM} = xh.lambd("default");
var pair01 = pair(8,5);
console.log(head(pair01));
console.log(tail(pair01));
console.log(boxify(pair01));

var root = xh.root();
console.log(root.name());
var node = root.first().last().first().first();
var arr = node.childrenAsArray().map((item) => item.name());
var list01 = list(arr.reverse());
console.log(boxify(list01));
// ["sprinkleWith_54", ["butter_83", null]]
*/

