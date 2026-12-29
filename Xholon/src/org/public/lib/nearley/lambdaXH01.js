// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
console.log("lambdaXH01.js starting ...");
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
    {"name": "_$ebnf$1", "symbols": []},
    {"name": "_$ebnf$1", "symbols": ["_$ebnf$1", "wschar"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "_", "symbols": ["_$ebnf$1"], "postprocess": function(d) {return null;}},
    {"name": "__$ebnf$1", "symbols": ["wschar"]},
    {"name": "__$ebnf$1", "symbols": ["__$ebnf$1", "wschar"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "__", "symbols": ["__$ebnf$1"], "postprocess": function(d) {return null;}},
    {"name": "wschar", "symbols": [/[ \t\n\v\f]/], "postprocess": id},
    {"name": "expression", "symbols": ["name"]},
    {"name": "expression", "symbols": ["function"]},
    {"name": "expression", "symbols": ["application"], "postprocess": selectorBody},
    {"name": "function", "symbols": ["LAMBDA", "name", "DOT", "body"], "postprocess": selectorBody},
    {"name": "body", "symbols": ["expression"], "postprocess": selectorBody},
    {"name": "application", "symbols": [{"literal":"("}, "function_expression", "__", "argument_expression", {"literal":")"}]},
    {"name": "function_expression", "symbols": ["expression"]},
    {"name": "argument_expression", "symbols": ["expression"]},
    {"name": "name$ebnf$1", "symbols": [/[a-zA-Z0-9-_+]/]},
    {"name": "name$ebnf$1", "symbols": ["name$ebnf$1", /[a-zA-Z0-9-_+]/], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "name", "symbols": ["name$ebnf$1"]},
    {"name": "LAMBDA", "symbols": [{"literal":"λ"}], "postprocess": function(d) {return "" }},
    {"name": "DOT", "symbols": [{"literal":"."}], "postprocess": function(d) {return " => " }},
    {"name": "__", "symbols": [{"literal":" "}], "postprocess": function(d) {return " " }}
]
  , ParserStart: "expression"
}
console.log(grammar.ParserStart);
//if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
//   module.exports = grammar;
//} else {
   window.grammar = grammar;
//}

console.log("... lambdaXH01.js end");
})();
