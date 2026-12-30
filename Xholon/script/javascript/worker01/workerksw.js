// this works
const result = e => e.data[0] * e.data[1]
const isok = num => isNaN(num) ? "Please write two numbers ..." : "Result: " + num
self.onmessage = e => postMessage("D| " + isok(result(e)))

