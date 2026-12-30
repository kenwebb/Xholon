/** xpath
 Ken Webb, 15 April 2023
 https://developer.mozilla.org/en-US/docs/Web/XPath/Introduction_to_using_XPath_in_JavaScript
 https://developer.mozilla.org/en-US/docs/Web/API/XPathResult
 https://developer.mozilla.org/en-US/docs/Web/API/XPathResult/resultType
 https://developer.mozilla.org/en-US/docs/Web/API/XPathResult/iterateNext
 */

// example in Dev Tools
(() => {
const paragraphCount = document.evaluate(
  "count(//div)",
  document,
  null,
  XPathResult.ANY_TYPE,
  null
);

console.log(
  `This document contains ${paragraphCount.numberValue} paragraph elements.`
);

})()
// This document contains 1657 paragraph elements.

// another example
(() => {
  const result = document.evaluate(
    "//div",
    document,
    null,
    XPathResult.ANY_TYPE,
    null
  );

  console.log(
    //`This document contains ${paragraphCount.numberValue} paragraph elements.`
    result.resultType
  );
  
  let node = null;
  const tagNames = [];
  while (node = result.iterateNext()) {
    tagNames.push(node.localName);
  }
  console.log(tagNames[0]);
})()

// 
(() => {
  const result = document.evaluate(
    "//div",
    document,
    null,
    XPathResult.ANY_TYPE,
    null
  );

  console.log(
    //`This document contains ${paragraphCount.numberValue} paragraph elements.`
    result.resultType
  );
  
  let node = null;
  const tagNames = [];
  while (node = result.iterateNext()) {
    tagNames.push(node); //.localName);
  }
  console.log(tagNames[1]);
})()

//
(() => {
  const result = document.evaluate(
    "//div",
    document,
    null,
    XPathResult.ANY_TYPE,
    null
  );

  console.log(
    //`This document contains ${paragraphCount.numberValue} paragraph elements.`
    result.resultType
  );
  
  let node = null;
  const tagNames = [];
  while (node = result.iterateNext()) {
    if (node.className == "gwt-TreeItem") {
      //tagNames.push(node.className + " " + node.innerText); //.localName);
      tagNames.push(node.innerText);
    }
  }
  console.log(tagNames);
})()

// https://stackoverflow.com/questions/14340894/create-xml-in-javascript#34047092
/*
JavaScript handles XML with 'XML DOM objects'. You can obtain such an object in three ways:

1. Creating a new XML DOM object

var xmlDoc = document.implementation.createDocument(null, "books");

The first argument can contain the namespace URI of the document to be created, if the document belongs to one.

Source: https://developer.mozilla.org/en-US/docs/Web/API/DOMImplementation/createDocument

2. Fetching an XML file with XMLHttpRequest

var xhttp = new XMLHttpRequest();
xhttp.onreadystatechange = function() {
if (xhttp.readyState == 4 && xhttp.status == 200) {

    var xmlDoc = xhttp.responseXML; //important to use responseXML here
}
xhttp.open("GET", "books.xml", true);
xhttp.send();

3. Parsing a string containing serialized XML

var xmlString = "<root></root>";
var parser = new DOMParser();
var xmlDoc = parser.parseFromString(xmlString, "text/xml"); //important to use "text/xml"

When you have obtained an XML DOM object, you can use methods to manipulate it like

var node = xmlDoc.createElement("heyHo");
var elements = xmlDoc.getElementsByTagName("root");
elements[0].appendChild(node);

For a full reference, see http://www.w3schools.com/xml/dom_intro.asp

Note: It is important, that you don't use the methods provided by the document namespace, i. e.

var node = document.createElement("Item");

This will create HTML nodes instead of XML nodes and will result in a node with lower-case tag names. XML tag names are case-sensitive in contrast to HTML tag names.

You can serialize XML DOM objects like this:

var serializer = new XMLSerializer();
var xmlString = serializer.serializeToString(xmlDoc);

*/

// 1. Creating a new XML DOM object
(() => {
  const xmlDoc = document.implementation.createDocument(null, "books");
  console.log(xmlDoc);
})()
// OK

// 3. Parsing a string containing serialized XML
(() => {
  const xmlString = "<root></root>";
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "text/xml"); //important to use "text/xml"
  console.log(xmlDoc);
})()

((xmlString) => {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "text/xml"); //important to use "text/xml"
  console.log(xmlDoc);
})(`
<HelloWorldSystem State="0">
  <Annotation>Hello and World cooperate to create Hello World!</Annotation>
  <Hello>
    <port name="port" index="0" connector="#xpointer(//World[@id='3'])"></port>
  </Hello>
  <World>
    <port name="port" index="0" connector="#xpointer(//Hello[@id='2'])"></port>
  </World>
</HelloWorldSystem>
`)

