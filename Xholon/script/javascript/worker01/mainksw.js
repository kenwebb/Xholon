const first = document.querySelector('#number1')
const second = document.querySelector('#number2')

const result = document.querySelector('.result')

if (window.Worker) {
	const myWorker = new Worker("workerksw.js")

  const toworker = (msgdata, logtext) => {
	  myWorker.postMessage(msgdata)
	  console.log(logtext)
  }
  
	first.onchange = () => toworker([first.value, second.value], "Message posted to worker")
	second.onchange = () => toworker([first.value, second.value], "Message posted to worker")
  
	myWorker.onmessage = e => {
		result.textContent = e.data
		console.log('Message received from worker')
	}
} else {
	console.log('Your browser doesn\'t support web workers.')
}

