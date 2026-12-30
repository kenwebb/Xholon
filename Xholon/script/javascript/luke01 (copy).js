/**
luke01.js
Ken Webb
September 14, 2021

This is designed to run in Dev Tools, for the Mars Template (or similar) model.
*/

(() => {
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)
  
  const north = (avatar) => avatar.action("go 0")
  const east  = (avatar) => avatar.action("go 1")
  const south = (avatar) => avatar.action("go 2")
  const west  = (avatar) => avatar.action("go 3")
  
  const ne = (avatar) => pipe(north, east)(avatar)
  const se = (avatar) => pipe(south, east)(avatar)
  const sw = (avatar) => pipe(south, west)(avatar)
  const nw = (avatar) => pipe(north, west)(avatar)
  
  const color = (avatar, prop) => avatar.color(prop)
  
  const build = (avatar, thing) => avatar.action(`build ${thing}`)
  
  const ava = xh.avatar()
  //console.log(ava.name())
  color(ava, "blue")
  
  //console.log(east(ava).name())
  //east(ava)
  //ne(ava)
  
  west(ava)
  sw(ava)
  build(ava, "Rock")
  
})()

