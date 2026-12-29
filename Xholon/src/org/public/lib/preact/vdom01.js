// https://preactjs.com/tutorial/01-vdom

// A Virtual DOM is a simple description of a tree structure using objects:

let vdom = {
  type: 'p',         // a <p> element
  props: {
    class: 'big',    // with class="big"
    children: [
      'Hello World!' // and the text "Hello World!"
    ]
  }
};

/*
Libraries like Preact provide a way to construct these descriptions,
which can then be compared against the browser's DOM tree.
As each part of the tree is compared, and
the browser's DOM tree is updated to match the structure described by the Virtual DOM tree.

This is a useful tool, because it lets us compose user interfaces declaratively rather than imperatively.
Instead of describing how to update the DOM in response to things like keyboard or mouse input,
we only need to describe what the DOM should look like after that input is received.
It means we can repeatedly give Preact descriptions of tree structures, and
it will update the browser's DOM tree to match each new description – regardless of its current structure.

In this chapter, we'll learn how to create Virtual DOM trees, and
how to tell Preact to update the DOM to match those trees.
*/

console.log(vdom);

/*
To run in a terminal window:
cd ~/gwtspace/Xholon/Xholon/src/org/public/lib/preact
node vdom01.js

result:
{ type: 'p', props: { class: 'big', children: [ 'Hello World!' ] } }
*/
