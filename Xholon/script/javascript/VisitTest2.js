/**
Ken Webb
4 Jun 2023
Visitor

TODO
- a new JS file called VisitKit.js
 - have a named global JS oject available for use by custom implementations of Visitor
  - const data = {}
 */

// NO
(() => {
  var count = 0;
  const funk = node => {
    count++
    return 1
  }
  const root = $wnd.xh.root()
  console.log(root.name())
  console.log(root.first().name())
  //root.visit(funk)
  console.log(count)
})()

// NO
(() => {
  var me, beh = {
  const postConfigure = () => {
    me = this.cnode.parent();
    me.println(me.name());
    return;
  }
  const act = () => {
    me.println(me.name());
    return;
  }
  }
//# sourceURL= Testing01.js
})()

/*
"<script><![CDATA[(() => {\n  var me, beh = {\n  const postConfigure = () => {\n    me = this.cnode.parent();\n    me.println(me.name());\n    return;\n  }\n  const act = () => {\n    me.println(me.name());\n    return;\n  }\n  }\n//# sourceURL= Testing01.js\n})()]]></script>"
*/

/*
<script roleName="eins"><![CDATA[
var me, count, arr, testing;
var beh = {
  postConfigure: function() {
    me = this.cnode.parent();
    testing = Math.floor(Math.random() * 10);
    count = 0;
    me.length = 0; // makes me somewhat array-like
    arr = [];
    
    me.visit(this.cnode);
    //this.cnode.remove();
  },
  act: function() {
    me.println(this.toString());
  },
  visit: function(visitor) {
    //me.println("visited by " + visitor);
    this.doReduceCount();
    this.doReduceLength();
    this.doMapArrIXholon(visitor);
    return true;
  },
  doReduceCount: function() {
    count++;
  },
  doReduceLength: function() {
    me.length++;
  },
  doMapArrIXholon: function(visitor) {
    arr.push(visitor.name());
  },
  // testing:6 count:3 arr:helloWorldSystem_0,hello_2,world_3
  toString: function() {
    return "testing:" + testing + " count:" + count + " arr:" + arr;
  }
}
//# sourceURL=eins.js
]]></script>
*/

/*  this works
<script roleName="een"><![CDATA[
var me, count, beh = {
  postConfigure: function() {
    me = this.cnode.parent();
    count = 0;
    me.visit(this.cnode);
    me.println(count);
    //this.cnode.remove();
  },
  act: function() {
    //me.println(this.toString());
  },
  visit: function(visitor) {
    me.println("visited by " + visitor);
    count++;
    return true;
  }
}
//# sourceURL=eins.js
]]></script>
*/

// this works
<script><![CDATA[
var me, count, beh = {
  postConfigure: function() {
    me = this.cnode.parent();
    count = 0;
    this.cnode.remove();
    me.visit(this.cnode);
    me.println(`root: ${me.name()} count: ${count}`);
  },
  visit: function(visitor) {
    //me.println("visited by " + visitor);
    count++;
    return true;
  }
}
]]></script>

// NO
(() => {
var me, count, beh = {
  postConfigure: function() {
    me = this.cnode.parent();
    count = 0;
    this.cnode.remove();
    me.visit(this.cnode);
    me.println(`count: ${count}`);
  },
  visit: function(visitor) {
    count++;
    return true;
  }
}
})()

// this works
((title) => {console.log(title)})("TITLE")

// OK
((title) => {
console.log(title)
})("TITLE2")

// OK
<script><![CDATA[((title) => {console.log(title)})("TITLE")]]></script>

// OK
<script><![CDATA[(() => {console.log("title")})()]]></script>

// NO
<script><![CDATA[(() => {\nvar me, count, beh = {\n  postConfigure: function() {\n    me = this.cnode.parent();\n    count = 0;\n    this.cnode.remove();\n    me.visit(this.cnode);\n    me.println(`count: ${count}`);\n  },\n  visit: function(visitor) {\n    count++;\n    return true;\n  }\n}\n})()]]></script>

// NO
<script><![CDATA[(() => {var me,count,beh={postConfigure:function(){me=this.cnode.parent();count = 0;this.cnode.remove(); me.visit(this.cnode);me.println(`count:${count}`);},visit:function(visitor){count++;return true;}}})()]]></script>

// NO
<script><![CDATA[(() => {var me,count,beh={postConfigure:function(){me=this.cnode.parent();count = 0;this.cnode.remove(); me.visit(this.cnode);me.println("count:" + count);},visit:function(visitor){count++;return true;}}})()]]></script>

