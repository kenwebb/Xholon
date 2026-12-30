/**
Ken Webb
2025 Dec 4

(1) Intro to Lambda Calculus: Syntax, evaluation, terminology (compared to Haskell, Python, JavaScript)  by Adam Jones, 3 years ago
https://www.youtube.com/watch?v=b5VhYkvOk30&list=PLoyEIY-nZq_uipRkxG79uzAgfqDuHzot-

(2) Building a lambda calculus parser in TypeScript
https://www.youtube.com/watch?v=phnbfAQPmn4
In our quest to learn about Hindley-Milner type inference algorithms,
this video looks at implementing our lambda calculus language in TypeScript.
We start by defining various models to represent our lambda expressions and Hindley-Milner types,
then build a parser with the `@masala/parser` parser combinator library
to parse a simple functional programming language with variables, function abstraction, function application and let bindings.
We then test everything is working as we expect.

(3) Adam Jones site
https://adamjones.me/

(4) Adam Jones github
https://github.com/domdomegg

(5) Extra minimal TypeScript implementation of Hindley-Milner type inference 
https://github.com/domdomegg/hindley-milner-typescript-minimal

(6) Web app to help teach HM type inference  adamjones.me/ottie/ 
https://github.com/domdomegg/ottie

In this file, for now, I am only using material from video 1.
 */

// identity  (\x -> x) 3
(x => x)(3)

// exercise 2
(x => (y => x))(1)(2)

// ===============================
// exercise 4
// ===============================

/* lambda
(\odd -> odd 3)
  (\x -> equals (mod x 2) 1)
*/

// javascript
const mod = (a, b) => a % b;
(odd => odd 3)
  (x => equals (mod x 2) 1)

/* node
> let mod = (a, b) => a % b;
undefined
> mod(3,2)
1
> ((a, b) => a % b)(3,2)
1
> (a => b => a % b)(3)(2)
1
> ((a) => (b) => a % b)(3)(2)
1
> mod = ((a) => (b) => a % b);
> mod(3)(2)

> let equals = ((a) => (b) => a === b);
undefined
> equals(4)(4)
true
> equals(4)(3)
false
> 
*/

// final version of exercise 4
//(\odd -> odd 3)
//  (\x -> equals (mod x 2) 1)

var mod = ((a) => (b) => a % b);
var equals = ((a) => (b) => a === b);
(odd => odd(3))
  (x => equals(mod(x)(2))(1))
// in Dev Tools and in node, the result is: true

// this also works
((mod, equals) => {
  (odd => odd(3))(x => equals(mod(x)(2))(1))
})(((a) => (b) => a % b), ((a) => (b) => a === b))

// and this works
((mod, equals) => (odd => odd(3))(x => equals(mod(x)(2))(1)))(((a) => (b) => a % b), ((a) => (b) => a === b))

// Xholon

(
  (rute, identitee, frst, nxt) => {
    console.log(rute.name());
    console.log(identitee(rute).name());
    console.log(frst(rute).name());
    console.log(nxt(frst(rute)).name());
    return;
  }
)
(xh.root(), ((x) => x), ((x) => x.first()), ((x) => x.next()))
//(xh.root(), (x => x), (x => x.first()), (x => x.next())) // this also works

// const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)

(
  (rute, identitee, frst, nxt, name, compose) => {
    console.log(rute.name());
    console.log(identitee(rute).name());
    console.log(frst(rute).name());
    //console.log(nxt(frst(rute)).name()); // OK
    //console.log(compose(nxt, frst)(rute).name()); // OK
    console.log(compose(name, nxt, frst)(rute)); // OK
    return;
  }
)
(xh.root(), ((x) => x), ((x) => x.first()), ((x) => x.next()), ((x) => x.name()), (...fns) => x => fns.reduceRight((y, f) => f(y), x))

(
  (rute, identitee, frst, nxt, name, compose) => {
    console.log(
      rute.name(),
      identitee(rute).name(),
      frst(rute).name(),
      compose(name, nxt, frst)(rute)
    );
    return;
  }
)
(
  xh.root(),
  ((x) => x),
  ((x) => x.first()),
  ((x) => x.next()),
  ((x) => x.name()),
  (...fns) => x => fns.reduceRight((y, f) => f(y), x)
)

(
  (rute, identitee, frst, nxt, naim, logg, compose) => {
    logg("testing");
    console.log(
      naim(rute),
      naim(identitee(rute)),
      naim(frst(rute)),
    );
    compose(logg, naim, nxt, frst)(rute);
    return;
  }
)
(
  xh.root(),
  ((x) => x),
  ((x) => x.first()),
  ((x) => x.next()),
  ((x) => x.name()),
  ((x) => {console.log(x); return x;}),
  (...fns) => x => fns.reduceRight((y, f) => f(y), x)
)

(
  (rute, identitee, frst, nxt, prnt, xhcee, naim, idee, logg, compose, pipe) => {
    compose(logg, naim)(rute);
    compose(logg, naim, identitee)(rute);
    compose(logg, naim, frst)(rute);
    compose(logg, naim, nxt, frst)(rute);
    pipe(frst, nxt, naim, logg)(rute);
    return;
  }
)(
  xh.root(),
  ((x) => x),
  ((x) => x.first()),
  ((x) => x.next()),
  ((x) => x.parent()),
  ((x) => x.xhc()),
  ((x) => x.name()),
  ((x) => x.id()),
  ((x) => {console.log(x); return x;}),
  (...fns) => x => fns.reduceRight((y, f) => f(y), x),
  (...fns) => x => fns.reduce((y, f) => f(y), x)
)

// the following yields -1
// (λa(λb.a-b 3) 4)
(a => (b => a - b))(3)(4)

// examples for AI:
lambda calculus: (λodd -> odd 3)(λx -> equals (mod x 2) 1)
javascript: (odd => odd(3))(x => equals(mod(x)(2))(1))

lambda calculus: (λa(λb.a-b 3) 4)
javascript: (a => (b => a - b))(3)(4)

