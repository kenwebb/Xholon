// simple add multiply grammar
// see PEG.js github page
// parses expressions like 2*(3+4)

start = additive

additive = left:multiplicative "+" right:additive / multiplicative

multiplicative = left:primary "*" right:multiplicative / primary

primary = integer / "(" additive:additive ")"

integer = digits:[0-9]+
