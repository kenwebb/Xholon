/**
 * Island Game scripts, for Luke and Dylan.
 * Typically, drag a script from an editor, to the d3cp portrayal of the Avatar/Castaway's current location (ex: a LandCell)
 * Ken
 * September 27, 2021
 */

const str1 = `
<script>console.log("TESTING");</script>
`

const str2 = `
<script>this.println(this.parent().name());</script>
`

(() => {this.println(this.parent().name());})() // NO

((node) => {
  node.println(node.parent().name());
  return node.name();
})($wnd.xh.avatar())

const str3 = `
<script>
const gridCell = this.parent();
this.println(gridCell.name());
gridCell.xhc("CoastCell");
this.println(gridCell.name());
</script>
`

const str5 = `
<Fish/>
`

// Pool for/with Fish  4x4
// TODO maybe use an Array
const str6 = `
<script celltype="CoastCell">
const celltype = this.celltype;
const gridCell = this.parent();
gridCell.xhc(celltype);
gridCell.next().xhc(celltype);
gridCell.port(2).xhc(celltype);
gridCell.port(2).next().xhc(celltype);
</script>
`

// this works
const str7 = `
<script one="1111">
this.parent().println(this.one);
</script>
`

// River
const str8 = `
<script celltype="CoastCell" portnum="3">
const celltype = this.celltype;
const portnum = this.portnum;
let gridCell = this.parent();
const initialXhc = gridCell.xhc();
while (gridCell.xhc() === initialXhc) {
  gridCell.xhc(celltype);
  gridCell = gridCell.port(portnum);
}
</script>
`
// GridCellPattern row 40 col 45
// TODO use current Avatar location if xpos and/or ypos is missing or has value -1
// <GridCellPattern roleName="Isle 10" xpos="45" ypos="40" islandID="0"><![CDATA[
/*
........L......
..CCCCCLLLLCCC.
...............
*/
const str9 = `
<GridCellPatterns>
<GridCellPattern><![CDATA[
LCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCLCL
]]></GridCellPattern>
<GridCellPattern><![CDATA[
.........
LLLLLLLL.
.......L.
.LLLLL.L.
.L...L.L.
.L.LLL.L.
.L.....L.
.LLLLLLL.
.........
]]></GridCellPattern>
<script nextprev="next" gcpIX="2"><![CDATA[
  const gcps = this.parent();
  const xpathexpr = `GridCellPattern[${Number(this.gcpIX)}]`;
  gcps.println(xpathexpr);
  const gcp = gcps.xpath(xpathexpr); //.first();
  const gcpstr = gcp.text().trim();
  const gcparr = gcpstr.split("\n");
  gcps.println(`${gcp.role()} ${gcp.xpos}:${gcp.ypos}\n${gcpstr}`);
  
  const row = gcp.ypos || (gcp.ypos == -1) ? gcps.xpath("../../../FieldRow[" + gcp.ypos + "]") : null;
  gcps.println(`${row}`);
  var fcol = row ? row.xpath("*[" + gcp.xpos + "]") : gcps.parent();
  gcps.println(`${fcol}`);
  var col = fcol;
  
  for (var i = 0; i < gcparr.length; i++) {
    var gcpline = gcparr[i].trim();
    gcps.println(gcpline);
    for (var j = 0; j < gcpline.length; j++) {
      switch (gcpline[j]) {
      case "L":
        col.xhc("LandCell");
        break;
      case "C":
        col.xhc("CoastCell");
        break;
      case ".":
        col.xhc("OceanCell");
        break;
      default:
        break;
      }
      col = this.nextprev === "next" ? col.port(1) : col.port(3);
    }
    fcol = fcol.port(2);
    col = fcol;
  }
  
  gcps.remove();
]]></script>
</GridCellPatterns>
`

// Spiral
// TODO 
const str10 = `
<GridCellPatterns>
<GridCellPattern><![CDATA[
.........
LLLLLLLL.
.......L.
.LLLLL.L.
.L...L.L.
.L.LLL.L.
.L.....L.
.LLLLLLL.
.........
]]></GridCellPattern>
<script nextprev="next"><![CDATA[

]]></script>
</GridCellPatterns>
`

