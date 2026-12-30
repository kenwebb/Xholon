/*
  Jen - Rabbits
  Work in progress sample rabbit model
  from Jen email, 07 Feb 2021
  
  Jen's original specification:
  ----------------------------
...
Inheritance_Hierarchy
	Object
    ...
		Entity
			Rabbit
				Red-Rabbit
				Blue-Rabbit
...

Properties
  ...
	Red-Rabbit
		energy_level
		position
		goal-adopted
		color
		shape
	Blue-Rabbit
		energy_level
		position
		goal-adopted
		color
		shape
...

Composite_Structure_Hierarchy
		...
		Environment
			Sea
				Island
					Red-Rabbit x 10
						GoalStack
							Goal
					Blue-Rabbit x 10
						GoalStack
							Goal
...

NOTES:
 - JavaScript names cannot include dashes (-), but underscores (_) are OK; or use CamelCase
  - ex: "Red-Rabbit" could be "Red_Rabbit" or "RedRabbit"
*/

(() => {
  const PROPERY_TABLE = `RedRabbit 10
energy_level position goal_adopted color shape
10  13 3 red circle
20  13 3 orange circle
30  13 3 yellow circle
40  13 3 yellow circle
50  13 3 green circle
60  13 3 green square
70  13 3 blue square
80  13 3 cyan square
90  13 3 purple square
100 13 3 indigo triangle`
  
  const LINE_SEP = "\n"
  const COLUMN_SEP = " "
  const XH_FOREST = "_-."
  const LINES = PROPERY_TABLE.split(LINE_SEP)
  console.log(LINES)
  const [NODE_XHC_NAME, MULTIPLICITY] = LINES[0].split(COLUMN_SEP)
  console.log(NODE_XHC_NAME, MULTIPLICITY)
  const XH_FOREST_NAME = XH_FOREST.concat(NODE_XHC_NAME) // ex: "_-.RedRabbit"
  const COLUMN_NAMES = LINES[1].split(COLUMN_SEP)
  console.log(COLUMN_NAMES)
  const COLUMN_COUNT = COLUMN_NAMES.length
  
  // ex: <RedRabbit energy_level="10" ... />
  const parserow = row => {
    console.log(row)
    const COLUMNS = row.split(/\s+/g)
    const nodestr = `<${NODE_XHC_NAME} ${COLUMN_NAMES[0]}="${COLUMNS[0]}" ${COLUMN_NAMES[1]}="${COLUMNS[1]}" />`
    // TODO write a function that completely handles and returns one column
    console.log(nodestr);
    return nodestr
  }
  
  LINES.slice(2).map((row) => parserow(row))
})()


// [string] x [lines] -> pairs
// [names] => [lines] => name,value pairs (as XML attributes)
// like a Math product of two sets, as in Linear Algebra?
// this works
(() => {
  const NODE_NAME = "RedRabbit"
  const NAMES = "ONE,TWO,THREE".split(",") // 1 x 3
  const VALUES = ["one,two,three", "un,deux,trois", "uno,dos,tres", "eins,zwei,drei"].map(item => item.split(",")) // 3 x 4
  const XH_FOREST = "_-."
  console.log(NAMES)
  console.log(VALUES)
  //const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
  
  // 4 nodes with 3 attributes on each node
  const _makeNodeStrings = (nodename, names) => rows => rows.map(row => `  <${nodename} `.concat(row.map((item, index) => `${names[index]}="${item}"`).join(" ").concat(" />"))).join("\n")
  const makeNodeStrings = _makeNodeStrings(NODE_NAME, NAMES)
  const makeStart = () => `<${XH_FOREST}${NODE_NAME}>\n`
  const makeEnd = () => `\n</${XH_FOREST}${NODE_NAME}>\n`
  const NODE_STRINGS = makeStart().concat(makeNodeStrings(VALUES)).concat(makeEnd())
  console.log(NODE_STRINGS)
})()
/* results
<_-.RedRabbit>
  <RedRabbit ONE="one" TWO="two" THREE="three" />
  <RedRabbit ONE="un" TWO="deux" THREE="trois" />
  <RedRabbit ONE="uno" TWO="dos" THREE="tres" />
  <RedRabbit ONE="eins" TWO="zwei" THREE="drei" />
</_-.RedRabbit>
*/

(() => {
  const PROPERY_TABLE = `RedRabbit,10
energy_level,position,goal_adopted,color,shape
10,13,3,red,circle
20,13,3,orange,circle
30,13,3,yellow,circle
40,13,3,yellow,circle
50,13,3,green,circle
60,13,3,green,square
70,13,3,blue,square
80,13,3,cyan,square
90,13,3,purple,square
100,13,3,indigo,triangle`
  
  const LINE_SEP = "\n"
  const COLUMN_SEP = ","
  const XH_FOREST = "_-."
  const LINES = PROPERY_TABLE.split(LINE_SEP)
  const [NODE_NAME, MULTIPLICITY] = LINES[0].split(COLUMN_SEP)
  const NAMES = LINES[1].split(COLUMN_SEP)
  const VALUES = LINES.slice(2).map(item => item.split(COLUMN_SEP))
  const _makeNodeStrings = (nodename, names) => rows => rows.map(row => `  <${nodename} `.concat(row.map((item, index) => `${names[index]}="${item}"`).join(" ").concat(" />"))).join(LINE_SEP)
  const makeNodeStrings = _makeNodeStrings(NODE_NAME, NAMES)
  const makeStart = () => `<${XH_FOREST}${NODE_NAME}>${LINE_SEP}`
  const makeEnd = () => `${LINE_SEP}</${XH_FOREST}${NODE_NAME}>${LINE_SEP}`
  const NODE_STRINGS = makeStart().concat(makeNodeStrings(VALUES)).concat(makeEnd())
  console.log(NODE_STRINGS)
})()
/* result
<_-.RedRabbit>
  <RedRabbit energy_level="10" position="13" goal_adopted="3" color="red" shape="circle" />
  <RedRabbit energy_level="20" position="13" goal_adopted="3" color="orange" shape="circle" />
  <RedRabbit energy_level="30" position="13" goal_adopted="3" color="yellow" shape="circle" />
  <RedRabbit energy_level="40" position="13" goal_adopted="3" color="yellow" shape="circle" />
  <RedRabbit energy_level="50" position="13" goal_adopted="3" color="green" shape="circle" />
  <RedRabbit energy_level="60" position="13" goal_adopted="3" color="green" shape="square" />
  <RedRabbit energy_level="70" position="13" goal_adopted="3" color="blue" shape="square" />
  <RedRabbit energy_level="80" position="13" goal_adopted="3" color="cyan" shape="square" />
  <RedRabbit energy_level="90" position="13" goal_adopted="3" color="purple" shape="square" />
  <RedRabbit energy_level="100" position="13" goal_adopted="3" color="indigo" shape="triangle" />
</_-.RedRabbit>

contents of one RedRabbit node after dragging the whole subtree into a Xholon app:
"$": Array [ <1 empty slot> ]
​"$H": 1591
​bc: 60
​cc: Object { bc: 61, energy_level: "30", position: "13", … }
​color: "orange"
​dc: Object { dc: {…}, ac: {…}, bc: 45, … }
​ec: Object { bc: 14, p: "RedRabbit", w: 4, … }
​energy_level: "20"
​goal_adopted: "3"
​position: "13"
​shape: "circle"
*/


