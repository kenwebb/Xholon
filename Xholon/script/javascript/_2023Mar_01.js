/**
Ken Webb
23 Mar 2023
A set of functions I can use with my TinyML course.
 */

/// Return absolute value and square of the difference between two integers.
((a, b) => {
  const diff = (c,d) => c - d
  const absdiff = (c,d) => Math.abs(c - d)
  const square = c => c * c
  const sqdiff = (c,d) => square(c - d)
  return [diff(a,b), absdiff(a,b), sqdiff(a,b)]
})(6, 8) // (6, -8)

// Return absolute value and square of the differences between two integer arrays.
((a, b) => {
  const diff = (c,d) => c - d
  const absdiff = (c,d) => Math.abs(c - d)
  const square = c => c * c
  const sqdiff = (c,d) => square(c - d)
  return [diff(a[0],b[0]), absdiff(a[0],b[0]), sqdiff(a[0],b[0])]
})([6], [-8])

// Return absolute value and square of the differences between two integer arrays.
((a, b) => {
  const diff = (c,d) => c - d
  const absdiff = (c,d) => Math.abs(c - d)
  const square = c => c * c
  const sqdiff = (c,d) => square(c - d)
  const ones = new Array(a.length).fill(1)
  return [diff(a[0],b[0]), absdiff(a[0],b[0]), sqdiff(a[0],b[0]), ones]
})([6,7,1,-3,5], [-8,9,0,4,-1])

// Return absolute value and square of the differences between two integer arrays.
((a, b) => {
  const diff = (c,d) => c - d
  const absdiff = (c,d) => Math.abs(c - d)
  const square = c => c * c
  const sqdiff = (c,d) => square(c - d)
  const ones = new Array(a.length).fill(1)
  const ix = 0
  const e = ones.map((item, index) =>  diff(a[index], b[index]), [])
  return [diff(a[ix],b[ix]), absdiff(a[ix],b[ix]), sqdiff(a[ix],b[ix]), ones, e]
})([6,7,1,-3,5], [-8,9,0,4,-1])

// Return absolute value and square of the differences between two integer arrays.
((a, b) => {
  const diff = (c,d) => c - d
  const absdiff = (c,d) => Math.abs(c - d)
  const square = c => c * c
  const sqdiff = (c,d) => square(c - d)
  const ones = new Array(a.length).fill(1)
  const ix = 0
  const e = ones.map((item, index) =>  diff(a[index], b[index]), [])
  const sum = e.reduce((acc, cv) => acc + cv, 0)
  return [diff(a[ix],b[ix]), absdiff(a[ix],b[ix]), sqdiff(a[ix],b[ix]), ones, e, sum]
})([6,7,1,-3,5], [-8,9,0,4,-1])

//var x = [-1, 0, 1, 2, 3, 4]
//var y = [-3, -1, 1, 3, 5, 7]
// Return absolute value and square of the differences between two integer arrays.
((a, b) => {
  const diff = (c,d) => c - d
  const absdiff = (c,d) => Math.abs(c - d)
  const square = c => c * c
  const sqdiff = (c,d) => square(c - d)
  const ones = new Array(a.length).fill(1)
  const ix = 0
  const e = ones.map((item, index) =>  diff(a[index], b[index]), [])
  const sum = e.reduce((acc, cv) => acc + cv, 0)
  return [diff(a[ix],b[ix]), absdiff(a[ix],b[ix]), sqdiff(a[ix],b[ix]), ones, e, sum]
//})([6,7,1,-3,5], [-8,9,0,4,-1])
})([-1, 0, 1, 2, 3, 4], [-3, -1, 1, 3, 5, 7])


// run in Xholon
/**
(base) ken@ken-HP-ZBook-15-G2:~$ cd gwtspace/Xholon/Xholon/war
(base) ken@ken-HP-ZBook-15-G2:~/gwtspace/Xholon/Xholon/war$ which python3
/home/ken/anaconda3/bin/python3
(base) ken@ken-HP-ZBook-15-G2:~/gwtspace/Xholon/Xholon/war$ python3 -m http.server 9000
Serving HTTP on 0.0.0.0 port 9000 (http://0.0.0.0:9000/) ...

http://0.0.0.0:9000/Xholon.html?app=Chameleon&gui=clsc&jslib=FreeformText2XmlString

I was able to drag basics01.js  Xholon blockly Avatar  into Chameleon - it works

also works in:
https://www.primordion.com/Xholon/gwt/Xholon.html?app=TinyML+course+edX&src=lstr&gui=clsc&jslib=FreeformText2XmlString

 */

// I can successfully drag the following into the running Xholon app
// it prints the array in both the console and the Xholon out tab
((a, b) => {
  const diff = (c,d) => c - d
  const absdiff = (c,d) => Math.abs(c - d)
  const square = c => c * c
  const sqdiff = (c,d) => square(c - d)
  const ones = new Array(a.length).fill(1)
  const ix = 0
  const e = ones.map((item, index) =>  diff(a[index], b[index]), [])
  const sum = e.reduce((acc, cv) => acc + cv, 0)
  console.log(ones)
  const node = $wnd.xh.root()
  node.println(diff(a[ix],b[ix]))
  node.println(absdiff(a[ix],b[ix]))
  node.println(sqdiff(a[ix],b[ix]))
  node.println(ones)
  node.println(e)
  node.println(sum)
  return [diff(a[ix],b[ix]), absdiff(a[ix],b[ix]), sqdiff(a[ix],b[ix]), ones, e, sum]
//})([6,7,1,-3,5], [-8,9,0,4,-1])
})([-1, 0, 1, 2, 3, 4], [-3, -1, 1, 3, 5, 7])

