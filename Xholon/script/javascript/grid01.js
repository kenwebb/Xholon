/*
  grid01.js
  Ken Webb, 24 March 2021
  
  Build an nD (1D 2D 3D) grid, starting with a single JS Object.
  - use a function that returns a copy/clone of the input
*/

(() => {
  // 0D
  const ZeroD = {}
  
  // 1D
  const _makeid = () => {
    let id = 0
    return () => id++
  }
  const makeid = _makeid()
  
  const OneDa = {id: makeid()}
  const makeNodeOneD = node => ({id: makeid(), prev: node})
  const OneDb = makeNodeOneD(OneDa)
  console.log(OneDb, JSON.stringify(OneDb)) // {"id":1,"prev":{"id":0}}
  
  // 2D
  const TwoD = {}
  
  // 3D
  const ThreeD = {}
  
})()

// reduce that starts with {id: 10}, to make a list of 10 nodes
(() => {

  
})(10)

/* more
 use Array for initial scafolding
 OR use a Tree for initial/base scafolding, as in Xholon
 OR start with Pair as the basic building block, which are then used to build binary trees
  - a Pair is an Object with two properties that optionally point to other Pair objects
 TODO
 - functions: next(node) prev(node)
 - option to pass in names of properties and functions
 - ex: north south east west for 2D
 - return an array or the head node
 - combine equal-length arrays or lists
 - do doubly-linked list
 - smaller composable functions
*/
((amount) => {
  
  const FILL = 0
  const filledArray = (amount, fill) => Array(amount).fill(fill)
  
  const id = node => node.id ?? -Infinity
  const next = node => node.next ?? null
  const prev = node => node.prev ?? null
  
  const north = node => node.north ?? null
  const south = node => node.south ?? null
  const east = node => node.east ?? null
  const west = node => node.west ?? null
  
  // make a singly-linked list
  const makeLList = (amount) => filledArray(amount, FILL)
  .map((item, index) => ({id: index}))
  .map((item, index, arr) => Object.assign(item, {next: arr[index +1] || null}))[0]
  
  // make a singly-linked cycle; last item links back to first item
  const makeCycle = (amount) => filledArray(amount, FILL)
  .map((item, index) => ({id: index}))
  .map((item, index, arr) => Object.assign(item, {next: arr[index +1] || arr[0]}))[0]
  
  const LHEAD = makeLList(amount)
  console.log(LHEAD)
  console.log(id(LHEAD), next(LHEAD), prev(LHEAD))
  
  const CHEAD = makeCycle(amount)
  console.log(CHEAD)
  
  // make an array of singly-linked lists
  const arrofllist = (amountx, amounty) => filledArray(amounty, FILL)
  .map(item => makeLList(amountx))
  console.log(arrofllist(10, 11))
})(10)


/* Pair
const PairNE = (north = null, east = null) => ({
    left,
    right,
    ...

const PairSW = (south = null, west = null) => ({
    left,
    right,
    ...

Object.assign(PairNE, PairSW)
*/


