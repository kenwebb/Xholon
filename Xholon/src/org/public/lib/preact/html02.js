// Ken Webb
// 2025 Nov 19
// html02.js
// test of using html`` on its own, to see what it returns

import { render } from 'preact';
import { html } from 'htm/preact';

let maybeBig = Math.random() > 0.5 ? 'big' : 'small';

let htmlout = html`
  <div>
    <p class=${maybeBig}>Hello ${139 + 105}!</p>
    <p>That's all folks!</p>
  </div>
`;
console.log("htmlout", htmlout);

render(htmlout, document.getElementById('xhappspecific04')); // this works!

