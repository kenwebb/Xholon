/**
 * Ken Webb, 18 May 2023
 * Joy of Abstraction, p. 53-54, 5.1 Family relationships
 * "TODO"
 * joyAb05FamRel.js
 * 
 * TODO add relationship arrows between nodes in the Set
 * - use pairs, or lists ?
 * - use bplexes, cycles; be able to convert these into pairs
 *  - ex: 13 siblings; a cycle is much simpler than a complete graph where all 13 are directly connected to all of the others
 * 
 * ChatGPT
 * A family has 13 children. What is an efficient way to represent the relationship between these people using math?
 */

(() => {
  //const arr = "Alex,Sam,Steve,Tom,Greg,Emily,Jason,Richard,John,Dom,Paul".split(",");
  //const set = new Set(arr);
  // OR
  const set = new Set("Alex,Sam,Steve,Tom,Greg,Emily,Jason,Richard,John,Dom,Paul".split(","));
  console.log(set);
  
  const siblings = [[], [], []];
})()

