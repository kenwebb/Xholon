/**
W. Ross Ashby, Introduction to Cybernetics, 1956
 */

// Chapter 1 - WHAT IS NEW
const chap01 = (x) => {
    console.log(x);
}

// Chapter 2 - CHANGE test
const chap02test = (x) => {

  const test = (y) => {
    return y + 1;
  }
  console.log(test(x));
  return;
}

// Chapter 2 - CHANGE
const chap02 = () => {

  // 2/2 simple example - under the influence of sunshine, pale skin changes to dark skin
  const ex2_2 = (sunshine, skin) => {
    return sunshine ? skin == "pale" ? "dark" : skin : skin;
  }
  console.log(`pale skin -> ${ex2_2(true, "pale")} skin`);
  // OR
  /**
   * Something, the pale skin, is acted on by a factor, the sunshine, and is changed to dark skin.
   * operand - that which is acted on, the pale skin
   * operator - the factor
   * transform - what the operand is changed to
   */
  const sunshine = (skin) => {return skin == "pale" ? "dark" : skin}
  console.log("under the influence of sunshine, ");
  console.log(`pale skin -> ${sunshine("pale")} skin`);
  console.log(`dark skin -> ${sunshine("dark")} skin`);
  // end 2/2

  // 2/3 TRANSFORMATION
  const exposure_to_sunshine = (operand) => {
    const transformation = {
      "cold soil": "warm_soil",
      "unexposed photographic plate": "exposed plate",
      "coloured pigment": "bleached pigment"
    };
    //const transform = transformation[operand];
    return transformation[operand];
  }
  console.log(`exposure_to_sunshine of cold_soil -> ${exposure_to_sunshine("cold soil")}`);
  // end 2/3

  // 2/3 simple encoding
  const encode = letter => letter == "Z" ? "A" : String.fromCharCode(letter.charCodeAt(0) + 1);
  const encodeWord = word => word.split("").map((item) => encode(item), []).join("");
  //console.log(`encoded value of A is ${encode("A")}`);
  //console.log(`encoded value of Z is ${encode("Z")}`);
  console.log("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((item) => encode(item), []).join(""));
  console.log(encodeWord("CAT")); // DBU

  // 2/5 a transformation may have an infinite number of discrete operands
  const plus3 = n => n + 3;
  const n = [1,2,3,4];
  console.log(n.map((item) => plus3(item), []).join(","));

  // 2/9 identity
  const identity = n => n;
  console.log(identity(13));

  // 2/10 Representation by matrix
  /*
Write the operands in a horizontal row,
and the possible transforms in a column below and to the left,
so that they form two sides of a rectangle.

| A B C
v A C C

v | A B C
---------
A | + 0 0
B | 0 0 0
C | 0 + +

TODO write a function that creates the matrix
  */
  const operands = ["A", "B", "C"]; // 3 columns
  const transforms = ["A", "C", "C"]; // 3 rows
  const pairs = [["A","A"],["B","C"],["C","C"]]; // TODO ?


  // 2/10 end

   return;
}

// test
chap01(17);
chap02test(17);
chap02();
