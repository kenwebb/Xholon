/**
 * Based on the R tidyverse dplyr package.
 * xhdplr.js
 * Ken Webb  February 9, 2019
 * MIT License, Copyright (C) 2019 Ken Webb
 * 
 * https://dplyr.tidyverse.org/
dplyr is a grammar of data manipulation, providing a consistent set of verbs that help you solve the most common data manipulation challenges:
    mutate() adds new variables that are functions of existing variables
    select() picks variables based on their names.
    filter() picks cases based on their values.
    summarise() reduces multiple values down to a single summary.
    arrange() changes the ordering of the rows.
 * 
 * possibly, pass in a complete R statement:
var rstmnt = `
flights %>%
  group_by(year, month, day) %>%
  select(arr_delay, dep_delay) %>%
  summarise(
    arr = mean(arr_delay, na.rm = TRUE),
    dep = mean(dep_delay, na.rm = TRUE)
  ) %>%
  filter(arr > 30 | dep > 30)
`;
var result = xh.dplyr(rstmnt);
 * 
 * maybe first parse the rstmnt to JSON or JavaScript Object
 * 
 * maybe use an existing JavaScript library:
 * https://github.com/search?l=JavaScript&q=dplyr&type=Repositories
 * https://github.com/hamilton/ply.js
 * https://github.com/rgertenbach/JSplyr
 * https://github.com/rpucella/dplyrJS
*/

if (typeof xh == "undefined") {
  xh = {};
}

xh.dplyr = function(rstmnt) {
  
  /**
   * Adds new variables that are functions of existing variables.
   * https://dplyr.tidyverse.org/reference/mutate.html
mtcars %>%
  mutate(displ_l = disp / 61.0237, x = y * 2)
   * @param jsobj an IXholon object, or a JavaScript array
   * @return a JavaScript array
   */
  var mutate = function(jsobj) {
    if (typeof jsobj == "undefined") {return [];}
    var jsarr = [];
    if (xh.isXholonNode(jsobj)) {
      jsarr = jsobj.childrenAsArray();
    }
    return [];
  };
  
}
