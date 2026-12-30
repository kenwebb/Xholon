/*
  cats4progs01.js
  Ken Webb, 7 February 2021
  
  Programming with Categories (DRAFT)
  by Brendan Fong, Bartosz Milewski, David I. Spivak
  
  I am converting examples from Haskell to modern ES6/FP JavaScript
*/

((title) => {
  console.log(title)
  
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const words = sentence => sentence.split(" ")
  const length = list => list.length
  const countwords = sentence => compose(length, words)(sentence)
  
  const SENTENCE1 = "Hello world"
  
  console.log(words(SENTENCE1))
  console.log(length(["I","like","cats"]))
  console.log(countwords("Yay for composition!"))
  console.log(compose(length, words)("Yay for composition!"))
})("1.1 p.1-2")

((title) => {
  console.log(title)
  
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const words = sentence => sentence.split(" ")
  const length = list => list.length
  const countwords = sentence => compose(length, words) //(sentence)
  
  const SENTENCE1 = "Hello world"
  
  console.log(words(SENTENCE1))
  console.log(length(["I","like","cats"]))
  console.log(countwords()("Yay for composition!"))
  console.log(compose(length, words)("Yay for composition!"))
})("1.1 p.1-2 slight alternative")

((title) => {
  console.log(title)
  
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const words = sentence => sentence.split(" ")
  const length = list => list.length
  const countwords = compose(length, words)
  
  const SENTENCE1 = "Hello world"
  
  console.log(words(SENTENCE1))
  console.log(length(["I","like","cats"]))
  console.log(countwords("Yay for composition!"))
  //console.log(compose(length, words)("Yay for composition!"))
})("1.1 p.1-2 a better alternative")

((title) => {
  console.log(title)
  
  // lambdas
  const id = x => x
  const square = x => x ** 2
  const implies = x => y => !(x || y)
  
  // testing
  console.log(id(123))
  console.log(square(5))
  console.log(implies(true)(true))
  console.log(implies(true)(false))
  console.log(implies(false)(true))
  console.log(implies(false)(false))
})("1.4.1 The lambda calculus, p.23")

/* Types
JS doesn't use Types
one approach is to use comments with Hindley-Milner type specifications
I will use these
see for example, the ramdajs documentation
*/

