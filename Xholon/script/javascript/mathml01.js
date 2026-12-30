/*
mathml01.js
Ken Webb, 13 Mar 2021

Below are two roughly-equivalent processes/structures, each generating the result 154.1 .
An interesting question: How are these two similar and different?
Note that the first version is backed by a bunch of Java classes that are part of Xholon.
Both versions use nested structures.

// 1. Xholon MathML version
http://127.0.0.1:8080/war/Xholon.html?app=MathmlTest1&gui=clsc
https://www.primordion.com/Xholon/gwt/Xholon.html?app=MathmlTest1&gui=clsc
<math>
  <apply>
    <plus></plus>
    <cn type="real">5.1</cn>
    <cn type="real">2</cn>
    <cn type="real">3</cn>
    <apply>
      <times></times>
      <cn type="real">8</cn>
      <cn type="real">9</cn>
      <apply>
        <abs></abs>
        <cn type="real">-2</cn>
      </apply>
    </apply>
  </apply>
</math>
ANSWER: 154.1
*/

// 2. JavaScript version
(() => {
  // simple functions (lambdas)
  const plus = (a, b) => a + b
  const times = (a, b) => a * b
  const abs = a => a < 0 ? -a : a
  
  // testing the above simple functions
  console.log(plus(2,3))
  console.log(times(2,3))
  console.log(abs(13), abs(-14))
  
  // implementing the MathML structure using JavaScript arrays and reduce()
  const result = [5.1, 2, 3, [8, 9, abs(-2)].reduce(times)].reduce(plus)
  console.log(result) // 154.1
})()

// 3. JavaScript version
(() => {
  const answer = (5.1 + 2 + 3 + (8 * 9 * Math.abs(-2)))
  console.log(answer) // 154.1
})()

