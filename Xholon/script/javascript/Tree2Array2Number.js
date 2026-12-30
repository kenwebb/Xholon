/**
Ken Webb
5 June 2023

Write a Javascript program that sums the numbers in a tree structure, using a map function.
ChatGPT

To sum the numbers in a tree structure using a map function, you can define a recursive function that traverses the tree and applies the map function to each node. Here's an example JavaScript program that accomplishes this:

// Tree Node constructor
function TreeNode(value, children = []) {
  this.value = value;
  this.children = children;
}

// Recursive function to sum numbers in a tree using map
function sumTreeNumbers(node) {
  const values = [node.value, ...node.children.map(sumTreeNumbers)];
  return values.reduce((acc, curr) => acc + curr, 0);
}

// Example tree
const tree = new TreeNode(10, [
  new TreeNode(5, [
    new TreeNode(2),
    new TreeNode(3)
  ]),
  new TreeNode(8, [
    new TreeNode(4),
    new TreeNode(6)
  ])
]);

// Sum the numbers in the tree
const totalSum = sumTreeNumbers(tree);
console.log("Sum:", totalSum);

In this program, we define a TreeNode constructor that represents a node in the tree structure. Each node has a value property and an array of children nodes.

The sumTreeNumbers function recursively traverses the tree and applies the map function to each node. It first extracts the current node's value and then applies the sumTreeNumbers function to each child node using the map function. The resulting array of values, including the current node's value, is then summed using the reduce function.

In the example, we create a tree structure with numbers and calculate the sum by calling sumTreeNumbers on the root node. The resulting sum is stored in the totalSum variable and printed to the console.

You can run this JavaScript program in a JavaScript runtime environment to see the sum of the numbers in the tree structure using the map function.

KSW - try this program, it looks great
    - it works in dev tools
TODO - use it with Xholon
 - maybe I can use the Xholon functions that get children as an array or csv
 */

// this works  sum: 38  with Dev Tools
(() => {
// Tree Node constructor
function TreeNode(value, children = []) {
  this.value = value;
  this.children = children;
}

// Recursive function to sum numbers in a tree using map
function sumTreeNumbers(node) {
  const values = [node.value, ...node.children.map(sumTreeNumbers)];
  return values.reduce((acc, curr) => acc + curr, 0);
}

// Example tree
const tree = new TreeNode(10, [
  new TreeNode(5, [
    new TreeNode(2),
    new TreeNode(3)
  ]),
  new TreeNode(8, [
    new TreeNode(4),
    new TreeNode(6)
  ])
]);

// Sum the numbers in the tree
const totalSum = sumTreeNumbers(tree);
console.log("Sum:", totalSum);
})()

// Xholon
var node = xh.root();
//undefined
node.childrenAsArray();
/*
Array [ {…}, {…} ]
​
0: Object { dc: {…}, bc: 2, a: 0, … }
​
1: Object { dc: {…}, bc: 3, a: 0, … }
​
length: 2
​
<prototype>: Array []
*/

node.childrenAsArray()[0].id();
//2
node.childrenAsArray()[1].id();
//3

​
// for use with Xholon  with Dev Tools

(() => {
const tree = xh.root();

const sumTreeNumbers = node => {
  const values = [node.id(), ...node.childrenAsArray().map(sumTreeNumbers)];
  return values.reduce((acc, curr) => acc + curr, 0);
}

// Sum the numbers in the tree
const totalSum = sumTreeNumbers(tree);
console.log("Sum:", totalSum);
})()


// or  NO
((tree) => node => [node.id(), ...node.childrenAsArray().map(sumTreeNumbers)].reduce((acc, curr) => acc + curr, 0)})(xh.root())

// or  Sum the numbers in the tree  YES with Dev Tools
((tree) => {
  const sumTreeNumbers = node => [node.id(), ...node.childrenAsArray().map(sumTreeNumbers)].reduce((acc, curr) => acc + curr, 0)
  console.log("Sum:", sumTreeNumbers(tree))
})(xh.root())

// 6 June 2023
// separate user-specified function
((tree) => {
  const funk1 = (acc, curr) => acc + 1 // this does not work ?
  const funk2 = (acc, curr) => acc + curr // this works
  const sumTreeNumbers = node => [node.id(), ...node.childrenAsArray().map(sumTreeNumbers)].reduce((acc, curr) => funk1(acc, curr), 0)
  tree.println("Sum: " + sumTreeNumbers(tree))
  //# sourceURL= Testing01.js  NO
})(xh.root())

// funk1 and funk2 both work
((tree) => {
  const funk1 = node => node.id()
  const funk2 = node => 1
  const sumTreeNumbers = node => [funk2(node), ...node.childrenAsArray().map(sumTreeNumbers)].reduce((acc, curr) => acc + curr, 0)
  tree.println("Sum: " + sumTreeNumbers(tree))
})(xh.root())

// this works
((tree, ix) => {
  const funk = [node => node.id(), node => 1]
  const sumTreeNumbers = node => [funk[ix](node), ...node.childrenAsArray().map(sumTreeNumbers)].reduce((acc, curr) => acc + curr, 0)
  //tree.println("Sum: " + sumTreeNumbers(tree))
  console.log("Sum:", sumTreeNumbers(tree))
})(xh.root(), 0)


// this works
((tree, ix) => {
  const funk = [node => node.id(), node => 1]
  const sumTreeNumbers = node => [funk[ix](node), ...node.childrenAsArray().map(sumTreeNumbers)].reduce((acc, curr) => acc + curr, 0)
  //tree.println("Sum: " + sumTreeNumbers(tree))
  //console.log("Sum:", sumTreeNumbers(tree))
  return `Sum: ${sumTreeNumbers(tree)}`
})(xh.root(), 0)


