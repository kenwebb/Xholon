/**
Ken Webb
18 July 2023

Functions to handle binary strings and hex strings and conversions between the two.
binhexfuncs.js
 */

(() => {
  // map 4-bit binary string to 1-byte hex string
  const bin2hexTable = {
    "0000": "0",
    "0001": "1",
    "0010": "2",
    "0011": "3",
    "0100": "4",
    "0101": "5",
    "0110": "6",
    "0111": "7",
    "1000": "8",
    "1001": "9",
    "1010": "A",
    "1011": "B",
    "1100": "C",
    "1101": "D",
    "1110": "E",
    "1111": "F"
  }

  const leftpad = (len, zeros) => str => str.length % len == 0 ? str : zeros.substring(0, len - str.length % len) + str
  const leftpad4 = leftpad(4, "0000")
  
  const bin2hex = len => bin => {
    var hex = ""
    const pbin = leftpad4(bin)
    for (var i = 0; i < pbin.length; i+=len) {
      const frag = pbin.substring(i, i+len)
      hex += bin2hexTable[frag]
    }
    return hex
  }
  const bin2hex4 = bin2hex(4)

  // testing
  console.log(bin2hexTable["1011"])

  console.log(leftpad4(""))
  console.log(leftpad4("1"))
  console.log(leftpad4("11"))
  console.log(leftpad4("111"))
  console.log(leftpad4("1111"))
  console.log(leftpad4("11111"))
  console.log(leftpad4("111111"))
  console.log(leftpad4("1111111"))
  console.log(leftpad4("11111111"))
  console.log(leftpad4("111111111"))
  
  console.log(bin2hex4("0"))
  console.log(bin2hex4("1"))
  console.log(bin2hex4("11"))
  console.log(bin2hex4("111"))
  console.log(bin2hex4("1111"))
  console.log(bin2hex4("11111"))
  console.log(bin2hex4("111111"))
  console.log(bin2hex4("1111111"))
  console.log(bin2hex4("11111111"))
  console.log(bin2hex4("111111111"))
  console.log(bin2hex4("1010100111111111"))
  console.log(bin2hex4("10101001111111110"))
  console.log(bin2hex4("10101001111111111"))
  
  // everything works
})()

