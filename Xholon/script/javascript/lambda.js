/*
Ken Webb, 20 Jan 2021

https://en.wikipedia.org/wiki/Lambda_calculus
Lambda calculus (also written as λ-calculus) is a formal system in mathematical logic for expressing computation based on function abstraction and application using variable binding and substitution. It is a universal model of computation that can be used to simulate any Turing machine. It was introduced by the mathematician Alonzo Church in the 1930s as part of his research into the foundations of mathematics.
*/

(() => {
  // The lambda calculus incorporates two simplifications
  // The first simplification is that the lambda calculus treats functions "anonymously", without giving them explicit names
  
  // square_sum
  // λx.λy.x*x + y*y
  (x, y) => x*x + y*y
  
  // id
  // λx.x
  x => x
  
  // The second simplification is that the lambda calculus only uses functions of a single input. An ordinary function that requires two inputs, for instance the square_sum function, can be reworked into an equivalent function that accepts a single input, and as output returns another function, that in turn accepts a single input.
  x => (y => x*x + y*y)
  
  // This method, known as currying, transforms a function that takes multiple arguments into a chain of functions each with a single argument. 
  console.log( (x => (y => x*x + y*y))(5)(2) ) // 29
  console.log( ((x => (y => x*x + y*y))(5))(2) ) // 29
  
  console.log( (x => x)(999) ) // 999
  
  //λx.x*x+2 // lambda notation
  x => x*x + 2 // JS
  
  // A = (λx.x*x)(5)
  console.log((x => x*x)(5))
  // or
  const a = x => x*x
  const A = a(5)
  console.log(A)
  
  // other references:
  // https://www.mscs.dal.ca/~selinger/papers/papers/lambdanotes.pdf
  // http://www.allisons.org/ll/FP/Lambda/Examples/
  // 
  
  // TODO write a function/lambda that transforms lambda notation into JavaScript
  
  // http://rosettacode.org/wiki/Y_combinator
  const Y = f => (x => x(x))(y => f(x => y(y)(x)))
  const fac = Y(f => n => n > 1 ? n * f(n-1) : 1)
  console.log(fac(5))
})()

// book: Greg Michaelson, An introduction to functional programming through lambda calculus. 1988
// BNF:
// <expression> ::= <name> | <function> | <application>
// <function> ::= λ<name>.<body>
// <body> ::= <expression>
// <application> ::= (<function expression> <argument expression>)
// <function expression> ::= <expression>
// <argument expression> ::= <expression>
(() => {
  // λx.x  p17
  const id = x => x
  console.log(id(17)) // 17
  
  // 
  console.log((y => y)(19)) // 19
  
  // (λx.x λa.λb.b)
  // all of the following work
  console.log( (x => x)  (a => b => b)  (77)(78)  ) // 78
  console.log( ((x => x) (a => b => b)  (77)(78)) ) // 78
  console.log( ((x => x) (a => b => b)) (77)(78)  ) // 78
  console.log( ((x => x) (a => b => b)  (77))(78) ) // 78
  
  // λfirst.λsecond.first
  const funk = first => second => first
  console.log(funk("uno")("dos")) // uno
  
  // λf.λa.(f a)
  const funk2 = f => a => (f(a))
  const funk3 = funk2(x => x + 1)
  console.log(funk2(funk3)(13)) // 14
  
  // (λx.x λx.x)  p18
  const id2 = x => x
  console.log(id2) // function id2(x)
  console.log(id2(id2)) // function id2(x)
  console.log(id2 === (id2(id2))) // true
  
  // identity operations  p19
  const identity0a = n => n + 0
  const identity0s = n => n - 0
  const identity1m = n => n * 1
  const identity1d = n => n / 1
  
  // 2.7 Self application function  p19
  // λs.(s s)
  const sa = s => s(s)
  console.log(id, sa(id))
  console.log(sa(id)(17)) // 17
  
  // 2.8 Functipn application function
  // λfunc.λarg.(func arg)
  const fa = func => arg => func(arg)
  
  
})()

// p24+ book: p31
// def <name> = <function>
(() => {
  // def identity = λx.x
  const identity = x => x
  
  // def self_apply = λs.(s s)
  const self_apply = s => s(s)
  
  // def apply = λfunc.λarg.(func arg)
  const apply = func => arg => func(arg)
  
  // For example, let us define a function with the same effect as the identity function:
  // def identity2 = λx.((apply identity) x)
  const identity2 = x => apply(identity(x))
  
  console.log(identity(5), identity2(identity)(5)) // 5 5
  console.log(identity(5) === identity2(identity)(5)) // true
})()

// https://www.47deg.com/blog/tags/lambda-calculus/
// 5 parts
// https://www.47deg.com/blog/lambda-js-1/
(() => {
  const id = a => a
  console.log(id) // [Function: id]  function id(a)
  console.log(id(3)) // 3
  
  const add = x => y => x + y
  console.log(add(5)(6)) // 11
  
  const norm = x => y => {
    const sqX = x * x
    const sqY = y * y
    return sqX + sqY
  }
  
  const norm2 = x => y => (sqX => (sqY => sqX + sqY) (y * y) ) (x * x)
  
  console.log(norm(3)(2)) // 13
  console.log(norm(0)(0)) // 0
  
  console.log(norm2(3)(2)) // 13
  console.log(norm2(0)(0)) // 0
})()

// https://www.47deg.com/blog/lambda-calculus-in-javascript-part-2/
((a, b, c) => {
  // Boolean values
  // "In our encoding, each Boolean value is thought of as a “gate” with two wires.
  // The output of this gate comes from one of the wires; which one it is depends on the Boolean value."
  const true_  = x => y => x
  const false_ = x => y => y
  // The conditional, which we usually represent as if (cond) a else b
  const if_ = cond => a => b => cond(a)(b)
  
  // cond == true_
  //if_(true_)(a)(b) = true_(a)(b) = (x => y => x)(a)(b) == a
  console.log(if_(true_)(a)(b)) // AAA
  
  // cond == false_
  //if_(false_)(a)(b) = false_(a)(b) = (x => y => y)(a)(b) == b
  console.log(if_(false_)(a)(b)) // BBB
  
  // write the not function on Booleans
  // using regular JavaScript
  //const not = (cc) => {if(cc) return false; else return true} // false
  const not = cc => cc ? false : true
  console.log(not(c))
  
  // using our definitions for if_, true_, and false_
  const not2 = (cc) => if_(cc)(false_)(true_)
  // expanding the definitions
  //const not = (cc) => cc(false_)(true_)
  //const not = (cc) => cc(x => y => y)(x => y => x)
  console.log(not2(c))
  // TODO doesn't all work yet
  
})("AAA", "BBB", x => x === x)

// Formality project - see ~/nodespace/Formality/Suit2b.js
(() => {
  //var _true = (_0=>(_1=>_0));
  //var _false = (_0=>(_1=>_1));
  var _true = _0=>_1=>_0
  var _false = _0=>_1=>_1
  
  console.log(_true)
  console.log(_true())
  console.log(_true(2))
  console.log(_true(2)(3))  // 2
  console.log(_false(2)(3)) // 3
  
})()

// https://github.com/topics/lambda-calculus
// https://github.com/sdiehl/write-you-a-haskell  http://dev.stephendiehl.com/fun/003_lambda_calculus.html

// https://github.com/glebec/lambda-talk  https://glebec.github.io/lambda-talk/
  // https://www.youtube.com/watch?v=3VQ382QG-y4
  // https://speakerdeck.com/glebec/lambda-as-js-or-a-flock-of-functions-combinators-lambda-calculus-and-church-encodings-in-javascript
  // see my lambda_glebec.js

// https://en.wikipedia.org/wiki/SKI_combinator_calculus
/*
The SKI combinator calculus is a combinatory logic, a computational system that may be perceived as a reduced version of the untyped lambda calculus. It can be thought of as a computer programming language, though it is not convenient for writing software. Instead, it is important in the mathematical theory of algorithms because it is an extremely simple Turing complete language. It was introduced by Moses Schönfinkel[1] and Haskell Curry.[2]

All operations in lambda calculus can be encoded via abstraction elimination into the SKI calculus as binary trees whose leaves are one of the three symbols S, K, and I (called combinators).

Although the most formal representation of the objects in this system requires binary trees, they are usually represented, for typesetability, as parenthesized expressions, either with all the subtrees parenthesized, or only the right-side children subtrees parenthesized. So, the tree whose left subtree is the tree KS and whose right subtree is the tree SK is usually typed as ((KS)(SK)), or more simply as KS(SK), instead of being fully drawn as a tree (as formality and readability would require). Parenthesizing only the right subtree makes this notation left-associative: ISK means ((IS)K).

I is redundant, as it behaves the same as SKK, but is included for convenience. 
*/

// https://github.com/antlr/grammars-v4/tree/master/lambda
// https://github.com/antlr/grammars-v4/blob/master/lambda/lambda.g4
/*
BSD License
Copyright (c) 2013, Tom Everett
All rights reserved.

KSW this is the same as in Michaelson book p.45

grammar lambda;

expression
    : VARIABLE | function_ | application
    ;

function_
    : 'λ' VARIABLE '.' scope
    ;

application
    : '(' expression expression ')'
    ;

scope
    : expression
    ;


VARIABLE
    : [a-z] [a-zA-Z0-9]*
    ;

WS
   : [ \t\r\n] -> skip
   ;

*/

// examples:
/*
λa.(a b)
λa.ab
λa.(a b)
(λa.a g)bc
((λa.a b) c)
*/



