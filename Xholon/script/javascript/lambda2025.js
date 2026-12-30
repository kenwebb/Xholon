// Ken Webb
// 2025 Sept 7
//
// (1) Lambda book - new attempt
// Greg Michaelson, Functional Programming through Lambda Calculus
// all functions that have a "def"
// p. 31  def <name> = <function>

// (2) also: https://glebec.github.io/lambda-talk/
// Lambda as JS, or A Flock of Functions
// In mathematical notation, := means “is defined as”.

//const chalk = require('chalk')
//const green = chalk.green.bind(chalk)
//const red = chalk.red.bind(chalk)
const green = () => '✔'
const red = () => '✖'
const header = str => console.log('\n' + str + '')
const errs = []
const demo = (msg, bool) => {
  if (typeof bool === 'function') bool = bool(true)(false)
  if (!!bool !== bool) throw TypeError('second arg must be boolean (JS or LC)')
  console.log(`${bool ? green('✔') : red('✖')} ${msg}`)
  if (!bool) errs.push(Error(red(`Spec fail: ${msg} -> ${bool}`)))
}

// Identity
// def identity = \x.x  or λx.x
const I = x => x
const identity = I // [1]
const Idiot = I
header('I := λx.x')
console.log(I(I) === I) // true

const tweet = Symbol('tweet')
const chirp = Symbol('chirp')
demo('I tweet = tweet', I(tweet) === tweet)
demo('I chirp = chirp', I(chirp) === chirp)

// Mockingbird
// def self_apply = λs(s s)
const self_apply = s => s(s) // [1]
const ω = fn => fn(fn) // [2]
const M = ω
const Mockingbird = M
header('Mockingbird := M := ω := λf.ff')
console.log(M(I) === I(I) && I(I) === I) // true
console.log(M(I) === self_apply(I)) // true

// True and False
header('T := λxy.x')
const T = thn => els => thn
header('F := λxy.y')
const F = thn => els => els
demo('T tweet chirp = tweet', T(tweet)(chirp) === tweet)
demo('F tweet chirp = chirp', F(tweet)(chirp) === chirp)

// def apply = λfunc.λarg().(func arg)
const apply = func => arg => func(arg)

// def identity2 = λx.((apply identity) x)
const identity2 = x => apply(identity)(x) // ???

// def self_apply2 = λs.((apply s) s)
const self_apply2 = s => apply(s)(s)

// Cardinal
header('Cardinal := C := flip := λfab.fba')
const flip = func => a => b => func(b)(a)
const C = flip
const Cardinal = C
// With the Cardinal, we can derive F from the flip of T:
header('F = C T')
demo('flip T tweet chirp = chirp', flip(T)(tweet)(chirp) === chirp)

// Negation, NOT
header('NOT := λb.bFT')
const NOT = chooseOne => chooseOne(F)(T)
demo('NOT T = F', NOT(T) === F)
demo('NOT F = T', NOT(F) === T)
demo('CF = T', C(F)(tweet)(chirp) === tweet)
demo('CT = F', C(T)(tweet)(chirp) === chirp)

// Conjunction and Disjunction

header('AND := λpq.pqF')
const AND = p => q => p(q)(F)
demo('AND F F = F', AND(F)(F) === F)
demo('AND T F = F', AND(T)(F) === F)
demo('AND F T = F', AND(F)(T) === F)
demo('AND T T = T', AND(T)(T) === T)

header('OR := λpq.pTq')
const OR = p => q => p(T)(q)
demo('OR F F = F', OR(F)(F) === F)
demo('OR T F = T', OR(T)(F) === T)
demo('OR F T = T', OR(F)(T) === T)
demo('OR T T = T', OR(T)(T) === T)

// Demo: De Morgan’s Laws
header('De Morgan: not (and P Q) = or (not P) (not Q)')
function deMorgansLawDemo (p, q) { return NOT(AND(p)(q)) === OR(NOT(p))(NOT(q)) }
demo('NOT (AND F F) = OR (NOT F) (NOT F)', deMorgansLawDemo(F, F))
demo('NOT (AND T F) = OR (NOT T) (NOT F)', deMorgansLawDemo(T, F))
demo('NOT (AND F T) = OR (NOT F) (NOT T)', deMorgansLawDemo(F, T))
demo('NOT (AND T T) = OR (NOT T) (NOT T)', deMorgansLawDemo(T, T))

