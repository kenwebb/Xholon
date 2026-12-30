/**
  this01.js
  Ken Webb, 3 May 2021
  
  I ran this in Firefox Dev Tools.
  see: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
  
  I also ran it with node:
ken@ken-HP-ZBook-15-G2:~/gwtspace/Xholon/Xholon/script/javascript$ node this01.js
undefined
false
{ one: 1, funk1: [Function: funk1], funk2: [Function: funk2] }
undefined
{ one: 1, funk1: [Function: funk1], funk2: [Function: funk2] }
undefined undefined
42

*/

const uno = (title) => {
  console.log(title)
  const abc = {
    one: 1,
    //funk1: () => console.log(this, one), // ReferenceError: one is not defined
    funk1: () => console.log(this),
    funk2: function() {
      //console.log(this, one) // ReferenceError: one is not defined
      console.log(this, this.one)
    }
  }
  const def = {
    two: "2",
    funk11: () => console.log(this, two)
  }
  console.log(this) // Window
  console.log(this === globalThis) // true
  console.log(abc) // Object { one: 1, funk1: funk1() }
  console.log(abc.funk1(), abc.funk2()) // Window  undefined
  
  const test = {
    prop: 42,
    func: function() {
      return this.prop;
    },
  };
  
  console.log(test.func()); // 42
  // expected output: 42
  
  return "DONE"
}

/* node
{ from: 'hello', to: 123, funk: [Function: funk] }
{ from: 'hello', to: 123, funk: [Function: funk] }
*/
//(() => {
const dos = (title) => {
  console.log(title)
  const Pair = (from, to) => ({from, to, funk: function() {return console.log(this)}})
  const abc = "hello"
  const def = 123
  const ONE = Pair(abc, def)
  console.log(ONE) // Object { from: "hello", to: 123, funk: funk() }
  ONE.funk() // Object { from: "hello", to: 123, funk: funk() }
}
//})()

(() => {
  uno("UNO")
  dos("DOS")
})()


