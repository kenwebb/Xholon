/**
  https://human.libretexts.org  12.2 Representing Turing Machines
  Ken Webb
  3 Sept 2023
  tmachine01.js
  
  https://en.wikipedia.org/wiki/Turing_machine
 */
(() => {
 
/** initex
  initial example machine
  "A Turing Machine has a read/write head and a tape with the input written on it."
  A state machine with state cells and arrows.
  two internal states: q0 and q1
  one instruction: 0, 1, R
  "The instruction can be read as: 'if reading a 0 in state Q0, write a 1, move right, and move to state Q1'"
 */
const initex = () => {
  console.log("initial example machine:");
  const tape = "00000".split("");
  let rwhead = 0; // index into the tape
  const Q0 = Symbol("q0"); //"q0";
  const Q1 = Symbol("q1"); //"q1";
  let state = Q0;
  console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
  
  const stateQ0 = (event) => {
  switch (event) {
  case "0": // reading a 0 in state Q0
    tape[rwhead] = 1; // write a 1
    rwhead++; // move right
    state = Q1; // move to state Q1
    console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
    break;
  case "1":
  default:
    break;
  }
  }
  
  switch (state) {
  case Q0:
    stateQ0(tape[rwhead]);
    break;
  case Q1:
  default:
    break;
  }
} // end initex

/** evenm
  Even Machine
  ex: 12.2.1, 12.2.2, 12.2.3
 */
const evenm = (tapestr) => {
  console.log("Even Machine:");
  const tape = tapestr.split("");
  let rwhead = 0; // index into the tape
  const Q0 = Symbol("q0");
  const Q1 = Symbol("q1");
  const Q2 = Symbol("q2");
  const Q3 = Symbol("q3");
  const Qexit = Symbol("Qexit");
  let state = Q0;
  console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
  
  const stateQ0 = (event) => {
    switch (event) {
      case "1": // reading a 0 in state Q0
        tape[rwhead] = 1; // write a 1
        rwhead++; // move right
        state = Q1; // move to state Q1
        console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
        break;
      case "0":
        state = Q2;
        break;
      default:
        break;
    }
  }
  
  const stateQ1 = (event) => {
  switch (event) {
  case "0": // reading a 0 in state Q0
    tape[rwhead] = 0; // write a 0
    rwhead++; // move right
    state = Q3; // move to state Q1 or Q2 ?
    console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
    break;
  case "1":
    tape[rwhead] = 1; // write a 0
    rwhead++; // move right
    state = Q0; // move to state Q1
    console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
  default:
    break;
  }
  }
  
  while (state !== Qexit) {
    switch (state) {
      case Q0:
        stateQ0(tape[rwhead]);
        break;
      case Q1:
        stateQ1(tape[rwhead]);
        break;
      case Q2:
        console.log("halting");
        state = Qexit;
        break;
      default:
        console.log("running forever");
        state = Qexit;
        break;
    }
  }
} // end evenm

/** aturing01
  ON COMPUTABLE NUMBERS, WITH AN APPLICATION TO THE ENTSCHEIDUNGSPROBLEM
  By A. M. TURING.
  [Received 28 May, 1936.—Read 12 November, 1936.]
  https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf
  
We may compare a man in the process of computing a real number to a
machine which is only capable of a finite number of conditions q1 q2 ... qI
which will be called "m-configurations". The machine is supplied with a
"tape" (the analogue of paper) running through it, and divided into
sections (called "squares") each capable of bearing a "symbol". At
any moment there is just one square, say the r-th, bearing the symbol S(r)
which is "in the machine". We may call this square the "scanned
square". The symbol on the scanned square may be called the "scanned
symbol". The "scanned symbol" is the only one of which the machine
is, so to speak, "directly aware". However, by altering its m-configu-
ration the machine can effectively remember some of the symbols which
it has "seen" (scanned) previously. The possible behaviour of the
machine at any moment is determined by the m-configuration qn and the
scanned symbol S(r). This pair qn, S(r) will be called the "configuration":
thus the configuration determines the possible behaviour of the machine.
In some of the configurations in which the scanned square is blank (i.e.
bears no symbol) the machine writes down a new symbol on the scanned
square: in other configurations it erases the scanned symbol. The
machine may also change the square which is being scanned, but only by
shifting it one place to right or left. In addition to any of these operations
the m-configuration may be changed.

Computing machines.
0 and 1
At any stage of the motion of the machine, the number of the scanned
square, the complete sequence of all symbols on the tape, and the
m-configuration will be said to describe the complete configuration at that
stage. The changes of the machine and tape between successive complete
configurations will be called the moves of the machine.

3. Examples of computing machines.
I. A machine can be constructed to compute the sequence 010101....
The machine is to have the four m-configurations "b", "c", "e", "f",
and is capable of printing "0" and "1". The behaviour of the machine is
described in the following table in which "R" means "the machine moves
so that it scans the square immediately on the right of the one it was
scanning previously". Similarly for "L". "E" means "the scanned
symbol is erased" and "P" stands for "prints". This table (and all
succeeding tables of the same kind) is to be understood to mean that for
a configuration described in the first two columns the operations in the
third column are carried out successively, and the machine then goes over
into the m-configuration described in the last column. When the second
column is left blank, it is understood that the behaviour of the third and
fourth columns applies for any symbol and for no symbol. The machine
starts in the m-configuration b with a blank tape.

 Configuration          Behaviour

m-config  symbol  operations  final m-config
--------  ------  ----------  --------------
b         None    PO, R       c
c         None    R           e
e         None    P1, R       f
f         None    R           b


 */
const aturing01 = () => {
  console.log("A Turing 1936:");
  const tape = "                    ".split("");
  let rwhead = 0; // index into the tape
  const b = Symbol("b");
  const c = Symbol("c");
  const e = Symbol("e");
  const f = Symbol("f");
  let state = b;
  console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
  
  const stateb = (event) => {
    switch (event) {
      case " ": // reading a blank in state b
        tape[rwhead] = 0; // write a 0
        rwhead++; // move right
        state = c; // move to state c
        console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
        break;
      default:
        break;
    }
  }
  
  const statec = (event) => {
    switch (event) {
      case " ": // reading a blank in state c
        //tape[rwhead] = 0; // write a 0
        rwhead++; // move right
        state = e; // move to state e
        console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
        break;
      default:
        break;
    }
  }

  const statee = (event) => {
    switch (event) {
      case " ": // reading a blank in state e
        tape[rwhead] = 1; // write a 1
        rwhead++; // move right
        state = f; // move to state f
        console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
        break;
      default:
        break;
    }
  }

  const statef = (event) => {
    switch (event) {
      case " ": // reading a blank in state f
        //tape[rwhead] = 0; // write a 0
        rwhead++; // move right
        state = b; // move to state b
        console.log(`state: ${state.toString()} tape: ${tape} rwhead: ${rwhead}`);
        break;
      default:
        break;
    }
  }

  var count = 0;
  while (count < 19) {
    switch (state) {
      case b:
        stateb(tape[rwhead]);
        break;
      case c:
        statec(tape[rwhead]);
        break;
      case e:
        statee(tape[rwhead]);
        break;
      case f:
        statef(tape[rwhead]);
        break;
      default:
        break;
    }
    count++;
  }

} // end aturing01


// main
const args = process.argv;
console.log(args);
const ix = Number(args[2]);
console.log(ix);
ix === 0 ? initex()
  : ix === 1 ? evenm("1110000000")
  : aturing01()

})()

