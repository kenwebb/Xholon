/*
SICP JS
Ken Webb
17 August, 2023
https://mitpress.mit.edu/9780262367622/structure-and-interpretation-of-computer-programs/

- see Eugenia Cheng "The Joy of Abstraction": ordered pairs, projections
*/

(() => {
  
  // useful utilities that will not be explained just yet
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x);
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x);
  const composeFromArray = (fns) => x => fns.reduceRight((y, f) => f(y), x);
  
  // pair
  const pair = (thing1, thing2) => [thing1, thing2];
  
  //list
  const list = (...args) => args.reduceRight((acc, curr) => pair(curr, acc), null);
  const listFromArr = (arr) => arr.reduceRight((acc, curr) => pair(curr, acc), null);
  
  // the input could be a "list" or a "pair", which for the head and tail functions are indistinguishable
  // in lisp and scheme, these functions are called "car" and "cdr"
  // they could also be called "left" and "right", or "0" and "1"
  const head = list => list[0];
  const tail = list => list[1];
  
  const car = list => head(list);
  const cdr = list => tail(list);
  
  // projection functions from X x Y, where X and Y are sets; see Category Theory books
  // use Greek letter for Pi π
  const π1 = pair => head(pair);
  const π2 = pair => tail(pair);
  
  // List example
  const alist = [1, [2, [3, null]]];
  
  // Binary Tree example
  const abtree = [[1, 2], [3, null]];
  
  // with more visible nested layout
  
  // List example
  const nalist01 = 
  [1,
    [2, 
      [3, null]
    ]
  ];
  
  // Binary Tree example
  const nabtree01 =
  [
    [1, 2],
    [3, null]
  ];
  
  // a Perfect Binary Tree example
  const nabtree02 =
  [
    [1, 2],
    [3, 4]
  ];
  
  // a Perfect Binary Tree example
  const nabtree03 =
  [
    [
      [1, 2],
      [3, 4]
    ],
    [
      [5, 6],
      [7, 8]
    ]
  ];
  
  // testing
  console.log(alist);
  console.log(nabtree03);
  console.log(pair("Hello", "World"));
  console.log(JSON.stringify(list(1,2)));
  console.log(JSON.stringify(list(1,2,3)));
  console.log(JSON.stringify(list(1,2,3,4)));
  console.log(JSON.stringify(list(1,2,3,4,5)));
  console.log(JSON.stringify(list(1,2,3,4,5,6,7,8,9,10)));
  
  // test "head" and "tail"
  console.log("\ntesting head and tail ...");
  const htlist = list(1,2,3,4,5,6,7,8,9,10);
  console.log(head(htlist));
  console.log(tail(htlist));
  console.log(tail(tail(htlist)));
  console.log(head(tail(tail(htlist))));
  console.log(`${tail(tail(htlist))}\n`); // this flattens the list
  
  // test "car" and "cdr"
  console.log("\ntesting car and cdr ...");
  //const htlist = list(1,2,3,4,5,6,7,8,9,10);
  console.log(car(htlist));
  console.log(cdr(htlist));
  console.log(cdr(cdr(htlist)));
  console.log(car(cdr(cdr(htlist))));
  console.log(`${cdr(cdr(htlist))}\n`); // this flattens the list
  
  // use Array.flat
  console.log(list(1,2,3,4).flat(4));
  
  // new Array  .fill
  const farr = new Array(42).fill(0);
  console.log(farr);
  console.log(JSON.stringify(listFromArr(farr)));
  
  // 1,2,3,...
  const garr = new Array(42).fill(1).map((item, index) => item + index);
  console.log(garr);
  console.log(JSON.stringify(listFromArr(garr)));
  
  // test compose with tail and head on lists
  const cdddar = list => compose(car, cdr, cdr, cdr)(list);
  console.log(`\ncdddar: ${cdddar(list(1,2,3,4,5,6,7,8,9,10))}\n`);
  
  // TODO write a functiion "cr" or "c_r" that takes a string with alphabet a/d,
  //  and processes the string as a path expression
  // ex: cr(ddda)(list);
  // 
  // String -> Array of Function
  // pex a path expression (ex: "ddda")
  // for now, pex is assumed to e in right to left compose order, rather than pipe order
  // actually, it just handles whichever order is specified in its input
  const c_r = pex => pex.trim().split("").map((item) => item === "a" ? car : cdr);
  // testing
  const pexstr = "addd"; // cdddar()
  const pexarr = c_r(pexstr);
  console.log(pexstr, pexstr.trim().split(""), pexarr.length, pexarr);
  const pexresult = composeFromArray(pexarr)(list(1,2,3,4,5,6,7,8,9,10));
  console.log(pexresult);
  
  // complete c_r
  const c_r2 = pex => composeFromArray(pex.trim().split("").map((item) => item === "a" ? car : cdr));
  const pexresult2 = c_r2("addddd")(list(1,2,3,4,5,6,7,8,9,10));
  console.log(pexresult2);
  // TODO write c_r3 function using reduce()
  
  // trees
  // https://sourceacademy.org/sicpjs/2.2.2
  /*
2.2.2   Hierarchical Structures
The representation of sequences in terms of lists generalizes naturally to represent sequences whose elements may themselves be sequences.
For example, we can regard the object [[1, [2, null]], [3, [4, null]]] constructed by

pair(list(1, 2), list(3, 4)); 

as a list of three items, the first of which is itself a list, [1, [2, null]].
Figure 2.5 shows the representation of this structure in terms of pairs. 
  */
  
  const hstruct1 = pair(list(1,2), list(3,4));
  console.log(JSON.stringify(hstruct1));
  //result: [[1,[2,null]],[3,[4,null]]]
})()

/* results
base) ken@ken-HP-ZBook-15-G2:~/gwtspace/Xholon/Xholon/script/javascript$ node sicpjs02.js 
[ 1, [ 2, [ 3, null ] ] ]
[ [ [ 1, 2 ], [ 3, 4 ] ], [ [ 5, 6 ], [ 7, 8 ] ] ]
[ 'Hello', 'World' ]
[1,[2,null]]
[1,[2,[3,null]]]
[1,[2,[3,[4,null]]]]
[1,[2,[3,[4,[5,null]]]]]
*/

