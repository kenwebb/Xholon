/*
SICP JS
Ken Webb
17 August, 2023
https://mitpress.mit.edu/9780262367622/structure-and-interpretation-of-computer-programs/
*/

(() => {
  
  const pair = (thing1, thing2) => [thing1, thing2];
  
  // TODO
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  //const list = (...args) => args.length;
  //const initialValue = null; //[];
  //const list = (...args) => args.reduceRight((acc, curr) => acc === null ? pair(curr, null) : pair(curr, acc), null); // OK
  // first time: pair(curr, null)
  // next times: pair(curr, acc)
  const list = (...args) => args.reduceRight((acc, curr) => pair(curr, acc), null);
  
  // List
  const alist = [1, [2, [3, null]]];
  
  // Binary Tree
  const abtree = [[1, 2], [3, null]];
  
  // with more visible nested layout
  
  // List
  const nalist01 = 
  [1,
    [2, 
      [3, null]
    ]
  ];
  
  // Binary Tree
  const nabtree01 =
  [
    [1, 2],
    [3, null]
  ];
  
  // a Perfect Binary Tree
  const nabtree02 =
  [
    [1, 2],
    [3, 4]
  ];
  
  // a Perfect Binary Tree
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
  
  console.log(alist);
  console.log(nabtree03);
  console.log(pair("Hello", "World"));
  console.log(JSON.stringify(list(1,2)));
  console.log(JSON.stringify(list(1,2,3)));
  console.log(JSON.stringify(list(1,2,3,4)));
  console.log(JSON.stringify(list(1,2,3,4,5)));
  console.log(JSON.stringify(list(1,2,3,4,5,6,7,8,9,10)));
  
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

