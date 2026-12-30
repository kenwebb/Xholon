/**
Ken Webb, 7 April 2023
TinyML, course

https://learning.edx.org/course/course-v1:HarvardX+TinyML2
HarvardX TinyML2 Applications of TinyML

 */
/*
Conversion and Deployment
Tensorflow’s Computational Graph

Tensorflow represents models as a computational graph. To better understand what that means, let's use a simple example of the program shown below:

var1 = 6
var2 = 2
temp1 = var1 + var2
temp2 = var1 - var2
var3 = 4
temp3 = temp2 + var3
res = temp1/temp3

This program can be represented by the following computational graph which specifies the relationships between constants variables (often represented as tensors), and operations (ops):
*/

(() => {
  const var1 = 6
  const var2 = 2
  const add = (a, b) => a + b
  const sub = (a, b) => a - b
  const div = (a, b) => a / b
  const temp1 = add(var1, var2)
  const temp2 = sub(var1, var2)
  const var3 = 4
  const temp3 = add(temp2, var3)
  const res = div(temp1, temp3)
  return res // 1
})()

((var1, var2, var3) => {
  const add = (a, b) => a + b
  const sub = (a, b) => a - b
  const div = (a, b) => a / b
  const temp1 = add(var1, var2)
  const temp2 = sub(var1, var2)
  const temp3 = add(temp2, var3)
  const res = div(temp1, temp3)
  return res
})(6, 2, 4) // 1

// TODO Xholon version, specified in just Javascript

// TODO another Xholon Approach
// the Script nodes should only do their thing when they receive a message (sync or async)
//  - a "normal" function is invoked with aero or more inputs and returns a single output (sync)
const computationalGraph = `
<ComputationalGraph>
  <Attribute_int roleName="var1" val="6"/>
  <Attribute_int roleName="var2">2</Attribute_int>
  <Attribute_int roleName="var3">4</Attribute_int>
  <Script roleName="add">console.log("add " + (0 + this.parent().first().val() + this.parent().first().next().val()));</Script>
  <Script roleName="sub">console.log("sub");</Script>
  <Script roleName="div">console.log("div");</Script>
  <Attribute_int roleName="temp1" val="0"/>
  <Attribute_int roleName="temp2">0</Attribute_int>
  <Attribute_int roleName="temp3">0</Attribute_int>
  <Attribute_int roleName="res">0</Attribute_int>
</ComputationalGraph>
`
// TODO MathML
// TODO as a Xholon Petri Net

// TODO see my Recipe workbook
// https://www.primordion.com/Xholon/gwt/Xholon.html?app=9858622&src=gist&gui=clsc
/*
res
 div
  add
   6
   2
  add
   sub
    6
    2
   4
  
*/


