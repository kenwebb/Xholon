# lambda
# 
# see my Michaelson book

# nearley
#nearleyc lambda.ne -o lambda.js
#nearley-test -q -i '' lambda.js

# https://github.com/kach/nearley/blob/master/builtin/whitespace.ne
# Whitespace: `_` is optional, `__` is mandatory.
#_  -> wschar:* {% function(d) {return null;} %}
#__ -> wschar:+ {% function(d) {return null;} %}
#wschar -> [ \t\n\v\f] {% id %}

@builtin "whitespace.ne" # `_` means arbitrary amount of whitespace

# based on: https://medium.com/@gajus/parsing-absolutely-anything-in-javascript-using-earley-algorithm-886edcc31e5e
@{%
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
%}

# 2.2 Syntax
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

# KSW added
#ParenthOpen             -> [ "(" ] {% function(d) {return null;} %}
#ParenthClose            -> [ ")" ] {% function(d) {return null;} %}

