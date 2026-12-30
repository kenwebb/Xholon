/*
  common01.js
  Ken Webb, 5 February 2021
  a module that exports common functions
  
  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export
*/

//(() => {
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)
  
  export {compose, pipe}
//})()

