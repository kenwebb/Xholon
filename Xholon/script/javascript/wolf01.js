/**
wolf01.js
Ken, 21 May 2021

https://reference.wolfram.com/language/ref/datastructure/BinaryTree.html

ds = CreateDataStructure["BinaryTree", 1 -> {2 -> {5, Null}, 8}]

hw = CreateDataStructure["BinaryTree", "HelloWorld" -> {"Hello", "World"}]
hw["Visualization"]

hw = CreateDataStructure["BinaryTree", 
  "HelloWorld" -> {"Hello", "World"}]
hw["Visualization"]

*/

// simple test
((root) => {
  console.log(`
hw = CreateDataStructure["BinaryTree",
  "${root.xhc().name()}" -> {${root.first() ? '"' + root.first().name() + '"' : Null}, ${root.first()?.next() ? '"' + root.first().next().name() + '"' : Null}}]
hw["Visualization"]
  `)
})(xh.root())
/* result
hw = CreateDataStructure["BinaryTree",
  "HelloWorldSystem" -> {"hello_2", "world_3"}]
hw["Visualization"]
*/

