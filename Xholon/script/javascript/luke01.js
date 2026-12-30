/**
luke01.js
Ken Webb
September 14, 2021

This is designed to run in Dev Tools, for the Mars Template (or similar) model.

see also: Xholon/src/org/public/lib/xhFunctionalApi.js
ex:
// color :: IXholon -> String
xhf.color = node => node.color()
// ex: xhf.color(xhf.root()); // "red"

// colorI :: String -> IXholon -> IXholon  IMPURE
xhf.colorI = str => node => node.color(str)
// ex: xhf.colorI("yellow", xhf.root());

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
  
  const color = (prop) => (avatar) => avatar.color(prop)
  
  const build = (thing) => (avatar) => avatar.action(`build ${thing}`)
  
  const ava = xh.avatar()
  //console.log(ava.name())
  color("pink")(ava)
  
  //console.log(east(ava).name())
  //east(ava)
  //ne(ava)
  
  sw(ava)
  build("Rock")(ava)
  west(ava)
  
  pipe(east, build("Rock"), north, south, south, color("purple"))(ava)
  
  // September 19, 2021
  // Building blocks, walls, houses, etc. (see Bestiary)
  // https://www.primordion.com/Xholon/gwt/Xholon.html?app=Bestiary&gui=none
  const block = direction => avatar => pipe(build("Block"), direction)(avatar)
  const blockn = block(north)
  const blocke = block(east)
  const blocks = block(south)
  const blockw = block(west)
  
  blocke(ava)
  
  // NO
  //const wall = direction => size => avatar => pipe(Array(size).fill(direction))(avatar)
  //const walln = wall(north)
  //const walle = wall(east)
  //walle(3)(ava)
  
  const walln3 = avatar => pipe(blockn, blockn, blockn)(avatar)
  const walle3 = avatar => pipe(blocke, blocke, blocke)(avatar)
  const walls3 = avatar => pipe(blocks, blocks, blocks)(avatar)
  const wallw3 = avatar => pipe(blockw, blockw, blockw)(avatar)
  
  walle3(ava)
  
  // OK
  //const arr = Array(4).fill(blocke)
  //const wall = direction => size => avatar => pipe(...arr)(avatar)
  const wall = block => size => avatar => pipe(...Array(size).fill(block))(avatar)
  const walln = wall(blockn) //north)
  const walle = wall(blocke) //east)
  const walls = wall(blocks)
  const wallw = wall(blockw)
  walle(3)(ava)

})()

// September 21, 2021
// Island Game. Run this in Dev Tools to give the Avatar more energy.
(() => {
  const cway = xh.avatar() // Castaway
  cway.println(cway.energy)
  cway.energy = 100;
  cway.println(cway.energy)
})()

/*
TODO
- make a whole section visible
- add fish, cats, trees, etc.
*/

// make a whole stripe visible
((arg) => {
  const cway = xh.avatar() // Castaway
  
  const move = direction => ava => ava.action(`go port${direction};`)
  const moveUp = move(0)
  const moveRight = move(1)
  const moveDown = move(2)
  const moveLeft = move(3)
  //moveUp(cway) // test OK
  
  const stripe = viz => ava => {
    const prnt = ava.parent()
    let count = 500
    while (count-- > 0) {
      viz(ava)
      if (ava.parent() === prnt) {
        break;
      }
      else {
        ava.parent().incognita = false
      }
    }
  }
  const stripeVertical = stripe(moveUp)
  const stripeHorizontal = stripe(moveRight)
  
  switch (arg) {
    case 0: stripeVertical(cway); break;
    case 1: stripeHorizontal(cway); break;
    case 10: stripeHorizontal(cway); stripeVertical(cway); break;
    default: break;
  }
})(10) // 0 1 10

