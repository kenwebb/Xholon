/**
  mixins01.js
  Ken Webb, 15 April, 2021
  
  (1) Composing Software, Eric Elliot
  
  (2) The Joy of JavaScript, Luis Atencio
  
  (3) https://github.com/airbnb/javascript/tree/master/react#mixins
  
  (4) https://reactjs.org/blog/2016/07/13/mixins-considered-harmful.html
      Mixins Considered Harmful, July 13, 2016 by Dan Abramov
  
  (5) see also: process01.js
*/

(() => {
  /* ref [4]
  Higher-Order Components Explained
  Let’s forget about React for a second. Consider these two functions that add and multiply numbers, logging the results as they do that:
  */
  
  function addAndLog(x, y) {
    var result = x + y;
    console.log('result:', result);
    return result;
  }
  
  function multiplyAndLog(x, y) {
    var result = x * y;
    console.log('result:', result);
    return result;
  }
  
  /*
  Let’s say that we want to extract the logging logic out of these functions without changing their signatures.
  How can we do this? An elegant solution is to write a higher-order function, that is,
  a function that takes a function as an argument and returns a function.
  
  Again, it sounds more intimidating than it really is:
  */
  
  function withLogging(wrappedFunction) {
    // Return a function with the same API...
    return function(x, y) {
      // ... that calls the original function
      var result = wrappedFunction(x, y);
      // ... but also logs its result!
      console.log('result:', result);
      return result;
    };
  }
  
  
})()

(() => {
  /*
  The withLogging higher-order function lets us write add and multiply without the logging statements,
  and later wrap them to get addAndLog and multiplyAndLog with exactly the same signatures as before:
  */
  
  function add(x, y) {
    return x + y;
  }
  
  function multiply(x, y) {
    return x * y;
  }
  
  function withLogging(wrappedFunction) {
    return function(x, y) {
      var result = wrappedFunction(x, y);
      console.log('result:', result);
      return result;
    };
  }
  
  // Equivalent to writing addAndLog by hand:
  var addAndLog = withLogging(add);
  
  // Equivalent to writing multiplyAndLog by hand:
  var multiplyAndLog = withLogging(multiply);
  
})()

// my own version using ES6
(() => {
  const add = (x, y) => x + y
  const multiply = (x, y) => x * y
  const withLogging = wrappedFunction => (x, y) => {
    const result = wrappedFunction(x, y)
    console.log('result:', result)
    return result
  }
  const addAndLog = withLogging(add)
  const multiplyAndLog = withLogging(multiply)
  
  addAndLog(3, 4)
  multiplyAndLog(5, 6)
})()

/* see ref[4]
  There is just one final step left to do.
  ...
  We call this pattern a “higher-order component”.
  ... with complete React component example
*/

