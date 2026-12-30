/**
netlogo01.js
Ken Webb
November 9, 2021

This is a Xholon JavaScript version of my NetLogo model called simple01.nlogo .
 */

((avatar) => {
  // functions
  const goNorth = agent => agent.action("go north")
  const goEast = agent => agent.action("go east")
  const goSouth = agent => agent.action("go south")
  const goWest = agent => agent.action("go west")
  
  // useful utilities that will not be explained just yet
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)
  
  // using the functions
  // Decision Engine should do this, by mapping current states to sequences of actions
  goNorth(avatar)
  goEast(avatar)
  
  // go southwest
  pipe(goSouth, goWest)(avatar)

})(xh.avatar())

