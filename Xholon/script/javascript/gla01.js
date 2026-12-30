/*
  Graphical Linear Algebra (GLA)
  Ken Webb, 21 February 2021
  
  from online materials by Pawel Sobocinski
  https://graphicallinearalgebra.net/
  https://www.cs.ox.ac.uk/qpl2015/slides/sobocinski-tutorial.pdf
  
  "numbers travel on wires from left to right"
  "This brings me to an important principle of graphical linear algebra: whenever we write an equation between two diagrams, the number of dangling wires on the left and on the right will be the same. By the way, there will never be any dangling wires on the top or on the bottom. Maybe there will be no dangling wires at all, but if there are some, they must dangle from the left, from the right, or from both left and right."
*/

((title) => {
  console.log(title)
  
  console.log(3 + 4) // 7
  
  // ∀ x,y.  x + y = y + x      ③
  const addxy = x => y => x + y
  const addyx = x => y => y + x
  const comm = (funk1, funk2) => (a, b) => funk1(a)(b) === funk2(a)(b) // commutativity
  // testing
  const A = 43
  const B = 57
  console.log(addxy(A)(B)) // 100
  console.log(addyx(A)(B)) // 100
  console.log(comm(addxy, addyx)(A, B)) // true
  
})("GLA 3. Adding (Part 1) and Mr Fibonacci")

// 5. Spoilers, Adding (Part 2) and Zero
// "In graphical linear algebra, zero gets ... its own generator"  O---
((title) => {
  console.log(title)
  
  const unit = x => x
  const zero = () => 0
  const identity0 = x => x + zero() // "the additive identity"
  console.log(unit(9), zero(), identity0(9))
  console.log(unit(13) === identity0(13))
  
  // associativity
  // ∀ x,y,z. (x + y) + z = x + (y + z).
  const addxy = x => y => x + y
  const addxyz = x => y => z => x + y + z
  //const addxy_z = x => y => z => addxy(x)(y) + z // OK
  //const addx_yz = x => y => z => x + addxy(y)(z) // OK
  const addxy_z = x => y => z => addxy(addxy(x)(y))(z)
  const addx_yz = x => y => z => addxy(x)(addxy(y)(z))
  // testing
  console.log(addxyz(11)(22)(33))
  console.log(addxy_z(11)(22)(33))
  console.log(addx_yz(11)(22)(33))
  console.log(addxy_z(11)(22)(33) === addx_yz(11)(22)(33))
  
  // NO ???
  //const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  //console.log(compose(addxy, addxy)(3)(4)(5))
  //const cadd = (a, b, c) => (compose(addxy)(a)(b))
  //console.log(cadd(3,4,5))
})("GLA 5. Spoilers, Adding (Part 2) and Zero")

// 6. Crema di Mascarpone and Diagrammatic Reasoning
// https://graphicallinearalgebra.net/2015/05/06/crema-di-mascarpone-rules-of-the-game-part-2-and-diagrammatic-reasoning/
// use JS Map
((title) => {
  console.log(title)
  
  // ingredients
  const EGG = Symbol("egg")
  const ngrdz = new Map()
  ngrdz.set(EGG, 2)
  ngrdz.set("mascarpone", 1)
  ngrdz.set("sugar", 1)
  ngrdz.set("white", 0)
  ngrdz.set("yolk", 0)
  ngrdz.set("whisked whites", 0)
  ngrdz.set("yolky paste", 0)
  ngrdz.set("thick paste", 0)
  ngrdz.set("Crema di Mascarpone", 0)
  console.log(ngrdz.size, ngrdz) // Map(3) { egg → 2, mascarpone → 1, sugar → 1 }
  console.log(ngrdz.get(EGG))
  console.log(ngrdz.get("yolk"))
  
  const crackEgg = nmap => nmap
})("GLA 6. Crema di Mascarpone and Diagrammatic Reasoning - as strings")

// NO - fails in "const crackEgg = " line
((title) => {
  console.log(title)
  
  // ingredient names/keys/types as symbols
  const EGG = Symbol("egg")
  const MASCARPONE = Symbol("mascarpone")
  const SUGAR = Symbol("sugar")
  const WHITE = Symbol("white")
  const YOLK = Symbol("yolk")
  const WHISKED_WHITES = Symbol("whisked whites")
  const YOLKY_PASTE = Symbol("yolky paste")
  const THICK_PASTE = Symbol("thick paste")
  const CREMA_DI_MASCARPONE = Symbol("Crema di Mascarpone")
  
  // ingredients
  const ngrdz = new Map()
  ngrdz.set(EGG, 2)
  ngrdz.set(MASCARPONE, 1)
  ngrdz.set(SUGAR, 1)
  ngrdz.set(WHITE, 0)
  ngrdz.set(YOLK, 0)
  ngrdz.set(WHISKED_WHITES, 0)
  ngrdz.set(YOLKY_PASTE, 0)
  ngrdz.set(THICK_PASTE, 0)
  ngrdz.set(CREMA_DI_MASCARPONE, 0)
  
  console.log(ngrdz.size, ngrdz) // Map(3) { egg → 2, mascarpone → 1, sugar → 1 }
  console.log(ngrdz.get(EGG))
  console.log(ngrdz.get(YOLK))
  
  // console.log(new Map([...firstt, [3, "trois"]]))
  
  console.log(ngrdz)
  const crackEgg = nmap => new Map(...nmap, [Symbol(EGG), (nmap.get(EGG))-1])
  //const crackEgg = nmap => new Map(...nmap)
  console.log(crackEgg(ngrdz))
})("GLA 6. Crema di Mascarpone and Diagrammatic Reasoning - as symbols")

// try Map constructor with iterable/array
((title) => {
  console.log(title)
  
  // ingredient names/keys/types as symbols
  const EGG = Symbol("egg")
  const MASCARPONE = Symbol("mascarpone")
  const SUGAR = Symbol("sugar")
  const WHITE = Symbol("white")
  const YOLK = Symbol("yolk")
  const WHISKED_WHITES = Symbol("whisked whites")
  const YOLKY_PASTE = Symbol("yolky paste")
  const THICK_PASTE = Symbol("thick paste")
  const CREMA_DI_MASCARPONE = Symbol("Crema di Mascarpone")
  
  // ingredients
  const ngrdz = new Map([
  [EGG, 2],
  [MASCARPONE, 1],
  [SUGAR, 1],
  [WHITE, 0],
  [YOLK, 0],
  [WHISKED_WHITES, 0],
  [YOLKY_PASTE, 0],
  [THICK_PASTE, 0],
  [CREMA_DI_MASCARPONE, 0]
  ])
  
  console.log(ngrdz.size, ngrdz) // Map(3) { egg → 2, mascarpone → 1, sugar → 1 }
  console.log(ngrdz.get(EGG))
  console.log(ngrdz.get(YOLK))
  
  // console.log(new Map([...firstt, [3, "trois"]]))
  
  console.log(ngrdz)
  const crackEgg = nmap => new Map(nmap, [[EGG, (nmap.get(EGG))-1]]) // DOES NOT DECREMENT
  //const crackEgg = nmap => new Map(...nmap)
  console.log(crackEgg(ngrdz))
})("GLA 6. Crema di Mascarpone and Diagrammatic Reasoning - as symbols")

// use {} 
// this implementation uses "compose", which works, but which does not capture the parallelization of some operations
// TODO use JS async, await, Promise - try this in a new IIEF ???
// BUT something like Xholon with a main loop that runs forever, is best; main loop calls all nodes
((title) => {
  console.log(title)
  
  // ingredient names/keys/types as symbols
  const EGG = Symbol()
  const MASCARPONE = Symbol()
  const SUGAR = Symbol()
  const WHITE = Symbol()
  const YOLK = Symbol()
  const WHISKED_WHITES = Symbol()
  const YOLKY_PASTE = Symbol()
  const THICK_PASTE = Symbol()
  const CREMA_DI_MASCARPONE = Symbol()
  
  const INGREDIENTS = {
    EGG: 2,
    MASCARPONE: 1,
    SUGAR: 1,
    WHITE: 0,
    YOLK: 0,
    WHISKED_WHITES: 0,
    YOLKY_PASTE: 0,
    THICK_PASTE: 0,
    CREMA_DI_MASCARPONE: 0
  }
  
  console.log(Object.keys(INGREDIENTS).length,
    INGREDIENTS) // 9, { EGG: 2, MASCARPONE: 1, SUGAR: 1, WHITE: 0, YOLK: 0, WHISKED_WHITES: 0, YOLKY_PASTE: 0, THICK_PASTE: 0, CREMA_DI_MASCARPONE: 0 }
  console.log(INGREDIENTS.EGG) // 2
  console.log(INGREDIENTS.YOLK) // 0
  
  const crackEgg = obj => Object.assign(obj, {EGG: obj.EGG-1, WHITE: obj.WHITE+1, YOLK: obj.YOLK+1})
  const whisk = obj => Object.assign(obj, {WHITE: obj.WHITE-2, WHISKED_WHITES: obj.WHISKED_WHITES+1})
  const beat = obj => Object.assign(obj, {YOLK: obj.YOLK-2, SUGAR: obj.SUGAR-1, YOLKY_PASTE: obj.YOLKY_PASTE+1})
  const stir = obj => Object.assign(obj, {YOLKY_PASTE: obj.YOLKY_PASTE-1, MASCARPONE: obj.MASCARPONE-1, THICK_PASTE: obj.THICK_PASTE+1})
  const fold = obj => Object.assign(obj, {WHISKED_WHITES: obj.WHISKED_WHITES-1, THICK_PASTE: obj.THICK_PASTE-1, CREMA_DI_MASCARPONE: obj.CREMA_DI_MASCARPONE+1})
  
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const heading = obj => {console.log(Object.keys(obj).map(item => String(item).charAt(0)).join(" ")); return obj;}
  const trace = obj => {console.log(Object.values(obj).join(" ")); return obj;}
  const DESSERT = compose(trace, fold, trace, stir, trace, beat, trace, whisk, trace, crackEgg, trace, crackEgg, trace, heading)(INGREDIENTS)
  console.log(DESSERT) // { EGG: 0, MASCARPONE: 0, SUGAR: 0, WHITE: 0, YOLK: 0, WHISKED_WHITES: 0, YOLKY_PASTE: 0, THICK_PASTE: 0, CREMA_DI_MASCARPONE: 1 }
  
})("GLA 6. Crema di Mascarpone and Diagrammatic Reasoning - as symbols in {}")

/*
The above GLA implementation is perfectly fine.
For this application, a simple sequence of functions works (using compose), because this is how a human would do it, one thing at a time.

Main Loop
search: javascript main loop
https://www.sitepoint.com/quick-tip-game-loop-in-javascript/
https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop
https://isaacsukin.com/news/2015/01/detailed-explanation-javascript-game-loops-and-timing
  https://github.com/IceCreamYou/MainLoop.js
  https://www.npmjs.com/package/mainloop.js
  https://github.com/IceCreamYou/HTML5-Canvas-Game-Boilerplate
https://developer.mozilla.org/en-US/docs/Games
*/

// Main Loop 1
((title) => {
  console.log(title)
  
  const EGG = Symbol()
  const MASCARPONE = Symbol()
  const SUGAR = Symbol()
  const WHITE = Symbol()
  const YOLK = Symbol()
  const WHISKED_WHITES = Symbol()
  const YOLKY_PASTE = Symbol()
  const THICK_PASTE = Symbol()
  const CREMA_DI_MASCARPONE = Symbol()
  
  const INGREDIENTS = {
    EGG: 2,
    MASCARPONE: 1,
    SUGAR: 1,
    WHITE: 0,
    YOLK: 0,
    WHISKED_WHITES: 0,
    YOLKY_PASTE: 0,
    THICK_PASTE: 0,
    CREMA_DI_MASCARPONE: 0
  }
  
  const crackEgg = obj => Object.assign(obj, {EGG: obj.EGG-1, WHITE: obj.WHITE+1, YOLK: obj.YOLK+1})
  const whisk = obj => Object.assign(obj, {WHITE: obj.WHITE-2, WHISKED_WHITES: obj.WHISKED_WHITES+1})
  const beat = obj => Object.assign(obj, {YOLK: obj.YOLK-2, SUGAR: obj.SUGAR-1, YOLKY_PASTE: obj.YOLKY_PASTE+1})
  const stir = obj => Object.assign(obj, {YOLKY_PASTE: obj.YOLKY_PASTE-1, MASCARPONE: obj.MASCARPONE-1, THICK_PASTE: obj.THICK_PASTE+1})
  const fold = obj => Object.assign(obj, {WHISKED_WHITES: obj.WHISKED_WHITES-1, THICK_PASTE: obj.THICK_PASTE-1, CREMA_DI_MASCARPONE: obj.CREMA_DI_MASCARPONE+1})
  const id = obj => obj
  const id2 = obj => obj
  const id3 = obj => obj
  const tw = obj => obj
  
  const heading = obj => {console.log(Object.keys(obj).map(item => String(item).charAt(0)).join(" ")); return obj;}
  const trace = obj => {console.log(Object.values(obj).join(" ")); return obj;}
  
  // (C ⊕ C ⊕ id2) ; (id ⊕ tw ⊕ id3) ; (W ⊕ B ⊕ id) ; (id ⊕ S) ; F
  // C stands for “Crack Egg”, W for “Whisk”, B for “Beat”, S for “Stir” and F for “Fold”. We also use id to stand for identity and tw for twist.
  // So it does not matter in which order we crack the eggs, as one would reasonably expect when preparing desserts.
  // We can move between the three diagrams by sliding the generators along wires.
  // This kind of action is always allowed, and it won’t change the meaning of our diagrams.
  // V;W;X;Y;Z
  const ACTIONS = [
    [heading, trace],
    [crackEgg, trace, crackEgg, trace, id2], // V
    [id, tw, id3], // W
    [whisk, trace, beat, trace, id], // X
    [id, stir, trace], // Y
    [fold, trace] // Z
  ]
  let timestep = 0
  
  const update = (state) => {
    const ACTIONS_NOW = ACTIONS[timestep]
    console.log(timestep, ACTIONS_NOW)
    ACTIONS_NOW.forEach(action => action(state))
  }
  
  // TODO this is very slow
  //const mainLoop = () => {
  // using classic function fixes the problem; so DO NOT USE arrow function here
  // BUT now it's working OK/very fast with the arrow function  ???
  function mainLoop(timestamp) {
    //console.log(timestamp)
    update(INGREDIENTS)
    ++timestep < ACTIONS.length ? requestAnimationFrame(mainLoop) : console.log("DONE")
  }
  
  requestAnimationFrame(mainLoop)
})("Main Loop 1")

/* results v.1:
Main Loop 1

0 Array [ heading(obj), trace(obj) ]
E M S W Y W Y T C
2 1 1 0 0 0 0 0 0

1 Array(4) [ crackEgg(obj), trace(obj), crackEgg(obj), trace(obj) ]
1 1 1 1 1 0 0 0 0
0 1 1 2 2 0 0 0 0

2 Array [ whisk(obj), trace(obj) ]
0 1 1 0 2 1 0 0 0

3 Array [ beat(obj), trace(obj) ]
0 1 0 0 0 1 1 0 0

4 Array [ stir(obj), trace(obj) ]
0 0 0 0 0 1 0 1 0

5 Array [ fold(obj), trace(obj) ]
0 0 0 0 0 0 0 0 1
DONE
*/

/* results v.2:
Main Loop 1

0 Array [ heading(obj), trace(obj) ]
E M S W Y W Y T C
2 1 1 0 0 0 0 0 0

1 Array(5) [ crackEgg(obj), trace(obj), crackEgg(obj), trace(obj), id2(obj) ]
1 1 1 1 1 0 0 0 0
0 1 1 2 2 0 0 0 0

2 Array(3) [ id(obj), tw(obj), id3(obj) ]

3 Array(5) [ whisk(obj), trace(obj), beat(obj), trace(obj), id(obj) ]
0 1 1 0 2 1 0 0 0
0 1 0 0 0 1 1 0 0

4 Array(3) [ id(obj), stir(obj), trace(obj) ]
0 0 0 0 0 1 0 1 0

5 Array [ fold(obj), trace(obj) ]
0 0 0 0 0 0 0 0 1

DONE
*/

// One way to enable functions in parallel, would be to combine a main loop with a Petri Net, a more Xholon-like approach.
// Nodes are bipartide: INGREDIENTS are places, ACTIONS are transitions
// Every action/function/transition is called every timestep
// Main Loop 1
((title) => {
  console.log(title)
  
  const EGG = Symbol()
  const MASCARPONE = Symbol()
  const SUGAR = Symbol()
  const WHITE = Symbol()
  const YOLK = Symbol()
  const WHISKED_WHITES = Symbol()
  const YOLKY_PASTE = Symbol()
  const THICK_PASTE = Symbol()
  const CREMA_DI_MASCARPONE = Symbol()
  
  const INGREDIENTS = {
    EGG: 2,
    MASCARPONE: 1,
    SUGAR: 1,
    WHITE: 0,
    YOLK: 0,
    WHISKED_WHITES: 0,
    YOLKY_PASTE: 0,
    THICK_PASTE: 0,
    CREMA_DI_MASCARPONE: 0
  }
  
  const crackEgg = obj => (obj.EGG > 0) ? Object.assign(obj, {EGG: obj.EGG-1, WHITE: obj.WHITE+1, YOLK: obj.YOLK+1}) : obj
  const whisk = obj => (obj.WHITE > 1) ? Object.assign(obj, {WHITE: obj.WHITE-2, WHISKED_WHITES: obj.WHISKED_WHITES+1}) : obj
  const beat = obj => (obj.YOLK > 1 && obj.SUGAR > 0) ? Object.assign(obj, {YOLK: obj.YOLK-2, SUGAR: obj.SUGAR-1, YOLKY_PASTE: obj.YOLKY_PASTE+1}) : obj
  const stir = obj => (obj.YOLKY_PASTE > 0 && obj.MASCARPONE > 0) ? Object.assign(obj, {YOLKY_PASTE: obj.YOLKY_PASTE-1, MASCARPONE: obj.MASCARPONE-1, THICK_PASTE: obj.THICK_PASTE+1}) : obj
  const fold = obj => (obj.WHISKED_WHITES > 0 && obj.THICK_PASTE > 0) ? Object.assign(obj, {WHISKED_WHITES: obj.WHISKED_WHITES-1, THICK_PASTE: obj.THICK_PASTE-1, CREMA_DI_MASCARPONE: obj.CREMA_DI_MASCARPONE+1}) : obj
  
  const heading = obj => {console.log(Object.keys(obj).map(item => String(item).charAt(0)).join(" ")); return obj;}
  const trace = obj => {console.log(Object.values(obj).join(" ")); return obj;}
  
  const ACTIONS = [
    [heading, trace],
    [crackEgg, crackEgg, whisk, beat, stir, fold, trace]
  ]
  let timestep = 0
  
  const update = (state) => {
    const ACTIONS_NOW = ACTIONS[timestep]
    console.log(timestep, ACTIONS_NOW)
    ACTIONS_NOW.forEach(action => action(state))
  }
  
  const mainLoop = () => {
    update(INGREDIENTS)
    ++timestep < 2 ? requestAnimationFrame(mainLoop) : console.log("DONE")
  }
  
  requestAnimationFrame(mainLoop)
})("Main Loop 2 - Petri Net")

((title) => {
  console.log(title)
  
  // TODO I need a Pair object and/or function; Array?  Object?
  // see Joy of JS p. 200, 208
  
  const Pair = (left = null, right = null) => ({
    left,
    right,
    equals: otherPair => left === otherPair.left && right === otherPair.right,
    [Symbol.toStringTag]: 'Pair',
    [Symbol.species]: () => Pair,
    [Symbol.iterator]: function* () {
      yield left;
      yield right;
    },
    [Symbol.toPrimitive]: hint => {
      switch (hint) {
      case 'number': return left + right;
      case 'string': return `Pair [${left}, ${right}]`;
      default: return [left, right];
      }
    },
    [Symbol.for('toJson')]: () => ({
      type: 'Pair',
      left,
      right
    })
  })
  // test of Pair
  const p = Pair(20, 30)
  const [left, right] = p
  console.log(left, right, [...p])
  
  // (0, 1)
  const _zero = () => 0
  
  // (1, 0)
  const _discard = x => undefined
  
  // generators
  
  // (1, 1)
  const identity = x => x
  
  // (2, 1)
  const add = (x, y) => x + y
  const addp = pair => +pair
  
  // (1, 2)
  const copy = x => Pair(x, x)
  
  const zero = () => _discard() ?? _zero()
  const one = identity(1)
  const two = +copy(identity(1))
  //const three = copy(identity(1))
  
  console.log([zero(), one, two])
  console.log(copy(42))
  console.log(copy(42).toString()) // [object Pair]
  console.log(`${copy(42)}`) // Pair [42, 42]
  
  console.log(addp(copy(42)))
  
  console.log( copy(1,1), +copy(1,1) ) // 2
  console.log( Pair(1,1), +Pair(1,1) ) // 2
  console.log( +Pair(+Pair(1,1), 1) ) // 3
  console.log( +Pair(+copy(identity(1)), 1) ) // 3
  console.log( +Pair(+copy(identity(1)), identity(1)) ) // 3
  console.log( +copy(+copy(identity(1)), identity(1)) ) // 4
  
  // test building a binary tree (BT) structure from Pair objects
  const root = Pair(Pair(), Pair())
  console.log(root)
  
})("5. Adding, 9. Natural Numbers, diagrammatically")

// 
((title) => {
  console.log(title)
  
  // (0, 1)
  const _zero = () => 0
  
  // (1, 0)
  const _discard = x => undefined
  
  const zero = () => _discard() ?? _zero()
  
  console.log(_zero()) // 0
  console.log(_discard()) // undefined
  console.log(_discard(11)) // undefined
  console.log(_discard([1,2,3])) // undefined
  console.log(_discard({blah: "BLAH"})) // undefined
  console.log(zero()) // 0
  console.log(zero(123)) // 0
  
})("zero and discard")

((title) => {
  console.log((() => 0)(-Infinity))
  console.log((x => x)(1))
  console.log((x => x + x)(1))
})("0 1 2")


