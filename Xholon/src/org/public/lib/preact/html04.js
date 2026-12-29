// https://preactjs.com/blog/introducing-signals/
// Introducing Signals

// no error messages, but nothing goes into xhappspecific

import { render } from 'preact';
import { html } from 'htm/preact';
import { signal, computed } from '@preact/signals';

const count = signal(0);
const double = computed(() => count.value * 2);

console.log("html04.js 1");
function Counter() {
  console.log("html04.js 2");
  let aaa = html`
    <button onClick={() => ${count.value++}}>
      {${count}} x 2 = {${double}}
    </button>
  `;
  console.log(aaa);
  return aaa;
}
console.log("html04.js 3");
render(html`<${Counter} />`, document.getElementById('xhappspecific06'));
