// Ken Webb
// 2025 Nov 30
// JavaScript Closures
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures

// mozilla example
function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

var add5 = makeAdder(5);
var add10 = makeAdder(10);

console.log(add5(2)); // 7
console.log(add10(2)); // 12

// my Xholon example
var root = xh.root();
console.log(root.name());

function makeNoder(node) {
  return function (fn) {
    return fn === "i" ? node
    : fn === "n" ? node.name()
    : node.id();
  }
}

var noder1 = makeNoder(xh.root());
var noder2 = makeNoder(xh.root().first());

console.log(noder1("i"));
console.log(noder1("n"));
console.log(noder1("_"));

// BETTER
const makeNoder = (node) => (fn) =>
      fn === "i" ? node
    : fn === "n" ? node.name()
    : node.id();

const noder1 = makeNoder(xh.root());
const noder2 = makeNoder(xh.root().first());
const noder3 = noder2().next();

console.log(noder1("i"));
console.log(noder1("n"));
console.log(noder1("_"));

console.log(noder2("i"));
console.log(noder2("n"));
console.log(noder2("_"));

console.log(noder3("name"));

// Dec 2
/**
((root) => {
  const makeNoder = (node) => (fn) =>
      fn === "i" ? node
    : fn === "n" ? node.name()
    : node.id();
  
  const noder1 = makeNoder(root);
  const noder2 = makeNoder(root.first());
  const noder3 = makeNoder(noder2("i").next());
  
  console.log(noder1("i"));
  console.log(noder1("n"));
  console.log(noder1("_"));
  
  console.log(noder2("i"));
  console.log(noder2("n"));
  console.log(noder2("_"));
  
  console.log(noder3("i"));
  console.log(noder3("n"));
  console.log(noder3("_"));
})(xh.root())
*/

((root) => {
  const makeNoder = (node) => (fn) =>
      fn === "i" ? node
    : fn === "n" ? node.name()
    : node.id();
  
  const noder1 = makeNoder(root);
  const noder2 = makeNoder(root.first());
  const noder3 = makeNoder(noder2("i").next());
  
  const test = (noder) => {
    console.log(noder("i"));
    console.log(noder("n"));
    console.log(noder("_"));
  }
  
  test(noder1);
  test(noder2);
  test(noder3);
  
})(xh.root())

// tree walker, an agent
((root) => {
  const walk = (node) => {
    if (node === null) return 0;
    let count = 1;
    let child = node.first();
    while (child) {
      count += walk(child);
      child = child.next();
    }
    return count;
  }
  return walk(root);
})(xh.root())

/*
The Joy of JavaScript book, Luis Atencio, p. 90-91 "Currying and closures"
"Theoretically, FP considers accessing any state surrounding a function to be a side effect; after all, we're reaching outside.
In practice, however, using closures is permissible so long as they are bounded and narrow in scope and, more important,
don't incur any obervable changes beyond the surrounded function."
*/

// special search, a stealth agent because it doesn't change anything in the Xholon model
((root) => {
  const walk = (node) => {
    if (node === null) return 0;
    let count = node.xhc().name() === "BloodPlasma" ? 1 : 0;
    let child = node.first();
    while (child) {
      count += walk(child);
      child = child.next();
    }
    return count;
  }
  return walk(root);
})(xh.root())

// an agent that collects nodes in an array, still just a stealth agent
((root) => {
  const walk = (node) => {
    if (node === null) return [];
    let arr = node.xhc().name() === "BloodPlasma" ? [node] : [];
    let child = node.first();
    while (child) {
      arr.push(...walk(child));
      child = child.next();
    }
    return arr;
  }
  return walk(root);
})(xh.root())

((root) => {
  const walk = (node) => {
    if (node === null) return [];
    let arr = node.xhc().name() === "BloodPlasma" ? [node] : [];
    let child = node.first();
    while (child) {
      arr.push(...walk(child));
      child = child.next();
    }
    return arr;
  }
  let result = walk(root);
  //console.log(result);
  return result;
})(xh.root())

// this works when I put this code in the clipboard and pasteLast to root node!  in Cell model, it found two instances of Glucose
// see also FreeformText2XmlString.js in Xholon lib
//<script>
//((root) => {
  var root = $wnd.xh.root();
  const walk = (node) => {
    if (node === null) return [];
    let arr = node.xhc().name() === "Glucose" ? [node] : [];
    let child = node.first();
    while (child) {
      arr.push(...walk(child));
      child = child.next();
    }
    return arr;
  }
  let result = walk(root);
  console.log(result);
  root.println(result);
  //return result;
//})($wnd.xh.root())
//</script>

// and this also works, when pasted from the clipboard
//<script>
(((root) => {
  var root = $wnd.xh.root();
  const walk = (node) => {
    if (node === null) return [];
    let arr = node.xhc().name() === "Glucose" ? [node] : [];
    let child = node.first();
    while (child) {
      arr.push(...walk(child));
      child = child.next();
    }
    return arr;
  }
  let result = walk(root);
  console.log(result);
  root.println(result);
  //return result;
})($wnd.xh.root()))
//</script>

// be able to pass in the node.xhc().name()
(((root, nodeXhcName) => {
  var root = $wnd.xh.root();
  const walk = (node) => {
    if (node === null) return [];
    let arr = node.xhc().name() === nodeXhcName ? [node] : [];
    let child = node.first();
    while (child) {
      arr.push(...walk(child));
      child = child.next();
    }
    return arr;
  }
  let result = walk(root);
  console.log(result);
  root.println(result);
  //return result;
})($wnd.xh.root(), "Glucose"))  // or "Pyruvate"

// a slightly more intrusive agent; minimally intrusive agent
// it adds an unnecessary attribute to a node, or adds or changes the color
(((root, nodeXhcName, attr, value) => {
  var root = $wnd.xh.root();
  const walk = (node) => {
    if (node === null) return [];
    let arr = node.xhc().name() === nodeXhcName ? [node] : [];
    let child = node.first();
    while (child) {
      arr.push(...walk(child));
      child = child.next();
    }
    return arr;
  }
  let result = walk(root);
  console.log(result);
  root.println(result);
  //return result;
  result.forEach((node) => node.color(value));
})($wnd.xh.root(), "Glucose", "color", "purple"))

// an embedded agent; an agent that is a node in the Xholon tree; it lives in "the world"; a script, avatar, ...
// create an array of all nodes, by walking the tree starting with root
// then, each timestep, move to the next node in the array
// use d3cp view to watch progress through the tree
// change the color of each node visited
(((root, attr, value) => {
  var root = $wnd.xh.root();
  const walk = (node) => {
    if (node === null) return [];
    //let arr = node.xhc().name() === nodeXhcName ? [node] : [node];
    let arr = [node];
    let child = node.first();
    while (child) {
      arr.push(...walk(child));
      child = child.next();
    }
    return arr;
  }
  let result = walk(root);
  $wnd.xh.result = result;
  console.log("result 1", result);
  var scriptstr = `<script><![CDATA[
  var me, result, ix, beh = {
  postConfigure: function() {
    me = this.cnode;
    ix = 0;
  },
  act: function() {
    me.println(me.parent().name());
    ix++;
    result = $wnd.xh.result;
    console.log("result 2", result);
    result[ix].append(me.remove());
  }
  }
  ]]></script>`.trim(); // THIS IS A STRING because it's surrounded by back quotes
  console.log(scriptstr);
  root.append(scriptstr);
}
//# sourceURL=Agent007.js
)($wnd.xh.root(), "color", "purple"))

/*
2025 Dec 4
- maybe all agents live inside some "world"
- an agent is something that knows how to move around in some specified world
 - it understands and abides by the rules of the world
- it may be embedded within several worlds
 - ex: Xholon, Math  it can move within its Xholon tree, and it can do math using the javascript Math library
- lambda, I K S ... , live in a world of strict logic ?
 - identity I is the simplest of these functions
- 
*/

