/*
Ken Webb
2025 Nov 19/20/22
*/

// this is the REACT version
import { useState } from 'react';
import ReactDOMClient from "react-dom-client";
import { html } from 'htm/react';

// Simple component: accepts a name prop and has internal counter
function Greeting({ name = 'Friend' }) {

  const [count, setCount] = useState(0);

  return html`
    <div className="card">
      <h2>Hello, <strong>${name}</strong>!</h2>
      <p>You clicked <strong>${count}</strong> time${count === 1 ? '' : 's'}.</p>
      <button onClick=${() => setCount(c => c + 1)}>Increment</button>
      <!--<button onClick=${() => setCount(0)} style="margin-left:8px;">Reset</button> ERROR-->
      <button onClick=${() => setCount(0)}>Reset</button>
    </div>
  `;
}

// Root app uses the Greeting component
function App() {
  let bbb = html`
    <main>
      <${Greeting} name="Canada" />
    </main>
  `;
  return bbb;
};

const rootElement = ReactDOMClient.createRoot(document.getElementById('xhappspecific02'));
rootElement.render(html`<${App} />`);
