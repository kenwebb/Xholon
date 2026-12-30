/*
  helloworld02.js
  Ken Webb, 30 March 2021

*/

(() => {
const obj = `{
  "HelloWorldSystem": {
    "State": "0",
    "Annotation": {
      "Text": "Hello and World cooperate to create Hello World!"
    },
    "Hello": {
      "State": "0"
    },
    "World": {
      "State": "0"
    }
  }
}`

console.log(obj)
console.log(JSON.parse(obj))
console.log(JSON.stringify(JSON.parse(obj)))
})()

