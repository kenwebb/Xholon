/**
 * Ken Webb, 19 May 2023
 * Joy of Abstraction, p. 60-66, 5.6 Lattices of factors
 * "TODO"
 * joyAb05Lattice.js
 */

((startPoint) => {
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)

  // arrows
  const timesN = n => x => x * n
  
  // multiplying by prime numbers
  const times2 = timesN(2)
  const times3 = timesN(3)
  const times5 = timesN(5)
  const times7 = timesN(7)
  
  // paths from startPoint to 30
  const path1 = x => pipe(times2, times3, times5)(startPoint)
  const path2 = x => pipe(times2, times5, times3)(startPoint)
  const path3 = x => pipe(times3, times2, times5)(startPoint)
  const path4 = x => pipe(times3, times5, times2)(startPoint)
  const path5 = x => pipe(times5, times2, times3)(startPoint)
  const path6 = x => pipe(times5, times3, times2)(startPoint)
  
  // path from startPoint to 42
  const path11 = x => pipe(times2, times3, times7)(startPoint)
  // TODO 5 more paths
  
  // path from startPoint to 24
  const path21 = x => pipe(times2, times2, times2, times3)(startPoint)
  // TODO 3 more paths
  
  // using compose instead of pipe
  const path101 = x => compose(times5, times3, times2)(startPoint)
  const path102 = x => compose(times7, times3, times2)(startPoint)
  const path103 = x => compose(times3, times2, times2, times2)(startPoint)
  
  console.log(path1(startPoint), path2(startPoint), path3(startPoint), path4(startPoint), path5(startPoint), path6(startPoint))
  console.log(path11(startPoint))
  console.log(path21(startPoint))
  console.log(path101(startPoint), path102(startPoint), path103(startPoint))
})(1)

