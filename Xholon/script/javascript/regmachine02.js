/**
  regmachine02.js  based on regmachine01.js
  Ken Webb, 14 Feb 2021
  Register Machine, Unlimited Register Machine (URM)
  
  N. J. Cutland. Computability, An introduction to recursive function theory.
  - ~/Downloads/Book_Math__Cutland_Computability.pdf  HP ZBook
  
  p. 17, 3.2 Examples, (a) x + y
  "We obtain x + y by adding 1 to x (using the successor instruction) y times.
  A program to compute x + y must begin with on initial configuration x,y,0,0,0,...;
  our program will keep adding 1 to r1, using R3 as a counter to keep a record of
  how many times r1 is thus increased. ..."
  
  (base) ken@ken-HP-ZBook-15-G2:~/gwtspace/Xholon/Xholon/script/javascript$ node regmachine02.js
  
  TODO also pass in the program, for example: "J(2,1,4)\nS(0)\nS(2)\nJ(0,0,0)"
   - this way I can have a true general-purpose machine
  TODO return results, partly so I don't need to have app-specific variable such as x and y
 */

((title, config, programstr) => {
  console.log(title)
  // save the original values of x and y for later when I print out the results
  const x = config[0]
  const y = config[1]
  
  /*const program = `
  J(2,1,4)
  S(0)
  S(2)
  J(0,0,0)
  `.trim().split("\n").map(item => item.trim())*/
  const program = programstr.trim().split("\n").map(item => item.trim())
  
  // instruction pointer
  let ip = 0
  
  // instructions: Z S T J
  const Z = "Z" // Zero
  const S = "S" // Successor
  const T = "T" // Transfer
  const J = "J" // Jump
  
  const zero = n         => {config[n] = 0;             ip++}
  const succ = n         => {config[n] = config[n] + 1; ip++}
  const tran = (m, n)    => {config[n] = config[m];     ip++}
  const jump = (m, n, q) => config[m] === config[n] ?   ip = q : ip++;
  
  // parse one instruction  ex: T(5,1)
  // NOTE: because ")" is the last character in the string, .split() creates an extra final "" item in the resulting array, which we remove using .filter()
  const parse1 = inst => inst.split(/[,\(\)]/g).filter(item => item.length > 0)
  
  // run one instruction
  const run1 = (inst, args) =>
      inst === Z ? zero(...args)
    : inst === S ? succ(...args)
    : inst === T ? tran(...args)
    :              jump(...args)
  
  const showConfig = () => console.log(ip, JSON.stringify(config))
  
  // run program - simplistic implementation
  const parsed = program.map(item => parse1(item))
  console.log(JSON.stringify(parsed))
  
  let counter = 100; // prevent infinite loops
  
  while ((counter-- > 0) && (ip < 4)) {
    const prsd = parsed[ip]
    showConfig()
    console.log(JSON.stringify(prsd))
    const inst = prsd[0]
    const args = prsd.slice(1).map(item => Number(item))
    run1(inst, args)
  }
  
  const result = `Thus, ${x} + ${y} = ${config[0]}.`
  console.log(result)
  return result
})(
"URM 3.2.a Example (p 17) OK",
[3,2,0,0,0] ,// this results in [5,2,2,0,0], thus computing  3 + 2 = 5
"J(2,1,4)\nS(0)\nS(2)\nJ(0,0,0)"
//[5,6,0,0,0]
)
