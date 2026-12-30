/**
Ken Webb
24 Sept 2023

reactjsUseState01.js

References
(1) search: how to implement react useState in vanilla javascript

(2) https://stackoverflow.com/questions/64744252/how-to-replicate-usestate-with-vanilla-js
    - I will implement some of what I found here
    - note that "count" in the example is a function rather than a constant value

(3) https://codesandbox.io/s/usestate-implementation-in-vanilla-js-ff4rx
    - good example that runs in browser

 */

// from ref[2]
((initValue) => {
  const useState = (defaultValue) => {
    let value = defaultValue;
    const getValue = () => value
    const setValue = newValue => value = newValue
    return [getValue, setValue]
  }

  const [count, setCount] = useState(initValue);

  console.log(count());
  setCount(count() + 1);
  console.log(count());
  setCount(count() + 1);
  console.log(count());
  setCount(count() + 1);
  console.log(count());
})(13) // works for integers (addition)
//})("13") // and works for strings (concatenation)

// ref[3]
(() => {
function useState(defaultValue) {
  // 👆🏻We create a function useState with a default value
  let value = defaultValue;
  // 👆🏻We create a local variable value = defaultValue
  function getValue() {
    // 👆🏻We create a function getValue to get the value that return the value
    return value;
  }
  function setValue(newValue) {
    // 👆🏻We create a function to set the value with parameter newValue
    value = newValue; // 👈🏻 We change the value for newValue
    render(); // 👈🏻We run the render function on our app
  }
  return [getValue, setValue];
  // 👆🏻We return an array with the value and the function
}

const [counter, setCounter] = useState(0);
// 👆🏻We destructure the array as a return of the useState function into two value

const app = document.getElementById("app");
const button = document.getElementById("button");

button.addEventListener("click", increment);

function render() {
  app.innerHTML = counter();
  // 👆🏻We display the counter inside our html and update when render is called
}

function increment() {
  setCounter(counter() + 1);
}

render();
})()

// TODO ???
(() => {

})()

