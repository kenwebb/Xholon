/**
Ken Webb
8 Jun 2023

session with ChatGPT Set S with Total Order

I have a Set S equipped with a total order and a function called next.
ChatGPT

Sure, I can help you with that. Please provide more information about the set S, its total order, and the function "next."

User
S consists of 10 elements, each of which is a Javascript object.
ChatGPT

Great! So, you have a set S consisting of 10 elements, and each element is a JavaScript object. Could you provide more details about the total order you mentioned? How are the elements of the set ordered?

User
The elements in S are labelled from A to J, and are ordered alphabetically.
ChatGPT

Understood! So, the elements in set S are labeled from A to J, and they are ordered alphabetically. Now, you mentioned a function called "next." Could you please explain what the function does?

User
Given an element x, the function returns the next element in the ordering. For example, given A it returns B. Given J, which is the final element, it returns NULL.

...
*/

// a Set containing the values
const valueSet = new Set(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']);

const S = new Set();

// ???
const LinkedList = S.next();

// NO
const makeNode = value => {value: value, next: null}
const S = new Set()
new Set(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']).forEach(S.add(makeNode))
console.log(S)


// OK
(() => {
  // OK
  const makeNode = value => ({val: value, next: null})
  //console.log(makeNode("Aaa"))

  // OK
  //const test = new Set()
  //test.add(makeNode("Bbb"))
  //console.log(test)

  // OK
  const arr1 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].map(item => makeNode(item));
  console.log(arr1);
  
  const arrlen = arr1.length;
  console.log(arrlen);
  
  /*
  const arr2 = arr1.map((item, index, arr) => {
    //console.log(item, index, arr.length);
    const obj = makeNode(item.val);
    //obj.next = (index < arr.length) ? arr[index+1] : null
    console.log(obj, index, arr.length);
    return obj;
  })
  console.log(arr2);
  */
  for (var ix = 0; ix < arrlen; ix++) {
    arr1[ix].next = arr1[ix+1];
  }

  //const S = new Set(arr2);
  //console.log(S);
  
  var node = arr1[0];
  while (node) {
    console.log(node);
    const source = node.val;
    const target = node.next ? node.next.val : null;
    console.log(source + " ---> " + target);
    node = node.next;
  }
})()


// ???
(() => {
  const makeNode = value => ({val: value, next: null})

  const arr1 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].reverse().map(item => makeNode(item));
  console.log(arr1);
  
  const arrlen = arr1.length;
  console.log(arrlen);
  
  const arr2 = arr1.map((item, index, arr) => {
    //console.log(item, index, arr.length);
    const obj = makeNode(item.val);
    obj.next = (index < arr.length) ? arr[index+1] : null
    console.log(obj, index, arr.length);
    return obj;
  })
  console.log(arr2);

})()


/*
chatGPT

Write a javascript program that converts an array of node objects into a linked list of node objects.
ChatGPT

Certainly! Here's a JavaScript program that converts an array of node objects into a linked list of node objects:
*/
(() => {
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

function arrayToLinkedList(nodes) {
  if (nodes.length === 0) {
    return null;
  }

  const head = new Node(nodes[0]);
  let currentNode = head;

  for (let i = 1; i < nodes.length; i++) {
    const newNode = new Node(nodes[i]);
    currentNode.next = newNode;
    currentNode = newNode;
  }

  return head;
}

// Example usage:
const nodeArray = [1, 2, 3, 4, 5];
const linkedList = arrayToLinkedList(nodeArray);

// Printing the linked list
let currentNode = linkedList;
while (currentNode) {
  console.log(currentNode, currentNode.value);
  currentNode = currentNode.next;
}
})()

/*
In this program, the Node class represents a node in the linked list, with a value property and a next reference to the next node.

The arrayToLinkedList function takes an array of node objects as input and returns the head node of the resulting linked list. It iterates over the input array, creating new Node instances for each element and linking them together by assigning the next reference. The first node is assigned as the head, and the last node's next reference is set to null.

In the example usage, we create an array nodeArray representing the node values. Then, we call the arrayToLinkedList function with nodeArray and store the resulting linked list in linkedList. Finally, we iterate over the linked list and print the values to verify the conversion.

You can modify the code to adapt it to your specific node object structure or incorporate additional properties as needed.
*/


// YES
(() => {
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

function arrayToLinkedList(nodes) {
  if (nodes.length === 0) {
    return null;
  }

  const head = new Node(nodes[0]);
  let currentNode = head;

  for (let i = 1; i < nodes.length; i++) {
    const newNode = new Node(nodes[i]);
    currentNode.next = newNode;
    currentNode = newNode;
  }

  return head;
}

// Example usage:
const nodeArray = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const linkedList = arrayToLinkedList(nodeArray);

// Printing the linked list
let currentNode = linkedList;
while (currentNode) {
  //console.log(currentNode, currentNode.value);
  const source = currentNode.value;
  const target = currentNode.next ? currentNode.next.value : null;
  console.log(source + " ---> " + target);
  currentNode = currentNode.next;
}
})()


// my version - functional, no classes
(() => {
  const makeNode = (val, nxt = null) => ({value: val, next: nxt});
  console.log(makeNode("Hello"));
  
  const arrayToLinkedList = nodes => {
    if (nodes.length === 0) {
      return null;
    }

    const head = makeNode(nodes[0]);
    let currentNode = head;

    for (let i = 1; i < nodes.length; i++) {
      const newNode = makeNode(nodes[i]);
      currentNode.next = newNode;
      currentNode = newNode;
    }

    return head;
  }
  
  // Example usage:
  const nodeArray = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const linkedList = arrayToLinkedList(nodeArray);

  // Printing the linked list
  let currentNode = linkedList;
  while (currentNode) {
    //console.log(currentNode, currentNode.value);
    const source = currentNode.value;
    const target = currentNode.next ? currentNode.next.value : null;
    console.log(source + " ---> " + target);
    currentNode = currentNode.next;
  }
})()

/*
digraph LinkedList {
  node [shape=box];
  edge [arrowhead=vee];

  // Define the nodes
  "1" [label="1"];
  "2" [label="2"];
  "3" [label="3"];
  "4" [label="4"];
  "5" [label="5"];

  // Define the edges
  "1" -> "2";
  "2" -> "3";
  "3" -> "4";
  "4" -> "5";
  "5" -> NULL;
}
*/
// webgraphviz.com


/*
I want to turn this linked list into a Category.
ChatGPT

To turn the linked list into a Category, we need to define the necessary components: objects (nodes), morphisms (arrows), and composition.

In a Category, the objects represent the nodes in the linked list, and the morphisms represent the links between nodes. The composition of morphisms corresponds to traversing the linked list.

Here's an implementation of the linked list as a Category in JavaScript:

javascript

class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

class Category {
  constructor(nodes) {
    this.objects = nodes;
    this.identity = this.createIdentityMorphism();
    this.composition = this.createCompositionFunction();
  }

  createIdentityMorphism() {
    return (node) => node;
  }

  createCompositionFunction() {
    return (f, g) => (node) => g(f(node));
  }

  getObject(nodeValue) {
    for (let node of this.objects) {
      if (node.value === nodeValue) {
        return node;
      }
    }
    throw new Error('Object not found in the category.');
  }
}

// Create the linked list
const nodes = [
  new Node('A'),
  new Node('B'),
  new Node('C'),
  new Node('D'),
  new Node('E'),
];

// Initialize the category with the linked list
const linkedListCategory = new Category(nodes);

// Example usage:
const f = linkedListCategory.identity;
const g = linkedListCategory.composition(
  linkedListCategory.getObject('A'),
  linkedListCategory.getObject('C')
);

console.log(f(linkedListCategory.getObject('B'))); // Output: B
console.log(g(linkedListCategory.getObject('B'))); // Output: D

In this implementation, we define a Node class representing a node in the linked list. The Category class represents the Category itself, where the objects property holds the nodes of the linked list.

The createIdentityMorphism method creates the identity morphism for each object in the Category. It returns a function that takes a node and returns the same node.

The createCompositionFunction method creates the composition function for morphisms in the Category. It takes two morphisms (functions) f and g and returns a new function that represents the composition of f and g.

The getObject method retrieves the node object corresponding to a given value.

In the example usage, we demonstrate the use of the Category. We obtain the identity morphism f for the object 'B' and the composition morphism g that goes from object 'A' to object 'C'. We then apply these morphisms to nodes using the f and g functions to traverse the linked list.

You can modify and extend this implementation to include additional Category operations and explore different aspects of Category theory.
*/

(() => {
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

class Category {
  constructor(nodes) {
    this.objects = nodes;
    this.identity = this.createIdentityMorphism();
    this.composition = this.createCompositionFunction();
  }

  createIdentityMorphism() {
    return (node) => node;
  }

  createCompositionFunction() {
    return (f, g) => (node) => g(f(node));
  }

  getObject(nodeValue) {
    for (let node of this.objects) {
      if (node.value === nodeValue) {
        return node;
      }
    }
    throw new Error('Object not found in the category.');
  }
}

// Create the linked list
const nodes = [
  new Node('A'),
  new Node('B'),
  new Node('C'),
  new Node('D'),
  new Node('E'),
];

// Initialize the category with the linked list
const linkedListCategory = new Category(nodes);

// Example usage:
const f = linkedListCategory.identity;
const g = linkedListCategory.composition(
  linkedListCategory.getObject('A'),
  linkedListCategory.getObject('C')
);

console.log(f(linkedListCategory.getObject('B'))); // Output: B
console.log(g(linkedListCategory.getObject('B'))); // Output: D

})()

