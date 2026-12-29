// https://preactjs.com/tutorial/01-vdom
/*
Now with more JSX!

We can rewrite the previous example using JSX without changing its functionality. JSX lets us describe our paragraph element using HTML-like syntax, which can help keep things readable as we describe more complex trees. The drawback of JSX is that our code is no longer written in JavaScript, and must be compiled by a tool like Babel. Compilers do the work of converting the JSX example below into the exact createElement() code we saw in the previous example.
*/

// this code requires a compiler; it's JSX
import { createElement, render } from 'preact';

let vdom = <p class="big">Hello World!</p>;

render(vdom, document.body);

/*
It looks a lot more like HTML now!

There's one final thing to keep in mind about JSX: code inside of a JSX element (within the angle brackets) is special syntax and not JavaScript. To use JavaScript syntax like numbers or variables, you first need to "jump" back out from JSX using an {expression} - similar to fields in a template. The example below shows two expressions: one to set class to a randomized string, and another to calculate a number.
*/

let maybeBig = Math.random() > 0.5 ? 'big' : 'small';

let vdom2 = <p class={maybeBig}>Hello {40 + 2}!</p>;
//                  ^---JS---^       ^--JS--^

/*
If we were to render(vdom, document.body), the text "Hello 42!" would be shown.
*/
