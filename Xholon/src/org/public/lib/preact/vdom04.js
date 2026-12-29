// https://preactjs.com/tutorial/01-vdom

/*
Once more with HTM

HTM is an alternative to JSX that uses standard JavaScript tagged templates,
removing the need for a compiler.
If you haven't encountered tagged templates,
they're a special type of String literal that can contain ${expression} fields:
*/

//let str = `Quantity: ${40 + 2} units`; // "Quantity: 42 units"

/*
HTM uses ${expression} instead of the {expression} syntax from JSX,
which can make it clearer what parts of your code are HTM/JSX elements, and
what parts are plain JavaScript:
*/

import { render } from 'preact'; // added by KSW
import { html } from 'htm/preact';

let maybeBig = Math.random() > 0.5 ? 'big' : 'small';

let vdom = html`<p class=${maybeBig}>Hello ${40 + 2}!</p>`;
//                         ^--JS--^          ^-JS-^

render(vdom, document.getElementById('xhappspecific'));

/*
All of these examples produce the same result: a Virtual DOM tree that can be given to Preact to create or update an existing DOM tree.
*/
