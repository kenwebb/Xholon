"use strict";
// nested JSO or JSON to [Object]
(
/** @param title {string} */
(title) => {
    console.log(title);
    const JSO = { one: "Un", two: "Deux", three: "Trois", four: "Quatre" };
    const ARR = [JSO, JSO.one, JSO.two, JSO.three, JSO.four];
    console.log(JSO.three);
    console.log(ARR[3]);
    const JSONN = JSON.stringify(JSO);
    console.log(JSONN);
    const PATH = ["three", "four"];
    /** OK in tsc
     * @type {(obj: Object.<string, string>, item: string) => string}
     */
    const move = (obj, item) => obj[item];
    console.log(move(JSO, "two"));
    /**
     * THIS FUNCTION JUST DOES NOT WORK, I will not fix it for now
     * @type {(obj: Object, path: string[]) => string}
     */
    //const query = (obj, path) => path.reduce(move(JSO, "two"), obj); // TODO fix tsc error
    //console.log("about to call query() ...");
    //console.log(query(JSO, PATH));
})("nested JSO or JSON to [Object]");
/* THIS WORKS, so javascript code itself is OK
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/jsdoc02$ node basics01_small.ts.js
nested JSO or JSON to [Object]
Trois
Trois
{"one":"Un","two":"Deux","three":"Trois","four":"Quatre"}
*/
