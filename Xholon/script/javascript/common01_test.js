/*
  common01_test.js
  Ken Webb, 5 February 2021
  a module that imports common functions from common01.js
  
  without the import, just using the internal compose function:
   - this works in browser Dev Tools, and with node
  with the import:
   - this works with node
  
  to enable use of the import in node, the directory must have a package.json file:
  {"type": "module"}
  
  running in node:
ken:~/gwtspace/Xholon/Xholon/script/javascript$ node common01_test.js
TESTING 01
18
19
42
42

  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import
*/

//(() => {
  import {compose, pipe} from './common01.js';
  //const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  console.log("TESTING 01")
  
  const funk1 = a => a + 1
  const funk2 = a => a + 2
  console.log(funk1(17))
  console.log(funk2(17))
  console.log(funk2(funk1(39)))
  console.log(compose(funk2, funk1)(39))
//})()

