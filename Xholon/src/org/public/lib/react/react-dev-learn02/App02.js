// https://react.dev/learn

import { useState } from 'react';
import ReactDOMClient from "react-dom-client";
import { html } from 'htm/react';

const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};

export default function Profile() {
  console.log(user, user.name, user.imageSize);
  let htmlx = html`
    <div>
      <h1>${user.name}</h1>
      <img
        className="avatar"
        src=${user.imageUrl}
        alt=${'Photo of ' + user.name}
      />
    </div >
  `;
  console.log("htmlx", htmlx);
  return htmlx;
}

/*
        style={
          width: ${user.imageSize},
          height: ${user.imageSize}
        }
*/

// https://react.dev/learn
/*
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
*/

const rootElement = ReactDOMClient.createRoot(document.getElementById('xhappspecific04'));
console.log("rootElement", rootElement);
rootElement.render(html`<${Profile} />`);
