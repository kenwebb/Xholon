import { render } from 'preact';
import { useState } from 'preact/hooks';
import { html } from 'htm/preact';
console.log("Counter.mjs");
function Button({ action, children }) {
  return html`
    <button onClick=${action}>${children}</button>
  `;
}

function Counter() {
  const [count, setCount] = useState(0);

  return html`
    <div class="counter-container">
      <${Button} action=${() => setCount(count + 1)}>Increment<//>
      <input readonly value=${count} />
      <${Button} action=${() => setCount(count - 1)}>Decrement<//>
    </div>
  `;
}

render(
  html`<${Counter} />`,
  document.getElementById('xhappspecific00')
);
