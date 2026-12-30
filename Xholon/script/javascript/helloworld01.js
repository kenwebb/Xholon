/*
  helloworld01.js
  Ken Webb, 6 February 2021
  build a Xholon-like implementation of Hello World using one-liners
  
  cd ~/gwtspace/Xholon/Xholon/script/javascript
  grep -R --include='*.js' -i 'hello' *
    basics01.js  this is the only .js file that actually implements anything
*/

// v1 - this works
((xhclabels, cshsize) => {
  const makenode = id => ({id: id, xhc: null, left: null, right: null})
  const XHC = xhclabels.split(",")
  const CSH = Array.from({length: cshsize}, (v, i) => makenode(i))
  console.log(XHC, CSH)
})("HelloWorld,Hello,World", 3)

// v2 - this works
((xhclabels, cshsize) => {
  const makenode = id => ({id: id, xhc: null, left: null, right: null})
  const makecsh = cshsize => Array.from({length: cshsize}, (v, i) => makenode(i))
  const XHC = xhclabels.split(",")
  const CSH = makecsh(cshsize)
  console.log(XHC, CSH)
})("HelloWorld,Hello,World", 3)

// v3 - this works
((xhcnames, cshsize) => {
  const makenode = id => ({id: id, left: null, right: null, parent: null})
  const makenodexhc = (id, name) => Object.assign(makenode(id), {name: name})
  const makenodecsh = (id, role) => Object.assign(makenode(id), {role: role})
  
  const makexhc = names => names.map((name, index) => makenodexhc(index, name))
  const makecsh = cshsize => Array.from({length: cshsize}, (v, i) => makenodecsh(i, null))
  
  const XHC_NAMES = xhcnames.split(",")
  const XHC = makexhc(XHC_NAMES)
  const CSH = makecsh(cshsize)
  console.log(XHC_NAMES, XHC, CSH)
})("HelloWorld,Hello,World", 3)

// v4 - this works
((xhcnames, cshsize, csh2xhc_mapping, parent_mapping) => {
  const makenode = id => ({id: id, left: null, right: null, parent: null})
  const makenodexhc = (id, name) => Object.assign(makenode(id), {name: name})
  const makenodecsh = (id, xhc, role) => Object.assign(makenode(id), {xhc: xhc, role: role})
  
  const makexhc = names => names.map((name, index) => makenodexhc(index, name))
  const makecsh = (cshsize, xhc, xhcmapping, parentmapping) => Array.from({length: cshsize}, (v, i) => makenodecsh(i, xhc[xhcmapping[i]], null))
  
  const getcshnodenames = csh => csh.map((node) => `${node.xhc.name}_${node.id}`)
  
  const XHC_NAMES = xhcnames.split(",")
  const XHC = makexhc(XHC_NAMES)
  const CSH = makecsh(cshsize, XHC, csh2xhc_mapping, parent_mapping)
  
  console.log(XHC_NAMES, XHC, CSH)
  console.log(getcshnodenames(CSH)) // [ "HelloWorld_0", "Hello_1", "World_2" ]
})("HelloWorld,Hello,Universe,World", 3, [0,1,3], [-1,0,0])

// v5 - 
// TODO do parent mapping by setting values for left right parent based on parent_mapping array
//  - binary-tree-parent OR Xholon/XML-parent?
// TODO specify act() and other functions as needed
((xhcnames, cshsize, csh2xhc_mapping, parent_mapping) => {
  const makenode = id => ({id: id, left: null, right: null, parent: null})
  const makenodexhc = (id, name) => Object.assign(makenode(id), {name: name})
  const makenodecsh = (id, xhc, role) => Object.assign(makenode(id), {xhc: xhc, role: role})
  
  const makexhc = names => names.map((name, index) => makenodexhc(index, name))
  const makecsh = (cshsize, xhc, xhcmapping, parentmapping) => Array.from({length: cshsize}, (v, i) => makenodecsh(i, xhc[xhcmapping[i]], null))
  
  const getcshnodenames = csh => csh.map((node) => `${node.xhc.name}_${node.id}`)
  
  // to be called from makecsh() or makenodecsh()
  const treeifynode = (node, pnode) => {
    node.parent = pnode // ???
  }
  
  const XHC_NAMES = xhcnames.split(",")
  const XHC = makexhc(XHC_NAMES)
  const CSH = makecsh(cshsize, XHC, csh2xhc_mapping, parent_mapping)
  
  // behaviors
  const act = node => console.log(node.name)
  //XHC[1].act = act
  //XHC[3].act = act
  const first = node => node.left
  const next = node => node.right
  const last = node => node && node.right ? last(node.right) : node
  
  console.log(XHC_NAMES, XHC, CSH)
  console.log(getcshnodenames(CSH)) // [ "HelloWorld_0", "Hello_1", "World_2" ]
  //console.log(XHC[1].act(XHC[1]))
  //console.log(XHC[3].act(XHC[3]))
  act(XHC[1])
  act(XHC[3])
})("HelloWorld,Hello,Universe,World", 3, [0,1,3], [-1,0,0])

// linked list
(() => {
  const four = {val: 13, next: null}
  const three = {val: 14, next: four}
  const two = {val: 15, next: three}
  const one = {val: 16, next: two}
  console.log(one)
  
  const last = node => node && node.next ? last(node.next) : node
  console.log(last(one))
  console.log(last(two))
  console.log(last(three))
  console.log(last(four))
  console.log(last(null))
})()

// linked list 2
(() => {
  const LIST1 = {val: 16, next: {val: 15, next: {val: 14, next: {val: 13, next: null}}}}
  console.log(LIST1)
  
  const first = list => list
  const last = node => node && node.next ? last(node.next) : node
  console.log(first(LIST1))
  console.log(last(LIST1))
  console.log(last(LIST1.next))
  console.log(last(LIST1.next.next))
  console.log(last(LIST1.next.next.next))
  console.log(last(null))
  
  const append = (list, newnode) => list ? Object.assign(last(list), {next: newnode}) : newnode
  const prepend = (list, newnode) => list ? Object.assign(newnode, {next: list}) : newnode
  const before = (node, newnode) => null
  const after = (node, newnode) => null
  
  const length = list => list === null ? 0 : length(list.next) + 1
  console.log(length(LIST1))
  
  append(LIST1, {val: 21, next: null})
  console.log(LIST1)
  
  const LIST2 = prepend(LIST1, {val: 22, next: null})
  console.log(LIST2)
  console.log(length(LIST2))
  
  const arr2llist = arr => arr.reduceRight((acc, curr) => append({val: curr, next: null}, acc), null)
  const LIST3 = arr2llist([1,2,3,4,5])
  console.log(LIST3)
  console.log(length(LIST3))
  
  // https://stackoverflow.com/questions/50304970/convert-nested-object-linked-list-into-array-node-js
  const llist2arr = llist => (({val, next}) => [ val, ...((next !== null) ? llist2arr(next): []) ])(llist)
  console.log(llist2arr(LIST3))
})()
// contents of LIST2
/*
{
  "val": 22,
  "next": {
    "val": 16,
    "next": {
      "val": 15,
      "next": {
        "val": 14,
        "next": {
          "val": 13,
          "next": {
            "val": 21,
            "next": null
          }
        }
      }
    }
  }
}
*/

// doubly-linked list
// convert a singly-linked list into a doubly-linked list, by adding a prev property to each node
// in Dev Tools, if I try to copy the final structure (as JSON), the resulting text is: /* TypeError: cyclic object value */
//  - but the JSO itself is OK
(() => {
  const LIST1 = {val: 22, next: {val: 16, next: {val: 15, next: {val: 14, next: {val: 13, next: {val: 21, next: null}}}}}}
  
  const root = node => node && !node.prev ? node : root(node.prev)
  const makeprev = node => node && node.next ? makeprev(Object.assign(node.next, {prev: node})) : node === null ? null : Object.assign(root(node), {prev: null})
  const unmakeprev = node => node && node.next ? unmakeprev(Object.assign(node.next, {prev: null})) : node === null ? null : root(node)
  
  // testing
  console.log(LIST1) // { val: 22, next: {…} }
  const LIST2 = makeprev(LIST1)
  console.log(LIST2)
  console.log(root(LIST2))
  console.log(root(LIST2.next))
})()

// Feb 27 - based on gla01.js
((title) => {
  console.log(title)
  
  const HELLO = Symbol()
  const WORLD = Symbol()
  const HELLO_WORLD = {
    HELLO: {str: "Hello "},
    WORLD: {str: "World!"}
  }
  
  const show = obj => console.log(`${obj.HELLO.str} ${obj.WORLD.str}`)
  const identity = obj => obj
  
  const ACTIONS = [
    [show],
    [show],
    [show],
    [show],
    [show]
  ]
  let timestep = 0
  
  const update = (state) => {
    const ACTIONS_NOW = ACTIONS[timestep]
    console.log(timestep, ACTIONS_NOW)
    ACTIONS_NOW.forEach(action => action(state))
  }
  
  const mainLoop = () => {
    update(HELLO_WORLD)
    ++timestep < ACTIONS.length ? requestAnimationFrame(mainLoop) : console.log("DONE")
  }
  
  requestAnimationFrame(mainLoop)
})("Hello World - from gla01.js")

/* RESULTS
Hello World - from gla01.js
0 [ƒ]
Hello  World!
1 [ƒ]
Hello  World!
2 [ƒ]
Hello  World!
3 [ƒ]
Hello  World!
4 [ƒ]
Hello  World!
DONE
*/

// March 1
(() => {
  const HELLO = Symbol()
  const WORLD = Symbol()
  const HELLO_WORLD = {
    HELLO: {str: "Hello "},
    WORLD: {str: "World!"}
  }
  
  const show = node => console.log(`${node.HELLO.str} ${node.WORLD.str}`)
  
  const ACTIONS = Array.from({length: 5}, () => [show])
  
  const _index = (ix = -1) => () => ++ix
  const index = _index()
  
  const act = (root, actions) => actions.forEach(action => action(root))
  
  const mainLoop = () => {
    let ix = index()
    act(HELLO_WORLD, ACTIONS[ix])
    ++ix < ACTIONS.length ? requestAnimationFrame(mainLoop) : console.log("DONE")
  }
  
  requestAnimationFrame(mainLoop)
})()


