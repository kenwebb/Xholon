/**
Ken Webb
29 June 2023

xhWbTossEditors

WARNING:
this code causes the workbook to stop functioning

TODO:
for now, only remove the editor value

TODO:
another .js file that adds the tossed stuff back in
 */


(() => {
  // Editor indexes
  const ED_NOTES = 0;
  const ED_MD = 1;
  const ED_PARAMS = 2; // optional params editor
  const ED_IH = 3;
  const ED_CD = 4;
  const ED_CSH = 5;
  // plus 2 or more script language editors
  //const ED_SVG = 7;

  const arrEd = [ED_IH, ED_CD, ED_CSH, 6, 7, 8, 9, 10];
  const arrCss = ["#xhedih", "#xhedcd", "#xhedcsh", "#xhedsvg", "", "", "", ""];

  const toss = (editor, ix, css) => {
    editor[ix].setValue("");
    // this causes the workbook to stop functioning
    //document.querySelector(css).style.display = "none";
  }

  const editor = $.fn.xholonWorkbook("getEditor");
  
  for (var i = 0; i < arrEd.length; i++) {
    toss(editor, arrEd[i], arrCss[i]);
  }
})()

