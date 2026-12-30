/*
  xhadhoc.js
  Ken Webb, 7 April 2021
  
  Xholon Ad-Hoc nodes
  
*/

((name) => {
  const node = xh.root().append(`<${name}/>`).last()
  console.log(node)
  console.log(node.name()) // dummy_45
  
  const dxhc = node.xhc()
  console.log(dxhc)
  console.log(dxhc.name()) // Dummy
  console.log(dxhc.id()) // 4
  console.log(dxhc.toString()) // <Dummy/>[id:4] [mechanism:{http://www.primordion.com/namespace/Xholon}xh:Dummy] [xholon type:XhtypePureActiveObject] [Java impl:org.primordion.xholon.app.Chameleon.XhChameleon]
  console.log(dxhc.color()) // null
  console.log(dxhc.parent()) // null
  console.log(dxhc.n) // org.primordion.xholon.app.Chameleon.XhChameleon
  console.log(dxhc.p) // Dummy
  
})("Dummy")

// https://www.primordion.com/Xholon/gwt/Xholon.html?app=HelloWorld&gui=clsc
// XholonClass as a node
// everything in Xholon should be just another "physical" thing that any other node can interact with
//  - e.g. Avatar can navigate between IH and CSH nodes
//  - inspired by my observation that everything in Biology is something truly physical
//  - there is no separate abstract/machine-only realm
// in the Island Game, Fish/etc. behaviors should be in fish.xhc() instead of in xh
// in a way, xhc() is just a central place known by all nodes of that type
// everything is EXPLICITLY part of the system, just as in a biological cell
(() => {
  const hello1 = xh.root().first()
  console.log(hello1, hello1.xhc())
  const helloxhc = hello1.xhc()
  console.log(helloxhc.name())
  const hello2 = xh.root().append(`<${helloxhc.name()}/>`).last()
  console.log(hello2, hello2.xhc())
  
  helloxhc.add = (a, b) => a + b
  
  console.log(hello1.xhc().add(3, 4))
  console.log(hello2.xhc().add(5, 6))
})()

(() => {
  var ava = xh.avatar();
  console.log(ava.name());
  var fish = ava.first();
  console.log(fish.name());
  var fishxhc = fish.xhc();
  console.log(fishxhc.toString());
  console.log(fishxhc);
})()

// ih and csh
(() => {
  
  // ih
  const plant = {
    label: "Plant",
    name: (node) => node.role + ":" + node.xhc.label
  }
  
  // csh
  const plants = [
    {xhc: plant, role: "Daisy"},
    {xhc: plant, role: "Rose"}
  ]
  
  console.log(plants[0].xhc.name(plants[0]));
  console.log(plants[1].xhc.name(plants[1]));
  
  const show = (plntz) => plntz.map(item => item.xhc.name(item))
  console.log(show(plants)) // [ "Daisy:Plant", "Rose:Plant" ]
  
})()


// simplest Xholon-like app - 09 April 2021
(() => {
  const BTNode = (first = null, next = null) => ({first: first, next: next})
  const identity = node => node
  const node = BTNode()
  console.log(identity(node))
})()

// the equivalent using the current (GWT) Xholon application
(() => {
  const BTNode = (name = "DefaultName") => xh.root().append(`<${name}/>`).last()
  const identity = node => node
  const node = BTNode("Dummy")
  console.log(identity(node))
})()

// 
((title) => {
  console.log(title)
  const BTNode = (first = null, next = null) => ({first: first, next: next})
  const identity = node => node
  const node = BTNode()
  console.log(node)
  console.log(identity(node))
  console.log(BTNode.toString())
  
  // functions can compose
  console.log(identity(identity(node)))
  // OR
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  console.log(compose(identity, identity, identity)(node))
})("a simplest possible Xholon-like app")

// 
(() => {
  const BTNode = (parent = null, first = null, next = null) => ({parent: parent, first: first, next: next})
  const identity = node => node
  const parent = node => node.parent
  const first = node => node.first
  const next = node => node.next
  const node1 = BTNode()
  const node2 = BTNode()
  node1.first = node2
  node2.parent = node1
  console.log(identity(node1))
})()


