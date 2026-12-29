/*
Ken Webb
2025 Nov 19/20
https://duckduckgo.com/?q=DuckDuckGo+AI+Chat&ia=chat&duckai=1
GPT-5 mini

Build a simple browser module that uses preact and htm.
It should define a simple component that then is used.

Simple Preact + htm browser module

Files below show a minimal setup that defines a Preact component using htm (JSX-like tagged template strings) and mounts it to the page. This is a single-file browser module (ES module) that assumes you load Preact and htm from ESM-compatible CDN (skypack / jspm / esm.sh). Paste the HTML into a file and open in a modern browser.
*/
import { render } from 'preact';
import { useState } from 'preact/hooks';
import { html } from 'htm/preact';

console.log("chat01 1");
// bind htm to preact's h
//const html = htm.bind(h);

// Simple component: accepts a name prop and has internal counter
function Greeting({ name = 'Friend' }) {
  // small local state using a closure + reactive rerender pattern
  // Use a tiny hook shim (preact/hooks) or local state via simple event-driven updates.
  // We'll use preact/hooks for clarity:
  // Import here to keep example simple and contained.
  // Note: dynamic import to keep top-level import list short.
  //const { useState } = await import('https://esm.sh/preact@10.13.2/hooks'); // KSW Uncaught SyntaxError: await is a reserved identifier

  const [count, setCount] = useState(0);

  console.log("chat01 2", name);
  return html`
    <div class="card">
      <h2>Hello, <strong>${name}</strong>!</h2>
      <p>You clicked <strong>${count}</strong> time${count === 1 ? '' : 's'}.</p>
      <button onClick=${() => setCount(c => c + 1)}>Increment</button>
      <button onClick=${() => setCount(0)} style="margin-left:8px;">Reset</button>
    </div>
  `;
}

// Root app uses the Greeting component
function App() {
  console.log("App 1");
  let bbb = html`
    <main>
      <${Greeting} name="Duck.ai user" />
    </main>
  `;
  console.log(bbb);
  return bbb;
}

// Mount to DOM
//const root = document.getElementById('xhappspecific');
//console.log("root: ", root);
//render(html`<${App} />`, root);

// this works!
render(
  html`<${App} />`,
  document.getElementById('xhappspecific07')
); // 'xhappspecific' did NOT work
