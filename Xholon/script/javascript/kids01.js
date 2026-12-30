/*
kids01.js
Ken Webb, 14 Mar 2021

FP Programming for Kids

One goal of this could be to write functions that can be pasted into a version of the Island Game.
ex: write and solve puzzles that enable things to happen

*/

// 1
console.log("Hello World")

// 2
(() => {
  console.log("Hello World")
})()
// and offer this in many different languages

// 3  impure function
(() => {
  const log = str => console.log(str)
  const STR = "Hello World"
  log(STR)
})()

// 4 pure function, trace
(() => {
  const trace = str => {
    console.log(str)
    return str
  }
  const STR = "Hello World"
  trace(STR)
})()


