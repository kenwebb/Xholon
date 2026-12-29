// https://react.dev/learn

import { useState } from 'react';
import ReactDOMClient from "react-dom-client";
import { html } from 'htm/react';

function MyButton() {
  return html`
    <button>
      I'm a button
    </button>
  `;
}

function MyApp() {
  return html`
    <div>
      <h1>Welcome to my app</h1>
      <${MyButton} />
    </div>
  `;
};

const rootElement = ReactDOMClient.createRoot(document.getElementById('xhappspecific03'));
rootElement.render(html`<${MyApp} />`);

