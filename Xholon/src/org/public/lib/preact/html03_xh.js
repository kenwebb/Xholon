// Ken Webb
// 2025 Nov 19
// html02.js
// test of using html`` on its own, to see what it returns

import { render } from 'preact';
import { html } from 'htm/preact';

let maybeBig = Math.random() > 0.5 ? 'big' : 'small';

// window.xh.root().name(); can't find this; maybe xh has not yet been created by Xholon ?
// TODO have an event that will fire when the window and Xholon have loaded
console.log(window); // this works!

let htmlout = html`
  <div>
    <p class=${maybeBig}>html03_xh Hello ${139 + 105}!</p>
    <p>That's all folks!</p>
    
  </div>
`;
console.log("htmlout", htmlout);

render(htmlout, document.getElementById('xhappspecific08')); // this works!
