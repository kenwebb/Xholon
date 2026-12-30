/**
Ken Webb, 7 Jul 2023

book: Greg Michaelson, An introduction to functional programming through lambda calculus. Dover Edition, 2011
BNF: (p. 21)
<expression> ::= <name> | <function> | <application>
<function> ::= λ<name>.<body>
<body> ::= <expression>
<application> ::= (<function expression> <argument expression>)
<function expression> ::= <expression>
<argument expression> ::= <expression>

TODO OK
- write a ANTLR or nearley parser ased on the BNF grammer in the book
 - have it generate Javascript or other language that does lambdas

*/

(() => {
  // λx.x  p23 identity function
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
  
  // (λx.x λx.x)  p23 identity function applied to itself
  const id2 = x => x
  console.log(id2) // function id2(x)
  console.log(id2(id2)) // function id2(x)
  console.log(id2 === (id2(id2))) // true
  
  // identity operations  p24
  const identity0a = n => n + 0
  const identity0s = n => n - 0
  const identity1m = n => n * 1
  const identity1d = n => n / 1
  
  // 2.5.2 Self application function  p24
  // λs.(s s)
  const sa = s => s(s)
  console.log(id, sa(id))
  console.log(sa(id)(17)) // 17
  
  // 2.5.3 Functipn application function  p28
  // λfunc.λarg.(func arg)
  const fa = func => arg => func(arg)
    
})()

// p31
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

// p34
(() => {
  const identity = x => x
  const apply = func => arg => func(arg)
  const inc = z => z + 1
  
  // def select_first = λfirst.λsecond.first
  const select_first = first => second => first
  
  // def select_second = λfirst.λsecond.second
  const select_second = first => second => second
  
  console.log(select_first("first")("second")) // first
  console.log(select_second("first")("second")) // second
  console.log(apply(inc)(5)) // 6
  
  //console.log(apply(select_first(identity("x")), "y")) // ???
  const abc = identity("one")
  console.log(abc)
  const def = select_first(identity("one"))("two")
  console.log(def)
  //const ghi = apply(select_first(identity("one"))("two"))(8) // ???
  console.log(ghi)
})()


// 2.9.3 Making pairs from two arguments  p36
(() => {
  // def make_pair = λfirst.λsecond.λfunc.((func first) second)
  
})()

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

/**
https://nearley.js.org/
https://nearley.js.org/docs/index
https://omrelli.ug/nearley-playground/

expression -> name | function | application
function -> "λ" name "." body
body -> expression
application -> "(" function_expression _ argument_expression ")"
function_expression -> expression
argument_expression -> expression
name -> [a-zA-Z0]:? [a-z0-9]:+
_ -> " "
#_ -> [\s]:*


# this also works:
expression -> name | function | application
function -> LAMBDA name DOT body
body -> expression {% function(d) {return d } %}
application -> "(" function_expression _ argument_expression ")"
function_expression -> expression
argument_expression -> expression
name -> [a-zA-Z0]:? [a-z0-9]:+ {% function(d) {return d } %}
LAMBDA -> "λ"
DOT -> "." {% function(d) {return " => " } %}
_ -> " " {% function(d) {return d } %}
#_ -> [\s]:*

# OR
expression -> name | function | application
function -> LAMBDA name DOT body
body -> expression {% function(d) {return d } %}
application -> "(" function_expression _ argument_expression ")"
function_expression -> expression
argument_expression -> expression
name -> [a-zA-Z0-9-_+]:+ {% function(d) {return d } %}
LAMBDA -> "λ"
DOT -> "." {% function(d) {return " => " } %}
_ -> " " {% function(d) {return " " } %}

 */

/**
//downloaded grammar.js
// Generated automatically by nearley, version undefined
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }
var grammar = {
    Lexer: undefined,
    ParserRules: [
    {"name": "expression", "symbols": ["name"]},
    {"name": "expression", "symbols": ["function"]},
    {"name": "expression", "symbols": ["application"]},
    {"name": "function", "symbols": ["LAMBDA", "name", "DOT", "body"]},
    {"name": "body", "symbols": ["expression"], "postprocess": function(d) {return d }},
    {"name": "application", "symbols": [{"literal":"(","pos":38}, "function_expression", "_", "argument_expression", {"literal":")","pos":46}]},
    {"name": "function_expression", "symbols": ["expression"]},
    {"name": "argument_expression", "symbols": ["expression"]},
    {"name": "name$ebnf$1", "symbols": [/[a-zA-Z0-9-_+]/]},
    {"name": "name$ebnf$1", "symbols": [/[a-zA-Z0-9-_+]/, "name$ebnf$1"], "postprocess": function arrconcat(d) {return [d[0]].concat(d[1]);}},
    {"name": "name", "symbols": ["name$ebnf$1"], "postprocess": function(d) {return d }},
    {"name": "LAMBDA", "symbols": [{"literal":"λ","pos":73}]},
    {"name": "DOT", "symbols": [{"literal":".","pos":79}], "postprocess": function(d) {return " => " }},
    {"name": "_", "symbols": [{"literal":" ","pos":87}], "postprocess": function(d) {return " " }}
]
  , ParserStart: "expression"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
 */

