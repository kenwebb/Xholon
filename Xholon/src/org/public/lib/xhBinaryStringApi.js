/**
This library provides a functional Binary String programming interface (API) for use in Xholon apps.
xhBinaryStringApi.js
Ken Webb  August 9, 2023
MIT License, Copyright (C) 2023 Ken Webb
 
I could test with:
 http://127.0.0.1:8080/war/Xholon.html?app=HelloWorld&gui=clsc&jslib=xhBinaryStringApi
 and Firefox Dev Tools

TODO
 - how is movement different from appending, with binary strings?
 - think about how my Avatar would function within a Set of binary strings?
  - what about multiple avatars moving thru the same Binary String space?
 - look at research/libraries that process binary strings
 - be able to bind the xhbs functions to some other object such as an Avatar ava

Avatars
- if an avatar is hidden, then it won't be part of any binary string
 - but then it can't be directly discovered y other avatars ?
- an Avatar knows where it's located thru its contextNode binary string
 - it updates this as it moves around
 - typically, if it's embedded with the Set of binary strings, this is its parent
- when an Avatar moves, its identity gets updated ?

Planet Earth - Human Places
- a new Xholon Workbook  865511b800e1f0f450f0c1e6eb6dba85
- a simple nested structure/world that a xhbs avatar can move around in
- have it or xhbs generate a JSO
 */

if (typeof xh == "undefined") {
  xh = {};
}

if (typeof xhbs == "undefined") {
  xhbs = {};
}

(() => {
const LEFT  = "0";
const RIGHT = "1";
const CSHROOT = "1"; // Nodes
const IHROOT  = "0"; // Types
const UNIT = ""; // any binary string can e concatenated with this to get itself

// TODO parent = shorten
// TODO what happens if bstr = ""
// parent :: String -> String
xhbs.parent = bstr => bstr.slice(0, -1) //node.parent()
// ex: xhbs.parent(bstr)
// also
xhbs.shorten = bstr => bstr.slice(0, -1)

// first :: String -> String
xhbs.first = bstr => bstr + LEFT //node.first()
// ex: xhbs.first(bstr)
xhbs.lengthenL = bstr => bstr + LEFT

// next :: String -> String
xhbs.next = bstr => bstr + RIGHT //node.next()
// ex: xhbs.next(bstr);
xhbs.lengthenR = bstr => bstr + RIGHT

// prev :: String -> String
xhbs.prev = bstr => bstr.slice(0, -1) //node.prev()
// ex: xhbs.prev(bstr);

// appendI :: String -> String -> String  IMPURE
// content can begin with either "0" or "1" making it equivalent to Xholon node.append() or Xholon node.after()
// this function could be used to add a new subtree = new substring
// content might be a single node ("0" or "1"), or a single generating string, or a generating set/array of strings
xhbs.appendI = container => content => container + content

// identity :: String -> String
xhbs.identity = bstr => bstr
// ex: xhbs.identity(xhbs.root());

// name :: String -> String
// by default, the name is just the binary string
xhbs.name = bstr => bstr
// ex: xhbs.name(xhbs.root());

// root :: () -> IXholon
xhbs.root = () => CSHROOT
// ex: xhbs.root();

// compose
xhbs.compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
// ex: xhbs.compose(xhbs.name, xhbs.first, xhbs.root)() // "Alice:hello_2"
// ex: with (xhbs) {compose(name, first, root)()} // "Alice:hello_2"

// pipe
xhbs.pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)
// ex: xhbs.pipe(root, first, name)() // "Alice:hello_2"

// JSO template
// ============
xhbs.jsoTemplate = () => ({
  "model": "",    // optional name of the Xholon model (ex: "Hello World")
  "datetime": "", // optional date and time
  "timestep": "", // optional Xholon timestep
  "comments": "", // optional comments
  "nleaves": [],  // generating set containing Node leaf nodes/strings
  "tleaves": [],  // generating set containing Type leaf nodes/strings
  "nprops": {},   // Node properties
  "tprops": {}    // Type properties
})

// utilities
// =========

xhbs.util = {}

// explode a generating set (ex: jso.nleaves) into a complete set
// I am not sure if this is actually necessary ? maybe only in some cases ?
xhbs.util.explode = gset => {
  // TODO
  const aset = new Set()
  return aset
}

// implode a complete set into a typically smaller generating set
// do the opposite of explode
xhbs.util.implode = aset => {
  // TODO
  const gset = new Set()
  return gset
}

/*
Generate a JSO from the current Xholon workbook app
see: files in futureXholon folder
*/
xhbs.util.fromXholon = () => {
  const jso = {
  "todo": "Drag into Xholon app the main content of ~/gwtspace/Xholon/futureXholon/buildFutureXholonJSON.js. Will write object using console.log"
  }
  // TODO ???
  return jso
}

// tests
// =====

// test1 :: Set -> null
xhbs.test1 = bstr => {
  console.log(bstr);
  console.log(xhbs.parent(bstr));
}

// test2 :: Set -> null
xhbs.test2 = aset => {
  console.log(aset);
}

// test3 :: () -> Object
xhbs.test3 = () => {
  const jso = xhbs.jsoTemplate();
  jso.model = "Voyage to Mars";
  jso.datetime = Date();
  jso.timestep = "0";
  jso.comments = "This is an example of a simple but complete Xholon Binary String application.";
  jso.nleaves = ["101"];
  jso.tleaves = ["00100111","00101101","0010111110111","0010111111","001111"];
  jso.nprops = {
    "1": {
      "type": "0011"
    },
    "10": {
      "type": "00111",
      "ports": {
        "0": "101"
      }
    },
    "101": {
      "type": "001111",
      "ports": {
        "0": "10"
      }
    }
  };
  jso.tprops = {
    "0": {
      "name": "XholonClass"
    },
    "00": {
      "name": "XholonMechanism"
    },
    "000": {
      "name": "XhMechanisms"
    },
    "0001": {
      "name": "XholonMechanisms"
    },
    "00011": {
      "name": "UserMechanisms"
    },
    "000111": {
      "name": "UserMechanism"
    },
    "0001111": {
      "name": "Annotation"
    },
    "00011111": {
      "name": "Attribute"
    },
    "0010111111": {
      "name": "TextTree"
    },
    "0011": {
      "name": "HelloWorldSystem"
    },
    "00111": {
      "name": "Hello"
    },
    "001111": {
      "name": "World"
    }
  };
  return jso;
}

xhbs.test4 = () => xhbs.compose(xhbs.name, xhbs.first, xhbs.root)()

xhbs.test5 = () => {
  const json = `{
 "model": "Planet Earth - Human Places",
 "datetime": "Wed Aug 09 2023 14:35:22 GMT-0400 (GMT-04:00)",
 "timestep": "1",
 "nleaves": [
  "1000000",
  "10001000",
  "100011000",
  "1000111000",
  "10001111000",
  "100011110100",
  "100011111000",
  "1000111110100",
  "1000111111000",
  "10001111110100",
  "101"
 ],
 "tleaves": [
  "00111111111"
 ],
 "nprops": {
  "1": {
   "type": "0011"
  },
  "10": {
   "type": "001111"
  },
  "100": {
   "type": "0011111",
   "role": "Earth"
  },
  "101": {
   "val": -1
  },
  "1000": {
   "type": "00111111",
   "role": "Africa"
  },
  "10000": {
   "type": "001111111",
   "role": "Egypt"
  },
  "10001": {
   "type": "00111111",
   "role": "Antarctica"
  },
  "100000": {
   "type": "0011111111",
   "role": "Eeee"
  },
  "100010": {
   "type": "001111111",
   "role": "Incognita"
  },
  "100011": {
   "type": "00111111",
   "role": "Asia"
  },
  "1000000": {
   "type": "00111111111",
   "role": "Cairo"
  },
  "1000100": {
   "type": "0011111111",
   "role": "Ice Shelf"
  },
  "1000110": {
   "type": "001111111",
   "role": "Nepal"
  },
  "1000111": {
   "type": "00111111",
   "role": "Australia"
  },
  "10001000": {
   "type": "00111111111",
   "role": "Brrrr"
  },
  "10001100": {
   "type": "0011111111",
   "role": "Axxxx"
  },
  "10001110": {
   "type": "001111111",
   "role": "Australia"
  },
  "10001111": {
   "type": "00111111",
   "role": "Europe"
  },
  "100011000": {
   "type": "00111111111",
   "role": "Kathmandu"
  },
  "100011100": {
   "type": "0011111111",
   "role": "Www"
  },
  "100011110": {
   "type": "001111111",
   "role": "Slovenia"
  },
  "100011111": {
   "type": "00111111",
   "role": "North America"
  },
  "1000111000": {
   "type": "00111111111",
   "role": "Perth"
  },
  "1000111100": {
   "type": "0011111111",
   "role": "Sss"
  },
  "1000111101": {
   "type": "001111111",
   "role": "Germany"
  },
  "1000111110": {
   "type": "001111111",
   "role": "Canada"
  },
  "1000111111": {
   "type": "00111111",
   "role": "South America"
  },
  "10001111000": {
   "type": "00111111111",
   "role": "Ljubliana"
  },
  "10001111010": {
   "type": "0011111111",
   "role": "Gggg"
  },
  "100011110100": {
   "type": "00111111111",
   "role": "Berlin"
  },
  "10001111100": {
   "type": "0011111111",
   "role": "Ontario"
  },
  "100011111000": {
   "type": "00111111111",
   "role": "Ottawa"
  },
  "10001111101": {
   "type": "001111111",
   "role": "USA"
  },
  "100011111010": {
   "type": "0011111111",
   "role": "Connecticut"
  },
  "1000111110100": {
   "type": "00111111111",
   "role": "Greenwich"
  },
  "10001111110": {
   "type": "001111111",
   "role": "Ecuador"
  },
  "100011111100": {
   "type": "0011111111",
   "role": "Aaa"
  },
  "1000111111000": {
   "type": "00111111111",
   "role": "Quenca"
  },
  "100011111101": {
   "type": "001111111",
   "role": "Peru"
  },
  "1000111111010": {
   "type": "0011111111",
   "role": "Aaa"
  },
  "10001111110100": {
   "type": "00111111111",
   "role": "Lima"
  }
 },
 "tprops": {
  "0": {
   "name": "XholonClass"
  },
  "0011": {
   "name": "Chameleon"
  },
  "001111": {
   "name": "PhysicalSystem"
  },
  "0011111": {
   "name": "Planet"
  },
  "00111111": {
   "name": "Continent"
  },
  "001111111": {
   "name": "Country"
  },
  "0011111111": {
   "name": "Province"
  },
  "00111111111": {
   "name": "City"
  },
  "000111111": {
   "name": "Avatar"
  }
 }
}`;
const jso = JSON.parse(json);

const name = bstr => {
  const node = jso.nprops[bstr];
  const role = node.role;
  console.log(role);
  const xhc = node.type;
  const tname = jso.tprops[xhc].name;
  const tnamelcase = tname.substring(0,1).toLowerCase() + tname.slice(1);
  console.log(tnamelcase);
  return `${role}:${tnamelcase}_${bstr}`; // Ottawa:city_100011111000
}

const avaa = xhbs;
console.log(avaa.root());
console.log(jso.model);

const ancestors = [];
avaa.contextNode = "100011111000";
while (avaa.contextNode) { // TODO it should NOT record sibling links
  ancestors.push(`{${avaa.contextNode}: ${name(avaa.contextNode)}`);
  avaa.contextNode = ava.parent(avaa.contextNode);
}
//console.log(name(avaa.contextNode));
return ancestors;

} // end of test5()

})()

console.log(xhbs);

// Avatar
var ava = xhbs;
console.log(ava.next("1")); // 11
console.log(ava.compose(ava.first,ava.next,ava.first)("1")); // 1010

xhbs.test1("101011");
xhbs.test2(new Set(["1", "10", "101"]));

var jso = xhbs.test3();
console.log(jso);
console.log(JSON.stringify(jso, null, 2));

console.log(xhbs.test4()); // 10

const myancestry = xhbs.test5();
console.log(`myancestry ${myancestry}`);
console.log(`Avatar avaa started at ${myancestry[0]}`);

console.log("The End");

/* results
myancestry
{100011111000: Ottawa:city_100011111000,
{10001111100: Ontario:province_10001111100,
{1000111110: Canada:country_1000111110,
{100011111: North America:continent_100011111,
{10001111: Europe:continent_10001111,
{1000111: Australia:continent_1000111,
{100011: Asia:continent_100011,
{10001: Antarctica:continent_10001,
{1000: Africa:continent_1000,
{100: Earth:planet_100,
{10: undefined:physicalSystem_10,
{1: undefined:chameleon_1
*/
// find all ancestors
// a function to locate a node's XML/Xholon parent
// TODO make this generic that works for any binary string
//  - have it find just the current node's parent
var str = "100011111000";
var keepers = [];

while (str.slice(-1) == "0") {
  keepers.push(str);
  str = str.slice(0, -1);
}
keepers.push(str); // keep the last sibling

// ignore "1"s
while (str.slice(-1) == "1") {
  str = str.slice(0, -1);
}
str = str.slice(0, -1); // ignore the first sibling

// keep everything else
while (str != "") {
  keepers.push(str);
  str = str.slice(0, -1);
}

keepers = keepers.reverse();
console.log(keepers);

// [ "1", "10", "100", "100011111", "1000111110", "10001111100", "100011111000" ]


