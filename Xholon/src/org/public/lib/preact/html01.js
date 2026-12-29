// Ken Webb
// 2025 Nov 19
// test of using html`` on its own, to see what it returns

import { render } from 'preact';
import { html } from 'htm/preact';

let maybeBig = Math.random() > 0.5 ? 'big' : 'small';

// this works!
let htmlout = html`<p class=${maybeBig}>Hello ${139 + 105}!</p>`;
console.log("htmlout", htmlout);

render(htmlout, document.getElementById('xhappspecific03')); // this works!

// this is a hardcoded version, it quietly fails
//render({"type":"p","props":{"class":"big","children":["Hello ",43,"!"]}}, document.getElementById('xhappspecific'));

/* result of console.log(htmlout);
'{
  "type": "p",
  "props": {
    "class": "big",
    "children": [
      "Hello ",
      42,
      "!"
    ]
  },
  "__k": null,
  "__": null,
  "__b": 0,
  "__e": null,
  "__c": null,
  "__v": 6,
  "__i": -1,
  "__u": 0
}'
*/

/*
'{"type":"p","props":{"class":"big","children":["Hello ",42,"!"]}}'
*/

/* result of calling render(), as viewed in Dev Tools inspector
<div id="xhappspecific"><p class="big">Hello 42!</p></div>
*/
