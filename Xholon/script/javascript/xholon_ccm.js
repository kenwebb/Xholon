// xholon_ccm.js
// Ken Webb, 2021 July 19

((node) => {
  //console.log(node.name())
  const obj = {
    one: 1,
    self: `${node.name("r:C^^^")}`,
    parent: `${node.parent().xhc().name("^^C^^^")}`
  }
  const json = JSON.stringify(obj)
  return obj; //json
})(xh.avatar())

((node) => {
  console.log(node.parent().links(false, true)[0].reffedNode.xhc().name())
  const obj = {
    one: 1,
    self: `${node.name("r:C^^^")}`,
    parent: node.parent().xhc().name("^^C^^^"),
    pchildren: node.parent().childrenAsArray().filter(item => item === node ? true : false)
    psiblings: node.parent().links(false, true).map(item => item.reffedNode.xhc().name())
  }
  const json = JSON.stringify(obj)
  return obj; //json
})(xh.avatar())

/*
{
  "one": 1,
  "self": "Castaway:Avatar",
  "parent": "CoastCell",
  "psiblings": [
    "LandCell",
    "CoastCell",
    "OceanCell",
    "LandCell"
  ]
}
*/

((node) => {
  console.log(node.parent().links(false, true)[0].reffedNode.xhc().name())
  const obj = {
    one: 1,
    self: `${node.name("r:C^^^")}`,
    parent: node.parent().xhc().name("^^C^^^"),
    pchildren: node.parent().childrenAsArray().filter(item => item === node ? false : true).map(item => item.xhc().name("^^C^^^")),
    psiblings: node.parent().links(false, true).map(item => item.reffedNode.xhc().name())
  }
  //const json = JSON.stringify(obj)
  return obj; //json
})(xh.avatar())

/*
{
  "one": 1,
  "self": "Castaway:Avatar",
  "parent": "LandCell",
  "pchildren": [
    "RedTree"
  ],
  "psiblings": [
    "LandCell",
    "CoastCell",
    "CoastCell",
    "LandCell"
  ]
}
*/

((me) => {
  console.log(me.parent().links(false, true)[0].reffedNode.xhc().name())
  const obj = {
    me: `${me.name("r:C^^^")}`,
    mattras: [
      { energy: me.energy}
    ],
    mchildren: me.childrenAsArray().map(item => item.xhc().name("^^C^^^")),
    msiblings: me.parent().childrenAsArray().filter(item => item === me ? false : true).map(item => item.xhc().name("^^C^^^")),
    mparent: me.parent().xhc().name("^^C^^^"),
    psiblings: me.parent().links(false, true).map(item => item.reffedNode.xhc().name())
  }
  //const json = JSON.stringify(obj)
  return obj; //json
})(xh.avatar())

/*
{
  "me": "Castaway:Avatar",
  "mattras": [
    {
      "energy": 36
    }
  ],
  "mchildren": [
    "Elixir",
    "Vine"
  ],
  "msiblings": [
    "RedTree"
  ],
  "mparent": "LandCell",
  "psiblings": [
    "LandCell",
    "CoastCell",
    "CoastCell",
    "LandCell"
  ]
}
*/

// templated
((me) => JSON.parse(`{
  "me": "${me.name("r:C^^^")}",
  "attributes": [
    {"energy": ${me.energy}}
  ],
  "inventory": [${me.childrenAsArray().map(item => `"${item.xhc().name("^^C^^^")}"`)}],
  "landmarks": [${me.parent().childrenAsArray().filter(item => item === me ? false : true).map(item => `"${item.xhc().name("^^C^^^")}"`)}],
  "location": "${me.parent().xhc().name("^^C^^^")}",
  "neighborhood": [${me.parent().links(false, true).map(item => `"${item.reffedNode.xhc().name()}"`)}]
}`)
)(xh.avatar())

/*
{
  "me": "Castaway:Avatar",
  "mattras": [
    {
      "energy": 36
    }
  ],
  "mchildren": [
    "Elixir",
    "Vine"
  ],
  "msiblings": [
    "RedTree"
  ],
  "mparent": "LandCell",
  "psiblings": [
    "LandCell",
    "CoastCell",
    "CoastCell",
    "LandCell"
  ]
}

{
  "me": "Castaway:Avatar",
  "attributes": [
    {
      "energy": 26
    }
  ],
  "inventory": [
    "Elixir",
    "Vine"
  ],
  "landmarks": [
    "RedTree"
  ],
  "location": "LandCell",
  "neighborhood": [
    "LandCell",
    "CoastCell",
    "CoastCell",
    "LandCell"
  ]
}

Python can read JSON into a Python dictionary.

Island Game status line:
{ timestep : 615 , state : LandCell (RedTree (PricklyFruit*10 Thorn*10 Vine*9) Castaway (Elixir Vine)) , energy : 36 }

Possible Motor actions at this point in time:
go 0
go 1
go 2
go 3
take pricklyFruit
take thorn
take vine
eat elixir
eat pricklyFruit

for example:
var ava = xh.avatar();
ava.action("go 2");

var ava = xh.avatar();
ava.action("take xpath(RedTree/PricklyFruit)");

example response JSON:
{
  "me": "Castaway:Avatar",
  "action": "go 1"
}
*/

/*
https://www.npmjs.com/package/json-rules-engine
JsonRulesEngine:

[
{
  "conditions": {
    "any": [{
      "all": [{
        "fact": "energy",
        "operator": "lt",
        "value": 25
      }, {
        "fact": "location",
        "operator": "equal",
        "value": "LandCell"
      }, {
        "fact": "neighborhood[1]",
        "operator": "equal",
        "value": "CoastCell"
      }, {
        "fact": "wants",
        "operator": "equal",
        "value": "Fish"
      }]
    }]
  },
  "event": {
    "type": "action",
    "params": {
      "message": "go 1"
    }
  }
}
]
*/

// ========================================== July 29, 2021
// templated
((me) => JSON.parse(`{
  "me": "${me.name("r:C^^^")}",
  "attributes": [
    {"energy": ${me.energy}}
  ],
  "inventory": [${me.childrenAsArray().map(item => `"${item.xhc().name("^^C^^^")}"`)}],
  "landmarks": [${me.parent().childrenAsArray().filter(item => item === me ? false : true).map(item => `"${item.xhc().name("^^C^^^")}"`)}],
  "location": "${me.parent().xhc().name("^^C^^^")}",
  "neighborhood": [${me.parent().links(false, true).map(item => `"${item.reffedNode.xhc().name()}"`)}]
}`)
)(xh.avatar())


// example of a JavaScript lambda that can process the above JSO
((jso) => {
  jso.attributes.energy < 25 && jso.location === "LandCell" && jso.neighborhood[1] === "CoastCell" && jso.wants === "fish" ? "go 1" : ""
  jso.attributes.energy < 25 && jso.location === "LandCell" && jso.lastaction && jso.wants === "fish" ? jso.lastaction : ""
})({})
// TODO check all 4 neighborhood locations for a CoastCell
// TODO if the overall strategy is to find a CoastCell, then the JSON should include the last action (ex: "go 2")
//  - then the lambda would continue to return "go 2" until reach a CoastCell

