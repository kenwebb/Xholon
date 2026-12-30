/*
  regmachine01.js
  Ken Webb, 14 Feb 2021
  Register Machine, Unlimited Register Machine (URM), 
  
  N. J. Cutland. Computability, An introduction to recursive function theory.
  - ~/Downloads/Book_Math__Cutland_Computability.pdf  HP ZBook
  https://en.wikipedia.org/wiki/Register_machine
  https://en.wikipedia.org/wiki/Counter_machine
  https://en.wikipedia.org/wiki/Counter-machine_model
  https://sites.oxy.edu/rnaimi/home/URMsim.htm
  
  TODO Xholon Register Machines
  - where an Avatar-like node is the IP
  - it executes a RM program by moving through a sequence/array of nodes/instructions
*/

((title) => {
  console.log(title)
  
  // registers
  // register indexes
  const R1 = 0, R2 = 1, R3 = 2, R4 = 3 // etc
  // register initial values
  const r1 = 9
  const r2 = 6
  const r3 = 5
  const r4 = 23
  const r5 = 7
  const REGISTERS = [0].concat([r1, r2, r3, r4, r5]).concat(new Array(20).fill(0))
  
  // instruction pointer
  let ip = 1
  
  // instructions: Z S T J
  const Z = "Z" // Zero
  const S = "S" // Successor
  const T = "T" // Transfer
  const J = "J" // Jump
  const zero = n => REGISTERS[n] = 0
  const succ = n => REGISTERS[n] = REGISTERS[n] + 1
  const tran = (m, n) => {console.log(m, n); REGISTERS[n] = REGISTERS[m]}
  const jump = (m, n, q) => REGISTERS[m] === REGISTERS[n] ? ip = q : ip++;
  
  // parse one instruction  ex: T(5,1)
  // NOTE: because ")" is the last character in the string, .split() creates an extra final "" item in the resulting array, which we remove using .filter()
  const parse1 = inst => inst.split(/[,\(\)]/g).filter(item => item.length > 0)
  
  // run one instruction
  const run1 = (inst, args) => inst === Z ? zero(...args) : inst === S ? succ(...args) : inst === T ? tran(...args) : jump(...args)
  
  const PROGRAM1 = `
  Z(3)
  S(5)
  T(5,1)
  J(2,6,10)
  `.trim().split("\n").map(item => item.trim())
  
  const PROGRAM2 = `
  J(1,2,6)
  S(2)
  S(3)
  J(1,2,6)
  J(1,1,2)
  T(3,1)
  `.trim().split("\n").map(item => item.trim())
  
  /*console.log(REGISTERS)
  console.log(PROGRAM1)
  console.log(PROGRAM2)*/
  
  /*console.log(parse1(PROGRAM1[0]))
  console.log(parse1(PROGRAM1[1]))
  console.log(parse1(PROGRAM1[2]))
  console.log(parse1(PROGRAM1[3]))*/
  
  // testing
  /*const one = parse1(PROGRAM1[2])
  console.log(one)
  const head = one[0]
  const tail = one.slice(1).map(item => Number(item))
  console.log(head, tail, ...tail)
  console.log(REGISTERS)
  const two = run1(head, tail)
  console.log(REGISTERS)*/
  
  // run PROGRAM1 - simplistic implementation
  const PARSED1 = PROGRAM1.map(item => parse1(item))
  console.log(PARSED1)
  console.log(REGISTERS)
  PARSED1.map(prsd => {
    const head = prsd[0]
    const tail = prsd.slice(1).map(item => Number(item))
    run1(head, tail)
    console.log(REGISTERS)
  })
  
})("Unlimited Register Machine (URM)")

// Array  head, tail
(() => {
  // step 1: create an array with some values
  const z = one => Array.from({length: 11}, (v, i) => i + one)
  const ONE = 1
  const Z = z(ONE)
  console.log(Z)
  
  // step 2: navigate the array, one item at a time
  console.log(Z[0], Z.slice(1))
  const nav = arr => arr.length === 0 ? 0 : arr[0] + nav(arr.slice(1))
  console.log(nav(Z)) // 66
  
  // another approach
  const head = arr => arr[0]
  const tail = arr => arr.slice(1)
  const isEmpty = arr => arr.length === 0
  const plus = (x, y) => x + y
  const mult = (x, y) => x * y
  const nav2 = arr => isEmpty(arr) ? 0 : plus(head(arr), nav2(tail(arr)))
  console.log(nav2(Z)) // 66
})()

// 2.1 Example (p 12) with program and initial configuration
// I am trying again; I did not do this program efore, but I can reuse some of my previous functions, etc.
// 14 Aug 2023
// this works !

((title, config) => {
  console.log(title)
  
  // the program
  const program = `
  J(1,2,6)
  S(2)
  S(3)
  J(1,2,6)
  J(1,1,2)
  T(3,1)
  `.trim().split("\n").map(item => item.trim())
  
  // the initial configuration; program assumes the array is 1-based but in JS arrays are 0-based
  //const initConfig = [0,9,7,0,0,0]
  //let config = initConfig
  
  // the computation by the URM
  // instruction pointer
  let ip = 1
  
  // instructions: Z S T J
  const Z = "Z" // Zero
  const S = "S" // Successor
  const T = "T" // Transfer
  const J = "J" // Jump
  const zero = n => config[n] = 0
  const succ = n => config[n] = config[n] + 1
  const tran = (m, n) => config[n] = config[m]
  const jump = (m, n, q) => config[m] === config[n] ? ip = q : ip++;
  
  // parse one instruction  ex: T(5,1)
  // NOTE: because ")" is the last character in the string, .split() creates an extra final "" item in the resulting array, which we remove using .filter()
  const parse1 = inst => inst.split(/[,\(\)]/g).filter(item => item.length > 0)
  
  // run one instruction
  const run1 = (inst, args) => inst === Z ? zero(...args) : inst === S ? succ(...args) : inst === T ? tran(...args) : jump(...args)
  
  const showConfig = () => console.log(JSON.stringify(config.slice(1)))
  
  // run program - simplistic implementation
  const parsed = program.map(item => parse1(item))
  console.log(JSON.stringify(parsed))
  showConfig()
  parsed.map(prsd => {
    const head = prsd[0]
    const tail = prsd.slice(1).map(item => Number(item))
    run1(head, tail)
    showConfig()
  })
  
})(
"URM 2.1 Example (p 12)",
[0,9,7,0,0,0]
//[0,8,4,2,0,0,0]
)
/* result
URM 2.1 Example (p 12)
[["J","1","2","6"],["S","2"],["S","3"],["J","1","2","6"],["J","1","1","2"],["T","3","1"]]
[9,7,0,0,0]
[9,7,0,0,0]
[9,8,0,0,0]
[9,8,1,0,0]
[9,8,1,0,0]
[9,8,1,0,0]
[1,8,1,0,0]

[8,4,2,0,0,0]
[8,4,2,0,0,0]
[8,5,2,0,0,0]
[8,5,3,0,0,0]
[8,5,3,0,0,0]
[8,5,3,0,0,0]
[3,5,3,0,0,0]
*/

/**
3.2 Example (p 1) with program and configuration
14 Aug 2023
TODO does not work yet
 - currently, J(0,0,0) is the last instruction that's run
 - I need to let the loop run until J(2,1,4) does it's thing
TODO DONE all arrays should be 0-based rather than 1-based
 */
// see regmachine01.js

