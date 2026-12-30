// Generated automatically by nearley, version undefined
// http://github.com/Hardmath123/nearley

// https://omrelli.ug/nearley-playground/
/**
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

(function () {
function id(x) { return x[0]; }

const flatten = d => {
  return d.reduce(
    (a, b) => {
      return a.concat(b);
    },
    []
  );
}

// this doesn't seem to do anything
const flatten2 = d => {
  return flatten(flatten(d));
}

const filter = d => {
  return d.filter((token) => {
    return token !== null;
  });
}

const selectorBody = (d, i, reject) => {
  const tokens = filter(d);
  if (!tokens.length) {
    return reject;
  }
  return flatten(tokens);
}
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
