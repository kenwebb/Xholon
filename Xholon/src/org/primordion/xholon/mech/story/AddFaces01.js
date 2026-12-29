// this can be pasted into the Developer Tools console, first step 1, and then step 2
// step 1
if (typeof $wnd == "undefined") {
  var $wnd = window;
}
var service = $wnd.xh.service("XholonHelperService");
var addFaceToEachCharacterNode = function(node) {
  if (node.xhc().name() == "Character") {
    var face = $wnd.faces.generate();
    var svgStr = $wnd.faces.display(null, face, false, true);
    svgStr = svgStr.replace(/"/g, "'");
    svgStr = svgStr.replace(/</g, "&lt;");
    svgStr = "data:image/svg+xml," + svgStr;
    $wnd.console.log(svgStr);
    var iconStr = "<Icon>" + svgStr + "</Icon>";
    service.call(-2019, iconStr, node); // ISignal.ACTION_PASTE_MERGE_FROMSTRING = -2019
  }
  else {
    node = node.first();
    while (node) {
      this.addFaceToEachCharacterNode(node, svgStr);
      node = node.next();
    }
  }
}
$wnd.xh.require("faces");

// step 2
addFaceToEachCharacterNode($wnd.xh.root());

