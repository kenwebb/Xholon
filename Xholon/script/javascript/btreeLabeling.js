/**
Ken Webb
16 July 2023
Binary Tree
~/gwtspace/Xholon/Xholon/script/javascript/btreeLabeling.js

- see my notebook  16 July 2023 "Binary Trees"

Write a JavaScript program that will generate the following Binary Tree.

The rules are:
- Each node is labeled by a binary number as a String (ex: "1" "1010").
- Root node has label "1".
- left is a function that concatenates "0" to end of current node's label.
- right is a function that concatenates "1" to end of current node's label.

level
1                                 1
2                    10                            11
3             100           101             110          111
4        1000     1001   1010 1011       1100 1101   1110   1111
5
6
TODO I am unable to generate this with Xholon ???

Observations:
- a node at level n has a label with n characters
 - the node at level 1 has label "1"
 - some node at level 3 has label "101"
 - so a node knows its level because it knows its label
- the tree does not need to be complete

I can also label the trees as equivalent hex numbers.
- these are more abbreviated

               01
      02              03
  04      05      06      07
08  09  0A  0B  0C  0D  0E  0F

10 11 12 13 14 15 16 17 18 19 1A 1B 1C 1D 1E 1F

How does binary "0" and hex "00" fit into this ?

TODO 16 July 2023
- OK add parent function
- OK add xhfirst xhnext xhparent
- OK rename BT functions to: btleft btright btparent
- OK create multiple nodes and add them to a Set
- OK can always return to root using zero or more applications of btparent
- xhparent means applying btparent until some condition is met
- any node in the set should be able to reach any other node by applying some sequence of btparent btleft btright
- search: binary string
- write words as binary strings, where each letter is 8 bits (a binary string with length == 8)
 - ex: ASCII "A" == hex "41" == in "0100 0001"
 - ex: "tree" -> "01110100 01110010 01100101 01100101"
- How can we associate a node (label) with a value such as a JSON object ?
 - use a JS dictionary (a JSON tree, a JSON nested structure)
- write out a Xholon app as a set and dictionary, as described here
- become more familiar with JS Set functions, etc.
 - see my JS books
 - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
- see also WeakSet
 - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet
- be able to use multiple node sets
 - for example, with Xholon, ihSet and cshSet
  - where each node in cshSet maps to a single node in ihSet
- write a xholon function (using visit() ???)
 - that adds a BT label to each node in a Xholon tree
 - do this separately for ih and csh trees
 - should I navigate using preOrder inOrder postOrder levelOrder ???
  - these functions are availale only in Xholon Java, and NOT in the JS API
  - maybe write these directly in JS, or add to JS API
  - Xholon Java writes to console or out
  - look at JS API visit() to see if there are any options
  - I want these functions to write to an ordered array
  - I need to write in level order ?
- 

JS Set Instance methods:
add()
clear()
delete()
forEach()
has()
values()

 */

(() => {
  // standard functions
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)

  // root, initial node
  const root = "1"

  // a set where all the nodes can live together in a convenient common container
  const nodeset = new Set()
  nodeset.add(root)

  // constant values
  const LEFT  = "0"
  const RIGHT = "1"
  const UNIT  = ""

  // functions
  const identity = node => node + UNIT
  const height = node => node.length // TODO ???
  const isRoot = node => node == root
  const bin2hex = bin => parseInt(bin, 2).toString(16)
  const hex2bin = hex => parseInt(hex, 16).toString(2)

  // BT functions
  const btleft     = node => node + LEFT
  const btright    = node => node + RIGHT

  // TODO btparent  return null or node ?  root has length == 1  length == 0 is an error
  //const btparent   = node => node.length < 2 ? node : node.substring(0, node.length - 1)
  //const btparent   = node => node.length == 1 ? null : node.substring(0, node.length - 1)
  const btparent = node => node == root ? null : node.substring(0, node.length - 1)
  // instead of substring, can use slice
  const btparent2 = node => node == root ? null : node = node.slice(0, -1);

  const findRoot = node => {
    var nd = node
    while (nd != root) {
      nd = btparent(nd)
    }
    return nd
  }
  // TODO OR
  //const findRoot = node => root
  // const findRoot = node => node.subString(0, 1)

  // XH functions
  const xhfirst     = node => node + LEFT
  const xhnext    = node => node + RIGHT

  // xhparent
  const xhparent = node => {
    if (isRoot(node)) {return null}
    if (node[node.length - 1] == LEFT) {return btparent(node)}
    const lleftix = node.lastIndexOf(LEFT)
    if (lleftix == -1) {return root}
    return root + node.substring(1, lleftix+1)
  }

  // examples
  const node01 = compose(btleft, btright, btleft, btleft)(root)
  nodeset.add(node01)
  console.log(node01) // "10010"
  console.log(findRoot(node01)) // "1"

  const n = ["1", "10", "11", "100", "101", "110", "111", "1000", "1001", "1010", "1011", "1100", "1101", "1110", "1111", "10111" ]
  n.forEach(ele => console.log(xhparent(ele))); // null, 1, 1, 10, 10, 11, 1, 100, 100, 101, 10, 110, 110, 111, 1, 10

  // TODO show what is in nodeset
  console.log(nodeset)
  
  console.log(bin2hex("111"))
})()


/**
- SEE THE 19 JULY 2023 VERSION; later in this document
- try my label numbering scheme
  on Cell Model
- can't use arrayify - it only does 1 level
 */

(() => {
  const LEFT  = "0"
  const RIGHT = "1"
  const root = xh.root()
  root.label = "1"
  var str = ""
  const nodeset = new Set()
  var nodedict = {}

  const doNode = node => {
    str = str + node.name() + "|" + node.label + "\n"
    nodeset.add(node.label)
    nodedict[node.label] = node.name()
    if (node.first()) {
      node.first().label = node.label + LEFT
      doNode(node.first())
    }
    if ((node != root) && node.next()) {
      node.next().label = node.label + RIGHT
      doNode(node.next())
    }
  }

  doNode(root)

  console.log(str) // OK
  console.log(nodeset) // OK
  console.log(nodedict) // OK
})()

/*
extraCellularSpace_0                       |1
extraCellularSolution_1                    |10
glucose_2                                  |100
eukaryoticCell_3                           |101
cellMembrane_4                             |1010
cellBilayer_5                              |10100
cytoplasm_6                                |10101
cytosol_7                                  |101010
glucose_8                                  |1010100
glucose_6_Phosphate_9                      |10101001
fructose_6_Phosphate_10                    |101010011
fructose_1x6_Biphosphate_11                |1010100111
dihydroxyacetonePhosphate_12               |10101001111
glyceraldehyde_3_Phosphate_13              |101010011111
x1x3_BisphosphoGlycerate_14                |1010100111111
x3_PhosphoGlycerate_15                     |10101001111111
x2_PhosphoGlycerate_16                     |101010011111111
phosphoEnolPyruvate_17                     |1010100111111111
pyruvate_18                                |10101001111111111
hexokinase_19                              |1010101
phosphoGlucoIsomerase_20                   |10101011
phosphoFructokinase_21                     |101010111
aldolase_22                                |1010101111
triosePhosphateIsomerase_23                |10101011111
glyceraldehyde_3_phosphateDehydrogenase_24 |101010111111
phosphoGlycerokinase_25                    |1010101111111
phosphoGlyceromutase_26                    |10101011111111
enolase_27                                 |101010111111111
pyruvateKinase_28                          |1010101111111111
*/


/*  OLD
(() => {
  //const xhparent = node => node.substring(node.lastIndexOf("0"), node.length) // NO
  // first character in binary string is always "1" == root; don't delete this
  //const xhparent = node => "1" + node.substring(1, node.lastIndexOf("0")+1)
  
  const xhparent = node => {
    if (node == "1") {return null}
    if (node[node.length - 1] == "0") {return node.substring(0, node.length - 1)}
    const ix = node.lastIndexOf("0")
    if (ix == -1) {return "1"}
    return "1" + node.substring(1, ix+1)
  }
  
  const n = ["1", "10", "11", "100", "101", "110", "111", "10111" ]
  n.forEach(ele => console.log(xhparent(ele)));
})()
*/

/**
Generate a complete binary tree in Xholon.
ih: <Node/>

csh: ???
<Node>
  <Node>
    <Node/>
    <Node/>
  </Node>
  <Node>
    <Node/>
    <Node/>
  </Node>
</Node>

OR
- can I use visit() to recursively generate new nodes?  NO
 - will it immediately visit nodes that have just been generated?  YES ??? it hung-up the browser
 */

/**
 * SEE THE 19 JULY 2023 VERSION; later in this document
 * For use with xholonWorkbook "Binary Trees - experiments"  00b9d3fa30ab85a2109a1ceb0dd0f40c
 * Use this from Dev Tools
 * TODO I'm not sure exactly what results to expect
 * - BT vs XH ???
 */
(() => {
  const LEFT  = "0"
  const RIGHT = "1"
  const root = xh.root().first().first().next().next().next()
  root.role("1")
  //var str = ""
  //const nodeset = new Set()
  //var nodedict = {}

  const doNode = node => {
    //str = str + node.name() + "|" + node.label + "\n"
    //nodeset.add(node.label)
    //nodedict[node.label] = node.name()
    if (node.first()) {
      node.first().role(node.role() + LEFT)
      doNode(node.first())
    }
    if ((node != root) && node.next()) {
      node.next().role(node.role() + RIGHT)
      doNode(node.next())
    }
  }

  doNode(root)

  //console.log(str) // OK
  //console.log(nodeset) // OK
  //console.log(nodedict) // OK
})()

// SEE THE 19 JULY 2023 VERSION; later in this document
// same results
(() => {
  const LEFT  = "0"
  const RIGHT = "1"
  const root = xh.root().first().first().next().next().next()
  root.role("1")
  //var str = ""
  //const nodeset = new Set()
  //var nodedict = {}

  const doNode = node => {
    //str = str + node.name() + "|" + node.label + "\n"
    //nodeset.add(node.label)
    //nodedict[node.label] = node.name()
    if (node.btleft()) {
      node.btleft().role(node.role() + LEFT)
      doNode(node.btleft())
    }
    if ((node != root) && node.btright()) {
      node.btright().role(node.role() + RIGHT)
      doNode(node.btright())
    }
  }

  doNode(root)

  //console.log(str) // OK
  //console.log(nodeset) // OK
  //console.log(nodedict) // OK
})()

// SEE THE 19 JULY 2023 VERSION; later in this document
// also same results
(() => {
  const LEFT  = "0"
  const RIGHT = "1"
  const root = xh.root().first().first().next().next().next()
  root.role("1")
  //var str = ""
  //const nodeset = new Set()
  //var nodedict = {}

  const doNode = node => {
    //str = str + node.name() + "|" + node.label + "\n"
    //nodeset.add(node.label)
    //nodedict[node.label] = node.name()
    if (node.btleft()) {
      node.btleft().role(node.role() + LEFT)
      //doNode(node.btleft())
    }
    if ((node != root) && node.btright() && !node.btright().role()) {
      node.btright().role(node.role() + RIGHT)
      //doNode(node.btright())
    }
    if (node.btleft()) {
      //node.btleft().role(node.role() + LEFT)
      doNode(node.btleft())
    }
    if ((node != root) && node.btright()) {
      //node.btright().role(node.role() + RIGHT)
      doNode(node.btright())
    }
  }

  doNode(root)

  //console.log(str) // OK
  //console.log(nodeset) // OK
  //console.log(nodedict) // OK
})()

// TODO I can't get anything to work the way I want ???
// BUT maybe it is right; see below
// YES it is correct

/*
Node 1 root
  Node first|left 10
    Node first|left 100
      Node first|left 1000
      Node next|right 10001
    Node next|right 1001
      Node first|left 10010
      Node next|right 100101
  Node next|right 101
    Node first|left 1010
      Node first|left 10100
      Node
    Node next|right 10101
Node next|right 11
*/

/* Xholon Edit > Copy to clipboard
<Node roleName="1">
  <Node roleName="10">
    <Node roleName="100"></Node>
    <Node roleName="1001"></Node>
  </Node>
  <Node roleName="101">
    <Node roleName="1010"></Node>
    <Node roleName="10101"></Node>
  </Node>
</Node>
*/

/** Notes  18 July 2023
- organize the binary strings by length, with longest first
 - can then readily reconstruct the original binary tree
 - is this the best way, for example in an ordered structure such as an array?
 - or in a Set, in insertion order

- write a function that converts binary strings into hex strings
 - and vice versa
 - hex strings are much shorter, for efficient storage of the tree

- be able to write out the binary strings as various structures
 - Set, Array, csv, data frame, julia structure, etc.

- should be able to recreate the binary tree using any programming language or tool

- node properties can go in a JSON or similar dictionary
- example:

 */

const nodes = new Set(["1010", "10101"])

const props = {
  "1010": {
  id: 26,
  xhc: "00110",
  val: 123,
  role: "cook"
  },
  "10101": {
  id: 29,
  xhc: "0011010",
  val: 17,
  role: "worker"
  },
}

/**
A chatGPT conversation pointed out:
If you want to number the nodes in a binary tree such that each left node is odd and each right node is even, you can use the following numbering scheme:

    The root node is assigned the number 1.
    For any node with number X, its left child will have the number 2X + 1, and its right child will have the number 2X.

Here's an example binary tree with node numbering following this scheme:

markdown

                    1
                  /   \
                3       2
               / \     / \
              7   5   4   6

In this example, the root node is assigned the number 1. The left child of the root has the number 3 (21 + 1), and the right child has the number 2 (21). Similarly, each subsequent node's number is determined using the formula mentioned earlier.

Please note that this numbering scheme is not a standard convention but a specific scheme you can use if it aligns with your requirements.

KSW
As an example from my binary trees:
root  = 10110
left  = 2 * 10110     = 101100
right = 2 * 10110 + 1 = 101101

((bin) => {
  const bin2hex = bin => parseInt(bin, 2).toString(16)
  return bin2hex(bin)
})("11111010")
result: "fa"

and also:
((hex) => {
  const hex2bin = hex => parseInt(hex, 16).toString(2)
  return hex2bin(hex)
})("fa")

 */

/**
Possibly all I need to do to specify a binary tree is to list the longest binary strings.
Or better stated, the set of ultimate terminal nodes.
The tree is generated by successively removing the last 0|1 from the string
 */

// can find parent and children of binary strings using shift and multiplication

(0b1010 >> 1).toString(2)
//"101"

(0b1010 * 2).toString(2)
//"10100"
(0b1010 << 1).toString(2)
//"10100"

// slice
"101000101".slice(0, -1)
"10100010"
"101000100".slice(0, -1)
"10100010" 

// https://stackoverflow.com/questions/17204912/javascript-need-functions-to-convert-a-string-containing-binary-to-hex-then-co
// JavaScript: Need functions to convert a string containing binary to hex, then convert back to binary
// some good code

/**
Notes:
The binary or hex strings are paths that lead from root to some other node in the tree.
Each "0" or "1" in a binary string is a function that specifies first/left or next|right
The functions can be executed as a path using compose or pipe.
Example:
"1011"
compose(right,right,left)(root)
compose(next,next,first)(root)
OR
compose(1,1,0)(1)
pipe(0,1,1)(1)

If you can get from 1 to 10 and from 10 to 1011,
then you can get from 1 to 101 or 1011.

TODO
Write a function that finds all external nodes.
- an external node has no left/first or right/next children
- maybe use visit() to find these in Xholon
- could also find external nodes using the binary string representation
 - a string 1001 is external if there is no string 10010 and no string 10011
- see: https://gist.github.com/kenwebb/00b9d3fa30ab85a2109a1ceb0dd0f40c

Investigate Gödel numbering
- is this what I'm doing ?
- see Gödel, Escher, Bach

Write a function to find the most immediate common ancestor of 2 nodes
- for example, for 1010111 and 10100001100 this would be 1010

Pride and Prejudice
- in my Xholon PnP, only a few things/peple move
 - each has its own deterministic actions across time/space
  - sequence/composition of actions

A link is just a path thru the tree
- it goes up the tree and then down
 - ex: Xholon XPath
- a direct link (with ports, pointers) is just an optional shortcut

 */


/**
 * 19 July 2023
 * For use with xholonWorkbook "Binary Trees - experiments"  00b9d3fa30ab85a2109a1ceb0dd0f40c
 * Use this from Dev Tools
 * new feature - collect externals
 */
(() => {
  const LEFT  = "0"
  const RIGHT = "1"
  const root = xh.root().first().first().next().next().next()
  root.role("1")
  var str = ""
  const nodeset = new Set()
  var nodedict = {}
  var externals = []

  const doNode = node => {
    str = str + node.name() + "|" + node.role() + "\n"
    nodeset.add(node.role())
    nodedict[node.role()] = node.name()
    if (node.first()) {
      node.first().role(node.role() + LEFT)
      doNode(node.first())
    }
    if ((node != root) && node.next()) {
      node.next().role(node.role() + RIGHT)
      doNode(node.next())
    }
    if (!node.first() && !node.next()) {
      externals.push(node.role());
    }
  }

  doNode(root)

  console.log(str) // OK
  console.log(nodeset) // OK
  console.log(nodedict) // OK
  console.log(externals) // OK
  console.log(`nodeset: ${nodeset.size} externals: ${externals.length}`)
})()

/**
TODO
see the .mm files for generated Mind Maps
see my 19 July 2023 notes on a sheet of paper
try this code with some of my existing igger and other models:
 - Cinderella OK
 - Pride and Prejudice  OK
 - Life, Universe, ...
 - Island Game  NO I can't find the proper root ???
 - Bestiary  NO
 - what are the minimal binary string sets for these?

 */


/**
20 July 2023
Using role() can be a problem with some models.
Instead, I could use text();
 node.text();
 node.text("101010");
Can get a name that will consist of just the text:
 name("^^^^^T")

 */

(() => {
  const LEFT  = "0"
  const RIGHT = "1"
  const root = xh.root()
  root.text("1")
  var str = ""
  const nodeset = new Set()
  var nodedict = {}
  var externals = []

  const doNode = node => {
    str = str + node.name() + "|" + node.text() + "\n"
    nodeset.add(node.text())
    nodedict[node.text()] = node.name()
    if (node.first()) {
      node.first().text(node.text() + LEFT)
      doNode(node.first())
    }
    if ((node != root) && node.next()) {
      node.next().text(node.text() + RIGHT)
      doNode(node.next())
    }
    if (!node.first() && !node.next()) {
      externals.push(node.text());
    }
  }

  doNode(root)

  console.log(str) // OK
  console.log(nodeset) // OK
  console.log(nodedict) // OK
  console.log(externals) // OK
  console.log(`nodeset: ${nodeset.size} externals: ${externals.length}`)
})()
/* TODO
- some nodes can't use text() : animate, avatar
- nodes based on org.primordion.xholon.app.Chameleon.XhChameleon can set/get textval
- maybe direcly set and get node.textval ?
*/


// this works
(() => {
  const LEFT  = "0"
  const RIGHT = "1"
  const CSHROOT = "1"
  const IHROOT = "0"
  const ROOT = CSHROOT
  //const root = xh.root()
  //const ihroot = xh.root().xhc().parent(); // XholonClass
  const root = ROOT == CSHROOT ? xh.root() : xh.root().xhc().parent()
  var str = ""
  const nodeset = new Set()
  var nodedict = {}
  var externals = []
  
  // using role() functions - this works
  //const setText = (node, str) => node.role(str)
  //const getText = node => node.role()
  
  // using text() functions - this works
  const setText = (node, str) => node.text(str)
  const getText = node => node.text()
  
  // using textval functions - this works
  //const setText = (node, str) => node.textval = str
  //const getText = node => node.textval

  setText(root, CSHROOT)

  const doNode = node => {
    str = str + node.name() + "|" + getText(node) + "\n"
    nodeset.add(getText(node))
    nodedict[getText(node)] = node.name()
    if (node.first()) {
      setText(node.first(), getText(node) + LEFT)
      doNode(node.first())
    }
    if ((node != root) && node.next()) {
      setText(node.next(), getText(node) + RIGHT)
      doNode(node.next())
    }
    if (!node.first() && !node.next()) {
      externals.push(getText(node));
    }
  }

  doNode(root)

  console.log(str) // OK
  console.log(nodeset) // OK
  console.log(nodedict) // OK
  console.log(externals) // OK
  console.log(`nodeset: ${nodeset.size} externals: ${externals.length}`)
})()

/**
Xholon.java has these methods:
@Override
	public native IXholon subtree(String stName) / *-{
		if (stName && this["subtrees"] && this["subtrees"][stName]) {
			return this["subtrees"][stName];
		}
		return null;
	}-* /;
	
	@Override
	public void buildBinaryTreePaths(String str) {
		this.setBinaryTreePath(str);
		IXholon leftNode = this.getFirstChild();
		if (leftNode != null) {
			leftNode.buildBinaryTreePaths(str + "1");
		}
		IXholon rightNode = this.getNextSibling();
		if (rightNode != null) {
			rightNode.buildBinaryTreePaths(str + "0");
		}
	}
	
	@Override
	public native void setBinaryTreePath(String str) / *-{
		this["btpathbinary"] = str;
	}-* /;
	
	@Override
	public native String getBinaryTreePath(int base) / *-{
		var btpathstr = this["btpathbinary"];
		if (typeof btpathstr == "undefined") {return null;}
		if (btpathstr == "") {return "";}
		// var hexa = parseInt(number, 2).toString(16).toUpperCase();
		switch (base) {
		case 2:  return btpathstr;
		case 10: return Number("0b" + btpathstr).toString(10); // might return "NaN"
		case 16: return Number("0b" + btpathstr).toString(16); // might return "NaN"
		default: return null;
		}
	}-* /;
	
	@Override
	public IXholon getBinaryTreeParent() {
		IXholon previousSibling = this.getPreviousSibling();
		if (previousSibling == null) {
			return parentNode;
		}
		else {
			return previousSibling;
		}
	}
	
	@Override
	public IXholon getBinaryTreeLeft() {
		return firstChild;
	}
	
	@Override
	public IXholon getBinaryTreeRight() {
		return nextSibling;
	}
	
 */

/**
TODO
For a given model:
- Set of types
- Set of nodes
- Set of functions from input types to output types
 - use Hinley-Milner notation
- Dictionary mapping elements of the sets to each other, and to real names and processes

 */


/**
21 July 2023

Getting a cup of coffee - with Binary Tree focus
Regenerate the CSH structure using just the externals array:
[
  "100001",
  "100010",
  "1000110"
]
 */

(() => {
  const externalsSet = new Set(["100001", "100010", "1000110"])
  console.log(externalsSet[0])
  
  const root = {}
  
  const buildFromBinaryPath = str => {
    var node = root
    for (var i = 0; i < str.length; i++) {
      const bit = str[i]
      switch (bit) {
      case "0":
        if (!node.left) {node.left = {}}
        node = node.left
        break
      case "1":
        if (!node.right) {node.right = {}}
        node = node.right
        break
      default:
        break
      }
    }
  }
  
  // example
  externalsSet.forEach((str) => {
    buildFromBinaryPath(str)
  });
  
  console.log(root)
  console.log(JSON.stringify(root, true, 2))
})()

// result:  (I think this is correct
/*
{
  "right": {
    "left": {
      "left": {
        "left": {
          "left": {
            "right": {}
          },
          "right": {
            "left": {},
            "right": {
              "left": {}
            }
          }
        }
      }
    }
  }
}
*/
/**
TODO
- OK generate the JSON directly from the entire node Set
- generate XML instead of JSON; ex: <Node roleName="1000110">
 */

// XML
// I can't do this directly, if I just use an XML string
// maybe gen the Javascript Object, and then get the XML from that

(() => {
  const externalsSet = new Set(["100001", "100010", "1000110"])
  console.log(externalsSet[0])
  
  const root = {roleName: "1"}
  
  const buildFromBinaryPath = str => {
    var node = root
    for (var i = 1; i < str.length; i++) {
      const bit = str[i]
      switch (bit) {
      case "0":
        if (!node.left) {node.left = {roleName: node.roleName + "0"}}
        node = node.left
        break
      case "1":
        if (!node.right) {node.right = {roleName: node.roleName + "1"}}
        node = node.right
        break
      default:
        break
      }
    }
  }
  
  var xmlstr = ""
  
  // this is incorrect
  /* NO const jso2xml = obj => {
    xmlstr += `<Node roleName="${obj.roleName}">`
    if (obj.left) {
      jso2xml(obj.left)
    }
    if (obj.right) {
      jso2xml(obj.right)
    }
    xmlstr += "</Node>"
  }*/
  
  // NO
  const jso2xml = obj => {
    if (obj.left) {
      xmlstr += `<Node roleName="${obj.roleName}">`
      jso2xml(obj.left)
      xmlstr += "</Node>"
    }
    if (obj.right) {
      xmlstr += `<Node roleName="${obj.roleName}"/>`
      jso2xml(obj.right)
    }
  }
  
  // example
  externalsSet.forEach((str) => {
    buildFromBinaryPath(str)
  });
  
  console.log(root)
  console.log(JSON.stringify(root, true, 2))
  
  jso2xml(root)
  console.log(xmlstr)
  // TODO this is NOT quite correct; left vs right ?
})()

/*
"100001", "100010", "1000110"
{"roleName": 1,
  "left": {"roleName": 0,
    "left": {"roleName": 0,
      "left": {"roleName": 0,
        "left": {"roleName": 0,
          "right": {"roleName": 1
          }
        },
        "right": {"roleName": 1,
          "left": {"roleName": 0
          },
          "right": {"roleName": 1,
            "left": {"roleName": 0
            }
          }
        }
      }
    }
  }
}
*/

/*
{"roleName": "1",
  "left": {"roleName": "10",
    "left": {"roleName": "100",
      "left": {"roleName": "1000",
        "left": {"roleName": "10000",
          "right": {"roleName": "100001"}
        },
        "right": {"roleName": "10001",
          "left": {"roleName": "100010"},
          "right": {"roleName": "100011",
            "left": {"roleName": "1000110"}
          }
        }
      }
    }
  }
}
*/

<right><left><left><left><left><right></right><right><left></left><right><left></left></right></right></left></left></left></left></right>

// https://www.freeformatter.com/json-to-xml-converter.html#before-output
/*
<?xml version="1.0" encoding="UTF-8"?>
<root>
  <left>
    <left>
      <left>
        <left>
          <right>
            <roleName>1</roleName>
          </right>
          <roleName>0</roleName>
        </left>
        <right>
          <left>
            <roleName>0</roleName>
          </left>
          <right>
            <left>
              <roleName>0</roleName>
            </left>
            <roleName>1</roleName>
          </right>
          <roleName>1</roleName>
        </right>
        <roleName>0</roleName>
      </left>
      <roleName>0</roleName>
    </left>
    <roleName>0</roleName>
  </left>
  <roleName>1</roleName>
</root>
*/
