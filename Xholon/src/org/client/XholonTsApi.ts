/**
 * <h3>Xholon JavaScript API</h3>
 * <p>This is the JavaScript application programming interface (API)
 * for Xholon (http://www.primordion.com/Xholon/gwt/) version 0.9.1. (July 7, 2014)</p>
 * <p>It's a wrapper around the Xholon Google Web Toolkit (GWT) (http://www.gwtproject.org/) Java code.
 * Note that GWT compiles all of the Java code to optimized JavaScript.</p>
 * <p>The online JavaScript documentation is produced with the help of YuiDoc,
 * and the comment blocks in this file must be in YuiDoc-compatible format (http://yui.github.io/yuidoc/).</p>
 * <p>Updated August 14, 2025 by Ken</p>
 * <p>The API is Copyright (C) 2014, 2025 Ken Webb, and is released under the MIT License.</p>
 * 
 * <p>Converted to TypeScript as an exercise  2025 Oct 11  by Ken Webb</p>
 * <h3>TODO</h3>
 * <ul>
 *   <li>document each function using TsDoc  https://tsdoc.org/ https://tsdoc.org/play/ </li>
 *   <li>replace @method lines (not valid TsDoc)</li>
 *   <li>how should I declare IXholon etc. in TsDoc ?</li>
 *   <li>use the valid TSDoc style I use in $wnd.xh.app </li>
 *   <li></li>
 *   <li></li>
 * </ul>
 * 
 * @module XholonTsApi
 */

let $wnd = {
  xh: {
    speechRecognition: {},
    webRTC: {}
  },
  console: {},
  QUnit: {}
};
// $wnd.xh.speechRecognition = $entry(function(lang: string): void {})
//$wnd["console"] = {}; // NO
let $entry = function(abc: any): any {};

/**
 * These methods apply to the top level of the Xholon application.
 * All of the methods in this class MUST be preceeded by "$wnd.xh." (ex: "$wnd.xh.app();")
 * if they are run from within the Xholon application. The "$wnd." is a GWT requirement.
 * They MUST be preceeded by "xh." (ex: "xh.app();") if they are run using a developer's tool such as Firebug
 * or Developer Tools.
 *
 * @class xh
 * @constructor
 */
//$wnd.xh = {};

$wnd.xh["html"] = {}; //new Object();

interface IXholon {
  first?: IXholon;
  next?: IXholon;
}

interface Avatar extends IXholon {
  // TODO ?
}

interface IApplication extends IXholon {
  // TODO ?
}

interface IXholonClass extends IXholon {
  // TODO ?
}

/**
 * app - Get the single app-specific IApplication instance.
 * @returns IApplication - An instance of a subclass of org.primordion.xholon.app.Application.
 * @example
 *     var app = $wnd.xh.app();
 */
$wnd.xh["app"] = $entry(function(): IApplication {
  //return app.@org.primordion.xholon.app.Application::getApp()();
  return {};
});

/**
 * root - Get the app-specific root of the composite structure hierarchy.
 * @returns IXholon - An instance of a subclass of org.primordion.xholon.base.Xholon.
 * @example
 *     var root = $wnd.xh.root();
 */
$wnd.xh["root"] = $entry(function(): IXholon {
  //return app.@org.primordion.xholon.app.Application::getRoot()();
  return {};
});

/**
 * attrs - Log all attribute name/value pairs (JavaScript properties) of a node to the browser console.
 * This is mostly intended for debugging.
 * @param node - An IXholon node.
 * @example
 *     var node = $wnd.xh.root();
 *     $wnd.xh.attrs(node);
 */
$wnd.xh["attrs"] = $entry(function(node: IXholon): void {
  if ($wnd.console) {
    $wnd.console.log("Properties of " + node);
    for (var prop in node) {
      var pname = prop;
      var pval = node[pname];
      if (typeof pval != "function") {
        $wnd.console.log(pname + ": " + pval);
      }
    }
  }
});

/**
 * xpath - Evaluate an XPath 1.0 expression.
 * @param expression - An XPath 1.0 String expression (ex: "ancestor::HelloWorldSystem/World");
 * @param node - An IXholon node.
 * @returns An IXholon node, or null.
 * @example
 *     var node = $wnd.xh.root().first(); // get the Hello node
 *     $wnd.xh.xpath("ancestor::HelloWorldSystem/World", node);
 */
$wnd.xh["xpath"] = $entry(function(expression: string, node: IXholon): IXholon {
  //return @org.client.XholonJsApi::xpath(Ljava/lang/String;Lorg/primordion/xholon/base/IXholon;)(expression, node);
  return {};
});



/**
 * xpathExpr - Get an XPath 1.0 compliant expression that uniquely identifies a path from an ancestor node to a descendant node.
 * @param descendant -  A Xholon node that is a descendant of ancestor.
 * @param ancestor - A Xholon node that is an ancestor of descendant.
 * @returns a String 
 * @example
 *     console.log(xh.xpathExpr($wnd.xh.root().first(), xh.root())); // "HelloWorldSystem/Hello"
 * @example
 *     var ancestor = $wnd.xh.root().first().first(); // City
 *     var descendant = ancestor.xpath("School[@roleName='Hilson']");
 *     $wnd.console.log($wnd.xh.xpathExpr(descendant, ancestor)); // "City/School[@roleName='Hilson']"
 */
$wnd.xh["xpathExpr"] = $entry(function(descendant: IXholon, ancestor: IXholon): string {
  //return @org.client.XholonJsApi::xpathExpr(Lorg/primordion/xholon/base/IXholon;Lorg/primordion/xholon/base/IXholon;)(descendant, ancestor);
  return "";
});


/**
 * service Get a Xholon Service.
 * @param serviceName - The name of a service (ex: "TimelineService").
 * @returns An IXholon node, or null.
 * @example
 *     var service = $wnd.xh.service("TimelineService");
 *     console.log(service);
 */
$wnd.xh["service"] = $entry(function(serviceName: string): IXholon {
  //return app.@org.primordion.xholon.app.Application::getService(Ljava/lang/String;)(serviceName);
  return {};
});

/**
 * services - Display a list of names of services and their activation status, in the out tab.
 * @example
 *     $wnd.xh.services();
 */
$wnd.xh["services"] = $entry(function(): void {
  //var serviceLocator = app.@org.primordion.xholon.app.Application::getService(Ljava/lang/String;)("ServiceLocatorService");
  //serviceLocator.@org.primordion.xholon.base.IXholon::doAction(Ljava/lang/String;)("Show activation statuses");
});

/**
 * param - Get or set the value of an application parameter.
 * @param pName - The name of the parameter.
 * @param pValue - The value of the parameter.
 * @returns The value of the parameter, or null, or undefined.
 * @example
 *     // set the interval between time steps as 200 milliseconds
 *     // show the before and after values in the browser console
 *     console.log($wnd.xh.param("TimeStepInterval"));
 *     $wnd.xh.param("TimeStepInterval", "200");
 *     console.log($wnd.xh.param("TimeStepInterval"));
 */
$wnd.xh["param"] = $entry(function(pName: string, pValue?: string): string {
  if (pValue === undefined) {
    //return app.@org.primordion.xholon.app.Application::getParam(Ljava/lang/String;)(pName)
    return "";
  }
  else {
    //app.@org.primordion.xholon.app.Application::setParam(Ljava/lang/String;Ljava/lang/String;)(pName, pValue);
  }
});

/**
 * state - Set controller state.
 * The example below sets the controller state to CS_STEPPING,
 * which causes the app to move forward one timestep, and then go into CS_PAUSE state.
 * @param controllerState - 5 is currently the only useful value.
 * @example
 *     $wnd.xh.state(5);
 */
$wnd.xh["state"] = $entry(function(controllerState: number): void {
  //app.@org.primordion.xholon.app.Application::setControllerState(I)(controllerState);
});

/**
 * require - Require a single named JavaScript library.
 * If the script is located in the Xholon application library,
 * then only the scriptName needs to be provided.
 * @param scriptName - The name of a script.
 * @param scriptPath - The URL for the script.
 * @example
 *     $wnd.xh.require("d3.v2.min.js");
 * @example
 *     $wnd.xh.require("three.min.js", "http://threejs.org/build/");
 */
$wnd.xh["require"] = $entry(function(scriptName: string, scriptPath: string): void {
  //@org.primordion.xholon.io.gwt.HtmlScriptHelper::requireScript(Ljava/lang/String;Ljava/lang/String;)(scriptName, scriptPath)
});

/**
 * test - Run the Xholon JavaScript API unit tests, using QUnit.
 * The tests are intended to run inside the Furcifer app:
 *   http://www.primordion.com/Xholon/gwt/XholonQUnit.html?app=Furcifer&gui=clsc
 * See also the Information page for the Furcifer app (Help > Information).
 * @example
 *     $wnd.xh.test();
 */
$wnd.xh["test"] = $entry(function(): void {
  if ($wnd.QUnit) {
    $wnd.QUnit.config.autostart = false;
    $wnd.xh.require("XholonJsApiUnitTests.js");
  }
});

/**
 * html.toggle - Toggle the visibility of an existing HTML element, typically a div that starts with "xh".
 * @param elementId - An HTML element id.
 * @example
 *     $wnd.xh.html.toggle("xhgui");
 */
$wnd.xh["html"].toggle = $entry(function(elementId: string) {
  //@org.client.HtmlElementCache::toggleElementDisplay(Ljava/lang/String;)(elementId);
});

/**
 * html.xhElements - Get an array of top-level "xh" element id's.
 * @returns a comma-delimited list
 *   (ex: "xhtop,xhgui,xhappspecific,xhconsole,xhtabs,xhchart,xhcanvas,xhgraph,xhsvg,xhimg").
 * @example
 *     $wnd.xh["html"].xhElements();
 */
$wnd.xh["html"].xhElements = $entry(function(): string {
  //return @org.client.HtmlElementCache::getTopLevelElementNames()();
  return "";
});

/**
 * html.popup - Generate a popup on the browser HTML page.
 * @param title 
 * @param htmlText 
 * @param autoHide
 * @param modal
 * @param left
 * @param top
 * @returns 
 * @example
 *     $wnd.xh.html.popup("Title", "<div><p>Hello Popup</p></div>");
 */
$wnd.xh["html"].popup = $entry(function(title: string, htmlText: string, autoHide: boolean, modal: boolean, left: number, top: number): void {})

/**
 * html.urlparam - Get a URL search param from the browser.
 * For example, if the URL line includes the text "&one=two", then asking for param "one" will return "two".
 * @param  searchParam - a URL param
 * @returns a value, or null
 * @example
 *     console.log($wnd.xh.html.urlparam("one")); // "two"
 */
$wnd.xh["html"].urlparam = $entry(function(searchParam: string): string {return null;})

/**
 * html.selectTab - Select a tab in #xhtabs .
 * @param index - the XXholon tab index
 * @returns 
 * @example
 *     $wnd.xh.html.selectTab(0); // "out"
 *     $wnd.xh.html.selectTab(1); // "clipboard"
 *     $wnd.xh.html.selectTab(2); // "notes"
 */
$wnd.xh["html"].selectTab = $entry(function(index: number): void {})

/**
 * css.style - Set styles for elements in the HTML page.
 * @param content
 * @example
 *     $wnd.xh.css.style(".d3cpnode circle {stroke-width: 0px;}");
 */
$wnd.xh["css"].style = $entry(function(content: string): void {})

/**
 * xport Export a node and its subtree to an external format.
 * Because "export" is a JS keyword, we use "xport" instead. 
 * @param formatName - The name of an external format (ex: "MindMap").
 * @param node - An IXholon node.
 * @param efParams - A JSON-formatted string containing one or more key/value pairs.
 *   To determine the possible parameters for a given external format,
 *   look at the efParams object in each ef source file.
 * @example
 *     var root = $wnd.xh.root();
 *     $wnd.xh.xport("MindMap", root);
 *     $wnd.xh.xport("Yaml", root);
 *     $wnd.xh.xport("_other,Newick", root);
 *     $wnd.xh.xport("_xholon,Xhn", root);
 *     $wnd.xh.xport("_d3,CirclePack", root);
 *     $wnd.xh.xport("Graphviz", root, '{"layout":"neato"}');
 */
$wnd.xh["xport"] = $entry(function(formatName: string, node: IXholon, efParams: string): void {
  var efs = $wnd.xh.service('ExternalFormatService');
  if (efs) {
    // IXholonService.SIG_PROCESS_REQUEST = -3998
    var data = [];
    if (efParams !== undefined) {
      data = [formatName, efParams];
    }
    efs.call(-3998, data, node);
  }
});

/**
 * xports - Get an array of external format names.
 * @returns An array of strings. Example:
 *   Csv
 *   GraphML
 *   Graphviz
 *   MindMap
 *   Yaml
 *   _other,ChapNetwork,ChapTree,Newick
 *   _xholon,Cd,Csh,Ih,Xhn
 *   _d3,CirclePack
 * @example
 *     var root = $wnd.xh.root();
 *     var formatNamesArr = $wnd.xh.xports();
 *     for (var i = 0; i < formatNamesArr.length; i++) {
 *       root.println(formatNamesArr[i]);
 *     }
 */
$wnd.xh["xports"] = $entry(function(): string[] {
  var efs = $wnd.xh.service('ExternalFormatService');
  if (efs) {
    return efs.actions();
  }
  return [];
});

/**
 * avatar - Get or set the system Avatar.
 * Note: Avatar extends AbstractAvatar, which extends XholonWithPorts.
 * @param newAvatar - Optional new system Avatar.
 * @returns An IXholon (Avatar) node, or null.
 * @example
 *     const ava = $wnd.xh.avatar();
 *     ava.action("where;look");
 * @example
 *     $wnd.xh.avatar(newAvatar);
 */
$wnd.xh["avatar"] = $entry(function(newAvatar?: Avatar) {
  if (newAvatar === undefined) {
    //return app.@org.primordion.xholon.app.Application::getAvatar()();
    return {};
  }
  else {
    //app.@org.primordion.xholon.app.Application::setAvatar(Lorg/primordion/xholon/base/IXholon;)(newAvatar);
  }
});

/**
 * avatarKeyMap - Get or set the Avatar key map.
 * @param keyMap - Optional new key map.
 * @returns Current key map, or null.
 * @example
 *     const akmStr = xh.avatarKeyMap();
 *     console.log(akmStr);
 * @example
 *     var json = xh.avatarKeyMap();
 *     var obj = JSON.parse(json);
 *     obj.X = "build Cat role Licorice";
 *     obj.Y = "build Dog role Fido";
 *     obj["1"] = "take *cat";
 *     var newJson = JSON.stringify(obj);
 *     $wnd.xh.avatarKeyMap(newJson);
 */
$wnd.xh["avatarKeyMap"] = $entry(function(keyMap: string): string | void {
  if (keyMap === undefined) {
    //return app.@org.primordion.xholon.app.Application::getAvatarKeyMap()();
    return "";
  }
  else {
    //app.@org.primordion.xholon.app.Application::setAvatarKeyMap(Ljava/lang/String;)(keyMap);
  }
});
    
/**
 * speechRecognition - Set up speech recognition.
 * @param lang - (ex: "en-GB")
 * @returns 
 */
$wnd.xh.speechRecognition = $entry(function(lang: string): void {})

/**
 * webRTC - Enable external access through a new Avatar, using WebRTC PeerJS.
 * This would typically be used from PeerjsChat.html
 * @param id - optional
 * @param key - peerjs demo API key, or other
 * @param debug - debug level (0 - 3)
 * @returns null
 * @example
 *     xh.webRTC();
 * @example
 *     xh.webRTC("Alligator", undefined, 3);
 */
$wnd.xh.webRTC = $entry(function(id?: string, key?: string, debug?: number) {})

/**
 * showLocalStorage - Show contents of browser local storage.
 * It prints this to the Xholon GUI out tab.
 * @returns null
 * @example
 *     var locstor = $wnd.xh.showLocalStorage();
 *     console.log(locstor);
 */
$wnd.xh.showLocalStorage = $entry(function(): void {})

/**
 * isXholonNode - Determine if obj is an instance of a Java class that descends from Xholon.java.
 * @param obj - Any JS object.
 * @returns true or false
 * @example
 *     $wnd.xh.isXholonNode(xh.root());  //returns true
 *     $wnd.xh.isXholonNode(13);         //returns false
 */
$wnd.xh.isXholonNode = $entry(function(obj: Object): boolean {
  //return @org.client.XholonJsApi::isXholonNode(Ljava/lang/Object;)(obj);
  return false;
});

/**
 * isXholonNodeCanonical - Determine if obj is an instance of a Java class that descends from Xholon.java.
 * @param obj - Any JS object.
 * @returns true or false
 * @example
 *     $wnd.xh.isXholonNodeCanonical(xh.root());  //returns true
 *     $wnd.xh.isXholonNodeCanonical(13);         //returns false
 */
$wnd.xh.isXholonNodeCanonical = $entry(function(obj: Object): boolean {
  //return @org.client.XholonJsApi::isXholonNodeCanonical(Ljava/lang/Object;)(obj);
  return false;
});

/**
 * random - replacement for Javascript Math.random(), with a seed
 * @returns a random real number between 0 and 1
 * @example
 *     console.log($wnd.xh.random()); // 0.0138649232303234
 */
$wnd.xh.random = $entry(function(): number {
  //return @org.primordion.xholon.util.MiscRandom::random()();
  return 0.5;
});

/**
 * seed - Seed the random number generator
 * @param An integer.
 * example
 *     $wnd.xh.seed(5297);
 */
$wnd.xh.seed = $entry(function(seed: number): void {
  //@org.primordion.xholon.util.MiscRandom::seedRandomNumberGeneratorInt(I)(seed);
});

/**
 * matchGraph - Match graph
 * @param graphStr 
 * @param subgraphStr 
 * @param separator 
 * @returns ???
 * @example
 *     // TODO
 */
$wnd.xh.matchGraph = $entry(function(graphStr: string, subgraphStr: string, separator?: string): Object {
  if (separator === undefined) {separator = "\n";}
  //return @org.wip.VF2.runner.App::matchGraph(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)(graphStr, subgraphStr, separator);
  return {};
});

/**
 * These methods apply to individual IXholon nodes in the Xholon application.
 * A Xholon is a node within a hierarchical tree structure, and builds on the capabilities of tree nodes.
 * A tree node is a node in a tree.
 * It has one parent (none if it's the root), and may have one or more children, and one or more siblings.
 * A Xholon is both a whole, and a part of some other Xholon, at the same time.
 * A Xholon is an instance of a IXholonClass.
 * A Xholon can be an active object, a passive object, a container, or any combination of these three,
 * as defined by its IXholonClass.
 *
 * @class ixholon
 * @constructor
 */
$wnd.xh.ixholonapi = new Object();

var api = $wnd.xh.ixholonapi;

/**
 * parent - Get parent of this node.
 * @returns This node's current parent, or null if this is a root node.
 * @example
 *     var p = node.parent();
 */
api.parent = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getParentNode()();
  return {};
});

/**
 * first - Get first (leftmost) child of this node.
 * @returns First child, or null.
 * @example
 *     var f = node.first();
 */
api.first = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getFirstChild()();
  return {};
});

/**
 * last - Get last (rightmost) child of this node.
 * @returns Last child, or null.
 * @example
 *     var f = node.last();
 */
api.last = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getLastChild()();
  return {};
});

/**
 * next - Get next (right) sibling of this node.
 * @returns Next sibling, or null.
 * @example
 *     var n = node.next();
 */
api.next = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getNextSibling()();
  return {};
});

/**
 * prev - Get previous (left) sibling of this node. (may be expensive in processing time)
 * @returns Previous sibling, or null.
 * @example
 *     var p = node.prev();
 */
api.prev = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getPreviousSibling()();
  return {};
});

/**
 * btparent - Binary Tree parent.
 * @returns a IXholon node
 * @example
 *     console.log(node.btparent());
 * @example
 *     console.log(temp0.btparent().name()); // eukaryoticCell_3
 */
api.btparent = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getBinaryTreeParent()();
  return {};
});

/**
 * btleft - Binary Tree left.
 * @returns a IXholon node
 * @example
 *     console.log(node.btleft());
 * @example
 *     console.log(temp0.btleft().name()); // cellBilayer_5
 */
api.btleft = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getBinaryTreeLeft()();
  return {};
});

/**
 * btright - Binary Tree right.
 * @returns a IXholon node
 * @example
 *     console.log(node.btright());
 * @example
 *     console.log(temp0.btright().name()); // cytoplasm_6
 */
api.btright = $entry(function(): IXholon {
  //return this.@org.primordion.xholon.base.IXholon::getBinaryTreeRight()();
  return {};
});


/**
 * remove - Detach this node from its parent and from any siblings.
 * @remarks
 * Any siblings are reattached to each other.
 * If there was a previous sibling and a next sibling,
 * these will be attached to each other.
 * If there was only a previous sibling, it's next sibling will now be null.
 * If this node was the parent's firstChild,
 * the parent's firstChild link will be appropriately adjusted.
 * Any children are left intact. The entire subtree is detached.
 * @chainable
 * @returns this, a IXholon node
 * @example
 * ```
 * node.remove().appendTo(target);
 * ```
 */
api.remove = $entry(function(): IXholon {
  //this.@org.primordion.xholon.base.IXholon::removeChild()();
  //return this;
  return {};
});

/**
 * append - Append a node as the last child of this node.
 * @chainable
 * @param content - An existing IXholon node,
 * or an XML String that defines a new node or subtree.
 * @returns this
 * @example
 * ```
 * node.append(otherNode.remove());
 * node.append('<One/>');
 * node.append('<One><Two roleName="subtreeNode"/></One>');
 * ```
*/
api.append = $entry(function(content: IXholon | string): IXholon {
  if (content) {
    if (typeof content == "string") {
      $wnd.xh.service('XholonHelperService').call(-2013, content, this);
    }
    else {
      //content.@org.primordion.xholon.base.IXholon::appendChild(Lorg/primordion/xholon/base/IXholon;)(this);
    }
  }
  //return this;
  return {};
});

/**
 * appendTo - Append this node as the last child of its new parent node.
 * @chainable
 * @param target - New parent of this node.
 * @returns this
 * @example
 *     node.remove().appendTo(target);
 */
api.appendTo = $entry(function(target: IXholon): IXholon {
  //this.@org.primordion.xholon.base.IXholon::appendChild(Lorg/primordion/xholon/base/IXholon;)(target);
  //return this;
  return {};
});

/**
 * prepend - Insert a node as the first child of this node.
 * @chainable
 * @param content - An existing IXholon node,
 * or an XML String that defines a new node or subtree.
 * @returns this
 * @example
 *     node.prepend(otherNode.remove());
 *     node.prepend('<One/>');
 *     node.prepend('<One><Two roleName="subtreeNode"/></One>');
 */
api.prepend = $entry(function(content: IXholon | string): IXholon {
  if (content) {
    if (typeof content == "string") {
      $wnd.xh.service('XholonHelperService').call(-2014, content, this);
    }
    else {
      //content.@org.primordion.xholon.base.IXholon::insertFirstChild(Lorg/primordion/xholon/base/IXholon;)(this);
    }
  }
  //return this;
  return {};
});

/**
 * prependTo - Insert this node as the first child of its new parent node.
 * @chainable
 * @param target - New parent of this node.
 * @returns this
 * @example
 *     node.remove().prependTo(target);
 */
api.prependTo = $entry(function(target: IXholon): IXholon {
  //this.@org.primordion.xholon.base.IXholon::insertFirstChild(Lorg/primordion/xholon/base/IXholon;)(target);
  //return this;
  return {};
});

/**
 * before - Insert a node before this node.
 * @chainable
 * @param content - An existing IXholon node,
 * or an XML String that defines a new node or subtree.
 * @returns this
 * @example
 *     node.before(otherNode.remove());
 *     node.before('<One/>');
 *     node.before('<One><Two roleName="subtreeNode"/></One>');
 */
api.before = $entry(function(content: IXholon | string): IXholon {
  if (content) {
    if (typeof content == "string") {
      $wnd.xh.service('XholonHelperService').call(-2016, content, this);
    }
    else {
      //content.@org.primordion.xholon.base.IXholon::insertBefore(Lorg/primordion/xholon/base/IXholon;)(this);
    }
  }
  //return this;
  return {};
});

/**
 * insertBefore - Insert this node before its new next sibling node.
 * @chainable
 * @param target - New next sibling of this node.
 * @returns this
 * @example
 *     node.insertBefore(target);
 */
api.insertBefore = $entry(function(target: IXholon): IXholon {
  //this.@org.primordion.xholon.base.IXholon::insertBefore(Lorg/primordion/xholon/base/IXholon;)(target);
  //return this;
  return {};
});

/**
 * after - Insert a node after this node.
 * @chainable
 * @param content - An existing IXholon node,
 * or an XML String that defines a new node or subtree.
 * @returns this
 * @example
 *     node.after(otherNode.remove());
 *     node.after('<One/>');
 *     node.after('<One><Two roleName="subtreeNode"/></One>');
 */
api.after = $entry(function(content: IXholon | string): IXholon {
  if (content) {
    if (typeof content == "string") {
      $wnd.xh.service('XholonHelperService').call(-2015, content, this);
    }
    else {
      //content.@org.primordion.xholon.base.IXholon::insertAfter(Lorg/primordion/xholon/base/IXholon;)(this);
    }
  }
  //return this;
  return {};
});

/**
 * insertAfter - Insert this node after its new previous sibling node.
 * @chainable
 * @param target - New previous sibling of this node.
 * @returns this
 * @example
 *     node.insertAfter(target);
 */
api.insertAfter = $entry(function(target: IXholon): IXholon {
  //this.@org.primordion.xholon.base.IXholon::insertAfter(Lorg/primordion/xholon/base/IXholon;)(target);
  //return this;
  return {};
});

/**
 * cloneLastChild - Clone current node including its entire subtree, as this current node's new last child.
 * @chainable
 * @returns the current node
 * @example
 *     console.log(node.cloneLastChild().last().name()); // 
 */
api.cloneLastChild = $entry(function(): IXholon {
  $wnd.xh.service('XholonHelperService').call(-2024, this, this); // cellMembrane_97
  //return this;
  return {};
});

/**
 * cloneFirstChild - Clone first child.
 */
api.cloneFirstChild = $entry(function(): IXholon {
  $wnd.xh.service('XholonHelperService').call(-2025, this, this);
  //return this;
  return {};
});

/**
 * cloneAfter - Clone after.
 */
api.cloneAfter = $entry(function(): IXholon {
  $wnd.xh.service('XholonHelperService').call(-2026, this, this);
  //return this;
  return {};
});

/**
 * cloneBefore - Clone before.
 */
api.cloneBefore = $entry(function(): IXholon {
  $wnd.xh.service('XholonHelperService').call(-2027, this, this);
  //return this;
  return {};
});


/**
 * id - Get ID of this IXholon instance.
 * @returns An integer ID, unique within this application, that is assigned when the IXholon is created.
 * @example
 *     var id = node.id();
 *     console.log("The id for node " + node.toString() + " is " + id);
 */
api.id = $entry(function(): number {
  //return this.@org.primordion.xholon.base.IXholon::getId()();
  return 0;
});

/**
 * _id - in general, this is for system use only
 * @param iid - an integer or no param
 * @returns the node's current id, or the node itself
 */
api._id = $entry(function(iid: number): number | IXholon {
  if (iid === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getId()();
    return 0;
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setId(I)(iid);
    //return this;
    return {};
  }
});

/**
 * identity - Get identity of this IXholon instance.
 * @returns the node's identity (typically just the id)
 */
api.identity = $entry(function(): number {
  //return this.@org.primordion.xholon.base.IXholon::getIdentity()();
  return 0;
});

/**
 * name - Get name, unique within this application, of this Xholon instance.
 * The name is a concatenation of the IXholonClass name and the Xholon unique ID.
 * The first letter is converted to lowercase, and a "_" is used to separate
 * the name and ID (ex: "helloWorld_123").
 * If the Xholon instance has a roleName,
 * it is included in front of the other two elements,
 * and separated from the IXholonClass name by a ":" (ex: "helloRole:helloWorld_123").
 * @param [template="r:c_i^"] {String} A fixed length template that specifies what elements are included
 * as part of the name.
 * @remarks
 * ex: "r:c_i^" is roleName + ":" + className with first letter lowercase + "_" + id
 * The template fields are in fixed positions, and may have the following values:
 * (1) r include roleName, ^ don't include role name
 * (2) : ^
 * (3) c className lowercase, C classname lowercase, l local part, L local part
 * (4) _ ^
 * (5) i include id
 * (6) ^
 * If an invalid template is input, then the returned name will be in the default format,
 * as defined by the GETNAME_DEFAULT constant.
 * The default format is exactly the same as what would be returned by calling getName()
 * without specifying a template.
 * @returns The default or formatted name of this IXholon instance.
 * @example
 *     var name = node.name();
 *     console.log(name);
 *     name = node.name("R^^^^^");
 *     console.log(name);
 */
api.name = $entry(function(template: string): string {
  if (!template) {
    //return this.@org.primordion.xholon.base.IXholon::getName()();
    return "name";
  }
  else {
    //return this.@org.primordion.xholon.base.IXholon::getName(Ljava/lang/String;)(template);
    return "tname";
  }
});

/**
 * role - Get or set the name of the role played by this Xholon within a specific context.
 * @chainable
 * @param roleName - An optional string that identifies the role.
 * @returns A name that identifies the role, or null.
 * @example
 *     console.log(node.role());
 *     node.role("myNewRole");
 *     console.log(node.role());
 */
api.role = $entry(function(roleName?: string): string | IXholon {
  if (roleName === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getRoleName()();
    return "roleName";
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setRoleName(Ljava/lang/String;)(roleName);
    //return this;
    return {};
  }
});

/**
 * xhType - Get the node's xh type (1 2 3 4).
 * @returns 1, 2, 3, or 4.
 */
api.xhType = $entry(function(): number {
  //return this.@org.primordion.xholon.base.IXholon::getXhType()();
  return 0;
});

/**
 * print - Write an object to the out tab.
 * @chainable
 * @param obj - The object to write. Currently, this must be a String.
 * @returns this
 * @example
 *     node.print("Hello ");
 */
api.print = $entry(function(obj: Object): IXholon {
  //this.@org.primordion.xholon.base.IXholon::print(Ljava/lang/Object;)(obj);
  //return this;
  return {};
});

/**
 * println - Write an object to the out tab, terminated with an end-of-line.
 * @chainable
 * @param obj - The object to write. Currently, this must be a String.
 * @returns this
 * @example
 *     node.println("World");
 */
api.println = $entry(function(obj: Object): IXholon {
  //this.@org.primordion.xholon.base.IXholon::println(Ljava/lang/Object;)(obj);
  //return this;
  return {};
});

/**
 * xhc - Get the IXholonClass to which this Xholon instance is a member. 
 * @returns The IXholonClass, which is a subclass of IXholon.
 * @example
 *     var xhc = node.xhc();
 *     console.log(xhc.name());
 */
api.xhc = $entry(function(): IXholonClass {
  //return this.@org.primordion.xholon.base.IXholon::getXhc()();
  return {};
});

/**
 * anno - Get or set the contents of the annotation for this Xholon.
 * The annotation is intended to be read by a human user.
 * @chainable
 * @param annotation - Some text.
 * @returns Some text, or null.
 * Or this
 * @example
 *     console.log(node.anno());
 *     node.anno("Here is my new description of the current node.");
 *     console.log(node.anno());
 */
api.anno = $entry(function(annotation: string): string | IXholon | null {
  if (annotation === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getAnnotation()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setAnnotation(Ljava/lang/String;)(annotation);
    //return this;
    return {};
  }
});

/**
 * val - Get or set a numeric value maintained by this xholon instance.
 * If a class that implements this interface does not maintain a numeric value, it should return 0.0 
 * @chainable
 * @param val - A number.
 * @returns A number.
 * Or this
 * @example
 *     console.log(node.val());
 *     node.val(1234.5678);
 *     console.log(node.val());
 */
api.val = $entry(function(val: number): number | IXholon | null {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getVal()();
    return 0;
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setVal(D)(val);
    //return this;
    return {};
  }
});

/**
 * inc - Increment an internal number by a specified amount. This is a convenience method.
 * @chainable
 * @param incAmount - Increment amount.
 * @returns this
 * @example
 *     console.log(node.val());
 *     node.val(1234.5678);
 *     console.log(node.val());
 *     node.inc(1111.1111);
 *     console.log(node.val());
 */
api.inc = $entry(function(incAmount: number): IXholon {
  //this.@org.primordion.xholon.base.IXholon::incVal(D)(incAmount);
  //return this;
  return {};
});

/**
 * dec - Decrement an internal number by a specified amount. This is a convenience method.
 * @chainable
 * @param decAmount - Decrement amount.
 * @returns this
 * @example
 *     console.log(node.val());
 *     node.val(1234.5678);
 *     console.log(node.val());
 *     node.dec(1111.1111);
 *     console.log(node.val());
 */
api.dec = $entry(function(decAmount: number): IXholon {
  //this.@org.primordion.xholon.base.IXholon::decVal(D)(decAmount);
  //return this;
  return {};
});

/**
 * text - Get or set the value of a String maintained by this xholon instance.
 * The text is intended to be read and processed by the application,
 * for its own internal purposes.
 * @chainable
 * @param val - Some text.
 * @returns Some text, or null.
 * Or this
 * @example
 *     console.log(node.text());
 *     node.val("one,two.three");
 *     console.log(node.text());
 */
api.text = $entry(function(val: string): string | IXholon | null {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getVal_String()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setVal_String(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * bool - Get or set the value of a boolean maintained by this xholon instance.
 * @chainable
 * @param val - Some text.
 * @returns Some text, or null.
 * Or this
 * @example
 *     console.log(node.bool());
 *     node.bool(true);
 *     console.log(node.bool());
 */
api.bool = $entry(function(val?: boolean): boolean | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getVal_boolean()();
    return false;
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setVal_boolean(Z)(val);
    //return this;
    return {};
  }
});

/**
 * obj - Get or set the value of a Object maintained by this xholon instance.
 * @chainable
 * @param val - An object.
 * @returns An object.
 * Or this
 * @example
 *     var obj = node.obj();
 */
api.obj = $entry(function(val?: Object): Object | IXholon | null {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getVal_Object()();
    return {};
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setVal_Object(Ljava/lang/Object;)(val);
    //return this;
    return {};
  }
});

/**
 * msg - Send a message to a receiving IXholon instance.
 * @chainable
 * @param signal - A distinguishing identifier for this message.
 * @param data - Any data that needs to be sent, or null.
 * @param sender - The sender of the message.
 * @param index - The index of a replicated port.
 * @returns this
 * @example
 *     receiverNode.msg(101, "This is some data", thisNode);
 */
api.msg = $entry(function(signal: number, data: Object, sender: IXholon, index?: number): IXholon {
  if (index === undefined) {
    //this.@org.primordion.xholon.base.IXholon::sendMessage(ILjava/lang/Object;Lorg/primordion/xholon/base/IXholon;)(signal, data, sender);
    //return this;
    return {};
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::sendMessage(ILjava/lang/Object;Lorg/primordion/xholon/base/IXholon;I)(signal, data, sender, index);
    //return this;
    return {};
  }
});

/**
 * call - Send a Synchronous message to a receiving IXholon instance.
 * @param signal - A distinguishing identifier for this message.
 * @param data - Any data that needs to be sent, or null.
 * @param sender - The sender of the message.
 * @param index - The index of a replicated port.
 * @returns A response message, or null.
 * @example
 *     var responseMsg = receiverNode.call(102, "What is 2 + 3 ?", thisNode);
 *     console.log(responseMsg.data);
 */
api.call = $entry(function(signal: number, data: Object, sender: IXholon, index?: number) {
  var responseMsg = null;
  if (index === undefined) {
    //responseMsg = this.@org.primordion.xholon.base.IXholon::sendSyncMessage(ILjava/lang/Object;Lorg/primordion/xholon/base/IXholon;)(signal, data, sender);
  }
  else {
    //responseMsg = this.@org.primordion.xholon.base.IXholon::sendSyncMessage(ILjava/lang/Object;Lorg/primordion/xholon/base/IXholon;I)(signal, data, sender, index);
  }
  if (responseMsg) {
    return responseMsg.obj();
  }
  else {
   return null;
  }
});

/**
 * actions - Get a list of actions that this xholon can do.
 * These actions can be presented to users in a GUI, or used for other purposes.
 * @returns A list of actions, or null.
 * @example
 *     console.log(node.actions());
 */
api.actions = $entry(function(): string[] {
  //return this.@org.primordion.xholon.base.IXholon::getActionList()();
  return [];
});

/**
 * action - Do a specific action that this xholon knows how to do.
 * @chainable
 * @param action - The name of a specific action.
 * @returns this
 * @example
 *     node.action("Do your thing");
 */
api.action = $entry(function(action: string): IXholon {
  //this.@org.primordion.xholon.base.IXholon::doAction(Ljava/lang/String;)(action);
  //return this;
  return {};
});

/**
 * tick - Interact with a node every time step.
 * @param objekt - a JS Object for the node to process
 * @returns an Object
 */
api.tick = $entry(function(objekt: Object): IXholon {
  if (objekt === undefined) {
    objekt = null;
  }
  //return this.@org.primordion.xholon.base.IXholon::tick(Ljava/lang/Object;)(objekt);
  return {};
});

/**
 * visit - Process a visit, and return a result (true or false). ???
 * @param visitee - an IXholon node
 * @returns something
 * @example
 *     // TODO
 */
api.visit = $entry(function(visitee: IXholon) {
  //return this.@org.primordion.xholon.base.IXholon::visit(Lorg/primordion/xholon/base/IXholon;)(visitee);
  return null;
});

/**
 * port - Get or set the node referenced by a port with a specified name or index (0-based).
 * @chainable
 * @param portName - The name of the port,
 * or the index of the port within this Xholon's port array.
 * @param portRef - The IXholon instance that can be accessed through this port.
 * @returns A reference to an IXholon instance that can be accessed through this port,
 * or null, or this.
 * @example
 *     console.log(node.port("world"));
 *     console.log(node.port(1));
 * @example
 *     node
 *       .port(0, nodeA)
 *       .port(1, nodeB)
 *       .port("world", nodeC);
 */
api.port = $entry(function(portName: string | number, portRef: IXholon): IXholon | null {
  if (portRef === undefined) {
    if (isNaN(portName)) {
      // portName is a String
      var node = this;
      //var clazz = node.@org.primordion.xholon.base.IXholon::getClass()();
      var app = $wnd.xh.app();
      //return app.@org.primordion.xholon.app.Application::getAppSpecificObjectVal(Lorg/primordion/xholon/base/IXholon;Ljava/lang/Class;Ljava/lang/String;)(node, clazz, portName);
      return {};
    }
    else {
      // portName is a number
      //return this.@org.primordion.xholon.base.IXholon::getPort(I)(portName);
      return {};
    }
  }
  else {
    if (isNaN(portName)) {
      // portName is a String
      // public boolean setAppSpecificObjectVal(IXholon tNode, String attrName, IXholon val)
      var node = this;
      //var clazz = node.@org.primordion.xholon.base.IXholon::getClass()();
      var app = $wnd.xh.app();
      //app.@org.primordion.xholon.app.Application::setAppSpecificObjectVal(Lorg/primordion/xholon/base/IXholon;Ljava/lang/Class;Ljava/lang/String;Lorg/primordion/xholon/base/IXholon;)(node, clazz, portName, portRef);
      //return this;
      return {};
    }
    else {
      // portName is a number
      //this.@org.primordion.xholon.base.IXholon::setPort(ILorg/primordion/xholon/base/IXholon;)(portName, portRef);
      //return this;
      return {};
    }
  }
});

/**
 * ports - Get all ports as an array.
 * @returns An array of PortInformation objects, or an empty array.
 * @example
 *     console.log(node.ports()[0].obj().reffedNode.toString());
 */
api.ports = $entry(function(): Array {
  //return @org.client.XholonJsApi::ports(Lorg/primordion/xholon/base/IXholon;)(this);
  return [];
});

/**
 * portSpec - Get all ports as an array.
 * @returns An array of PortInformation objects, or an empty array.
 * @example
 *     console.log(node.portSpec()[0].obj().reffedNode.toString());
 */
api.portSpec = $entry(function(): [] {
  //return @org.client.XholonJsApi::portSpec(Lorg/primordion/xholon/base/IXholon;)(this);
  return [];
});

/**
 * portNames - Get the names of all ports.
 * @returns A comma-separated list of port names and indexes.
 * @example
 *     console.log(node.portNames());
 */
api.portNames = $entry(function(): string {
  var node = this;
  //var clazz = node.@org.primordion.xholon.base.IXholon::getClass()();
  var app = $wnd.xh.app();
  //return app.@org.primordion.xholon.app.Application::getAppSpecificObjectValNames(Lorg/primordion/xholon/base/IXholon;Ljava/lang/Class;)(node, clazz);
  return "";
});

/**
 * links - Use JavaScript to return an array of all links/references from this node to other Xholon nodes.
 * @param placeGraph - Whether or not to include place-graph links (parent, first, next, xhc, app)
 * @param linkGraph - Whether or not to include link-graph links (ports, etc.)
 * @returns An array of objects. This is the same format as calling: node.ports()[0].obj();
 */
api.links = $entry(function(placeGraph: boolean, linkGraph: boolean): void {})

/**
 * neighbors - Return a collection of neighbors.
 * @returns 
 */
api.neighbors = $entry(function(placeGraph: boolean, linkGraph: boolean): void {})

/**
 * attr - Get or set the value of an attribute.
 * setter ex: root.attr("State", "9");
 * setter ex: root.attr("State", 17);
 * getter ex: Number(root.attr("state")) + 11;
 * @chainable
 * @param attrName - An attribute name.
 * @param attrVal - An attribute value.
 * @returns An attribute value, or null, or this.
 * @example
 *     console.log(node.attr("myAttr"));
 *     node.attr("myAttr", "myAttrVal");
 *     console.log(node.attr("myAttr"));
 */
api.attr = $entry(function(attrName: string, attrVal: string): string | IXholon {
  var node = this;
  //var clazz = node.@org.primordion.xholon.base.IXholon::getClass()();
  var app = $wnd.xh.app();
  if (attrVal === undefined) {
    //return app.@org.primordion.xholon.app.Application::getAppSpecificAttribute(Lorg/primordion/xholon/base/IXholon;Ljava/lang/Class;Ljava/lang/String;)(node, clazz, attrName);
    return "";
  }
  else {
    //app.@org.primordion.xholon.app.Application::setAppSpecificAttribute(Lorg/primordion/xholon/base/IXholon;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;)(node, clazz, attrName, attrVal.toString());
    //return this;
    return {};
  }
});

/**
 * isAttr - Is there an attribute with the specified name.
 * @param attrName - An attribute name.
 * @returns true or false
 * @example
 *     console.log(node.isAttr("myAttr"));
 */
api.isAttr = $entry(function(attrName: string): boolean {
  var node = this;
  //var clazz = node.@org.primordion.xholon.base.IXholon::getClass()();
  var app = $wnd.xh.app();
  //return app.@org.primordion.xholon.app.Application::isAppSpecificAttribute(Lorg/primordion/xholon/base/IXholon;Ljava/lang/Class;Ljava/lang/String;)(node, clazz, attrName);
  return false;
});

/**
 * attrs - Get all app-specific attributes.
 * @param returnAll - Whether to return just the app-specific attributes (false),
 * or also the attributes of base superclasses (true).
 * @returns an Object array
 * @example
 *     console.log(node.attrs(false));
 */
api.attrs = $entry(function(returnAll: boolean): Object[][] {
  var node = this;
  //var clazz = node.@org.primordion.xholon.base.IXholon::getClass()();
  var app = $wnd.xh.app();
  //return app.@org.primordion.xholon.app.Application::getAppSpecificAttributes(Lorg/primordion/xholon/base/IXholon;Ljava/lang/Class;Z)(node, clazz, returnAll);
  return [[],[]];
});

/**
 * attrz - Get attributes.
 * usage: xh.root().attrz(false, true, false, true);
 * example of returned Object: {first_: "Bob", last_: "Bo"}
 * @param javaAttrs
 * @param jsAttrs
 * @param returnAll
 * @param noDollar
 */
api.attrz = $entry(function(javaAttrs: boolean, jsAttrs: boolean, returnAll: boolean, noDollar: boolean): Object | void {})

/**
 * xpath - Evaluate an XPath 1.0 expression.
 * @param expression - An XPath 1.0 String expression (ex: "ancestor::HelloWorldSystem/World");
 * @returns An IXholon node, or null.
 * @example
 *     var hello = $wnd.xh.root().first();
 *     var world = hello.xpath("ancestor::HelloWorldSystem/World");
 */
api.xpath = $entry(function(expression: string): IXholon | null {
  //return @org.client.XholonJsApi::xpath(Ljava/lang/String;Lorg/primordion/xholon/base/IXholon;)(expression, this);
  return {};
});

/**
 * hasClass - Report whether or not this node has the specified Xholon class.
 * @param className - The name of a XholonClass (xhc).
 * @returns true if the node's XholonClass (xhc) matches the className,
 *   or if any ancestor (superclass) of the xhc matches.
 * @example
 *     var x = $wnd.xh.root().first().hasClass("Hello");
 */
api.hasClass = $entry(function(className: string): boolean {});

/**
 * classAttr - Search XholonClass hierarchy (this.xhc() and this.xhc() ancestors) for a named attribute
 * getter and setter
 * @param attrName - a String 
 * @param attrVal - an Object
 * @returns an attribute value or null
 */
api.classAttr = $entry(function(attrName: string, attrVal: Object | null) {
  var xhc = this.xhc();
  while (xhc) {
    if (xhc[attrName]) {
      if (attrVal === undefined) {
        return xhc[attrName];
      }
      else {
        xhc[attrName] = attrVal;
      }
    }
    xhc = xhc.parent();
  }
});

/**
 * hashify
 * @param type
 * @returns a String ???
 * @example
 *    hashify("newick")
 *    hashify("sxpres")
 *    hashify("parenth")
 */
api.hashify = $entry(function(type: string): string {
  if (type === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::hashify(Ljava/lang/String;)(null);
    return "";
  }
  else {
    //return this.@org.primordion.xholon.base.IXholon::hashify(Ljava/lang/String;)(type);
    return "";
  }
});

/**
 * xhconsole - Open a XholonConsole on a node.
 * @returns an instance of XholonConsole, or null.
 * @example
 *     var cons = $wnd.xh.root().xhconsole();
 */
api.xhconsole = $entry(function(): IXholon | null {
  var msg = $wnd.xh.service('XholonHelperService').call(-2011, this, null);
  if (msg) {
    return msg.data[1];
  }
  else {
    return null;
  }
});

/**
 * select
 * @returns ??? string
 */
api.select = $entry(function(): string {
  var app = $wnd.xh.app();
  //return app.@org.primordion.xholon.app.Application::handleNodeSelection(Lorg/primordion/xholon/base/IXholon;Ljava/lang/String;)(this, this.name());
  return "";
});

/**
 * subtreez
 * function name uses "z" instead of "s", so it doesn't conflict with the "subtrees" attribute
 * @param stNames
 * @returns ???
 */
api.subtreez = $entry(function(stNames: string) {
  if (stNames === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::subtrees(Ljava/lang/String;)(null);
    return "";
  }
  else {
    //return this.@org.primordion.xholon.base.IXholon::subtrees(Ljava/lang/String;)(stNames);
    return "";
  }
});

/**
 * subtree
 * @param stName - name of the subtree
 * @returns ???
 */
api.subtree = $entry(function(stName: string) {
  if (stName === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::subtree(Ljava/lang/String;)(null);
    return "";
  }
  else {
    //return this.@org.primordion.xholon.base.IXholon::subtree(Ljava/lang/String;)(stName);
    return "";
  }
});

// uid
// Xholon native functions use this["uuid"], so there will be no conflict between the function name ("uid") and the property name "uuid"
/**
 * uid
 * @param uidArg
 * @returns uid or this
 */
api.uid = $entry(function(uidArg: string): string | IXholon {
  if (uidArg === undefined) {
    //return this.@org.primordion.xholon.base.IXholon::getUid()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IXholon::setUid(Ljava/lang/String;)(uidArg);
    //return this;
    return IXholon;
  }
});

// IDecoration methods

// var color = node.color();
// var color = node.xhc().color();
// node.color("0x00ff00"); node.color("#ff0000");
// node.xhc().color("rgba(0,255,0,0.5)");
/**
 * color
 * @param val
 * @returns color or this
 * @example
 *     var color = node.color();
 *     var color = node.xhc().color();
 *     node.color("0x00ff00"); node.color("#ff0000");
 *     node.xhc().color("rgba(0,255,0,0.5)");
 */
api.color = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getColor()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setColor(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * opacity
 * @param val
 * @returns opacity or this
 */
api.opacity = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getOpacity()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setOpacity(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * font
 * @param val
 * @returns font or this
 */
api.font = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getFont()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setFont(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * icon
 * @param val
 * @returns icon or this
 * @example
 *     me.icon("https://github.com/favicon.ico");
 */
api.icon = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getIcon()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setIcon(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * toolTip
 * @param val
 * @returns toolTip or this
 */
api.toolTip = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getToolTip()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setToolTip(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * symbol
 * @param val
 * @returns symbol or this
 */
api.symbol = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getSymbol()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setSymbol(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * format
 * @param val
 * @returns format or this
 */
api.format = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getFormat()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setFormat(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * geo
 * @param val
 * @returns geo or this
 */
api.geo = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getGeo()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setGeo(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * sound
 * @param val
 * @returns sound or this
 */
api.sound = $entry(function(val: string): string | IXholon {
  if (val === undefined) {
    //return this.@org.primordion.xholon.base.IDecoration::getSound()();
    return "";
  }
  else {
    //this.@org.primordion.xholon.base.IDecoration::setSound(Ljava/lang/String;)(val);
    //return this;
    return {};
  }
});

/**
 * childrenAsCsv
 * @param nameTemplate
 * @param separator
 * @returns csv
 * @example
 *     var root = xh.root();
 *     console.log(root.first().childrenAsCsv());
 *     console.log(root.first().childrenAsCsv("R^^^^^","|"));
 *     console.log(root.first().childrenAsCsv("R^^^^^").split(","));
 *     console.log(root.first().childrenAsCsv("R^^^^^").split(",").sort());
 */
api.childrenAsCsv = $entry(function(nameTemplate: string, separator: string): string {
  if (nameTemplate === undefined) {nameTemplate = null;}
  if (separator === undefined) {separator = null;}
  //return this.@org.primordion.xholon.base.IXholon::getChildrenAsCsv(Ljava/lang/String;Ljava/lang/String;)(nameTemplate, separator);
  return "";
});

/**
 * siblingsAsCsv
 * @param nameTemplate
 * @param separator
 * @returns csv
 * @example
 *     $wnd.xh.root().first().first().next().siblingsAsCsv("R^^^^^","|").split("|").sort();
 */
api.siblingsAsCsv = $entry(function(nameTemplate: string, separator: string): string {
  if (nameTemplate === undefined) {nameTemplate = null;}
  if (separator === undefined) {separator = null;}
  //return this.@org.primordion.xholon.base.IXholon::getSiblingsAsCsv(Ljava/lang/String;Ljava/lang/String;)(nameTemplate, separator);
  return "";
});

/**
 * includes
 * @param targetStr
 * @param nameTemplate
 * @param separator
 * @returns true or false
 * @example
 *     var bool = node.includes("one,two", "R^^^^^", ",");
 *     var bool = root.first().includes("one,three,two", "R^^^^^", ","); bool // true
 *     var bool = root.first().includes("example,example,example", "^^c^^^", ","); bool // true
 */
api.includes = $entry(function(targetStr: string, nameTemplate: string, separator: string): boolean {})

/**
 * arrayify
 * @returns this
 * @example
 *     console.log($wnd.xh.root().first().first().next().arrayify());
 */
api.arrayify = $entry(function(): IXholon {
  var ix = 0;
  var node = this.first();
  while (node) {
    this[ix++] = node;
    node = node.next();
  }
  this.length = ix;
  return this;
});

/**
 * unarrayify - reverse the effect of arrayify()
 * @returns this
 * @example
 *     console.log($wnd.xh.root().first().first().next().unarrayify());
 */
api.unarrayify = $entry(function(): IXholon {
  var ix = 0;
  var node = this.first();
  while (node) {
    delete this[ix++];
    node = node.next();
  }
  delete this.length;
  return this;
});

/**
 * childrenAsArray
 * @returns an Array
 * @example
 *     var childarr = xh.root().childrenAsArray();
 */
api.childrenAsArray = $entry(function(): Array {
  if (this.length) {
    return Array.prototype.slice.call(this);
  }
  else {
    var arr = [];
    var node = this.first();
    while (node) {
      arr.push(node);
      node = node.next();
    }
    return arr;
  }
});

/**
 * subtreeAsArray
 * @returns an Array
 * @example
 *     var childarr = xh.root().subtreeAsArray();
 */
api.subtreeAsArray = $entry(function(): Array {
  var starr = [];
  var recurse = function(pnode) {
    starr.push(pnode);
    var node = pnode.first();
    while (node) {
      recurse(node);
      node = node.next();
    }
  }
  recurse(this);
  return starr;
});

/**
 * cache - move children to an array
 * 2 possibilities:
 *  (1) move children to this.arrayify()
 *  (2) move children to a new array called ccache
 * TODO Avatar can crash the page if it tries to exit from a cache; it retains its contextNode
 * @param - destination
 * @returns this
 * @example
 *     var childarr = xh.root().cache();
 */
api.cache = $entry(function(destination: IXholon): IXholon {
  if (destination === undefined) {destination = "arrayify";} // "arrayify" or "ccache"
  switch (destination) {
  case "ccache":
    this.ccache = this.childrenAsArray();
    this.ccache.map(function(node) {node.remove();});
    break;
  case "arrayify":
  default:
    if (!this.length) {
      this.arrayify();
    }
    for (var i = 0; i < this.length; i++) {
      this[i].remove();
    }
    break;
  }
  return this;
});

/**
 * uncache - reverse the effects of cache()
 * @param source - "ccache" or "arrayify"
 * @returns this
 */
api.uncache = $entry(function(source: string): IXholon {
  if (source === undefined) {source = "arrayify";} // "arrayify" or "ccache"
  switch (source) {
  case "ccache":
    if (this.ccache && this.ccache.length) {
      var len = this.ccache.length;
      for (var i = 0; i < len; i++) {
        this.append(this.ccache.shift());
      }
      delete this.ccache;
    }
    break;
  case "arrayify":
  default:
    if (this.length) {
      for (var i = 0; i < this.length; i++) {
        this.append(this[i]);
        delete this[i];
      }
      delete this.length;
    }
    break;
  }
  return this;
});

/**
 * javaClassnames - Get Java class name, and optionally all Java superclass names
 * @param superclasses - true or false  whether or not to include superclass names
 * @returns comma-separated string ex:  
 * "org.primordion.user.app.helloworldjnlp.XhHelloWorld,org.primordion.xholon.base.XholonWithPorts,org.primordion.xholon.base.Xholon,java.lang.Object"
 * @example
 *     $wnd.xh.app().javaClassnames(true).split(",").reverse();
 */
api.javaClassnames  = $entry(function(superclasses: boolean): string {
  //if (superclasses === undefined) {superclasses = false;}
  //var clazz = this.@org.primordion.xholon.base.IXholon::getClass()();
  //var str = clazz.@java.lang.Class::getName()();
  //if (superclasses) {
    //while (clazz) {
    //  clazz = clazz.@java.lang.Class::getSuperclass()();
    //  if (clazz) {
    //    str += "," + clazz.@java.lang.Class::getName()();
    //  }
    //}
  //}
  return "";
});

/**
 * treeSize - Get size of complete subtree including this node.
 * @returns a Number
 */
api.treeSize = $entry(function(): number {
  //return this.@org.primordion.xholon.base.IXholon::treeSize()();
  return 0;
});

/**
 * numChildren - Get number of immediate children.
 * @param deep
 * @returns 
 */
api.numChildren = $entry(function(deep: boolean | string) {
  if (deep === undefined) {deep = false;}
  else {
    if ((deep == true) || (deep == "true")) {deep = true;}
    else {deep = false;}
  }
  //return this.@org.primordion.xholon.base.IXholon::getNumChildren(Z)(deep);
  return 0;
});

/**
 * numbering - Get this node's numbering.
 * @returns 
 */
api.numbering = $entry(function(): any {
  //return this.@org.primordion.xholon.base.IXholon::getNumbering()();
  return 0;
});

/**
 * xhnode2jsobj - Get a cloneable JavaScript Object (JSO) version of a Xholon node.  2025 Aug 19
 * @returns the current node as a JSO
 */
api.xhnode2jsobj = $entry(function(): Object {});

/**
 * xhnode2json - Get a JSON version of a Xholon node.  2025 Aug 19
 * @param space - a String or Number define the spacing for the JSON text; default is {  }
 * @returns the current node as a JSON string
 * @example
 * var hello = xh.root().first();
 * console.log(hello.xhnode2json(2));
 * console.log(hello.xhnode2json(""));
 * @example
 * var hello = xh.root().first();
 * var jsobj = hello.xhnode2jsobj();
 * console.log(jsobj);
 * var json = hello.xhnode2json();
 * console.log(json);
 * 
 * var world = hello.next();
 * var jsobj2 = world.xhnode2jsobj();
 * console.log(jsobj2);
 * var json2 = world.xhnode2json();
 * console.log(json2);
 */
api.xhnode2json = $entry(function(): string {});

