import { render } from 'preact';
import { useState } from 'preact/hooks';
import { html } from 'htm/preact';

console.log("HelloWorld.js");

function Hello({ action, children }) {
  return html`
    <button onClick=${action}>${children}</button>
  `;
}

function World({ action, children }) {
  return html`
    <button onClick=${action}>${children}</button>
  `;
}

function HelloWorld() {
  const [count, setCount] = useState(0);
  return html`
    <div class="counter-container">
      <${Hello} action=${() => setCount(count + 1)}>Hello+<//>
      <input readonly value=${count} />
      <${World} action=${() => setCount(count - 1)}>World-<//>
    </div>
  `;
}

render(
  html`<${HelloWorld} />`,
  document.getElementById('xhappspecific09')
);
