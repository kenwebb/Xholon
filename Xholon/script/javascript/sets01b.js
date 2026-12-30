/**
 * Ken Webb
 * 14 May 2023
 * Sets
 * Write a function that collects all nodes in a Xholon tree or subtree into a single js Set.
 * 
 * visit
 * see: http://127.0.0.1:8081/wb/editwb.html?app=568ffc4faf650b8e8ef4317bc0bc561b&src=gist
 * see: 127.0.0.1:8081/Xholon.html?app=Xholon Visit - experiments&src=lstr&gui=clsc
 */

// drag into Chameleon or other node
// http://127.0.0.1:8081/Xholon.html?app=Chameleon&gui=clsc
// http://127.0.0.1:8081/Xholon.html?app=Cell&gui=clsc
<Script>
var set, vstrarr, vstee, vstr, count,
beh = {
  postConfigure: function() {
    //set = new Set();
    set = new WeakSet(); // can only store Objects (not strings, numbers, etc)
    vstrarr = [
      this.cnode.parent(), // OK
      $wnd.xh.root(), // OK
      $wnd.xh.app() // OK  1028 items in the Set or WeakSet
    ];
    vstee = this.cnode;
    vstr = vstrarr[2];
    vstee.println(vstee);
    count = 0;
    vstr.visit(vstee);
    vstee.println(vstee.name() + " count: " + count);
    this.cnode.remove();
    $wnd.console.log(set);
  },
  visit: function(visitor) {
    vstee.println(vstee.name() + " was visited by " + visitor);
    set.add(visitor);
    //set.add(visitor.name());
    count++;
    return true;
  }
}
//# sourceURL=zwei.js
</Script>

