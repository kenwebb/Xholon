/**
 * Binary Tree with Grid - attempt 2
 * Ken Webb
 * 17 May 2023
 * ChatGPT
 */

(() => {
// 1
const nodeSet = new Set();

for (let i = 1; i <= 120; i++) {
  const node = { id: i, name: `Node ${i}` };
  nodeSet.add(node);
}

console.log(nodeSet);

// 2
const nodeArray = Array.from(nodeSet);

function constructBalancedBinaryTree(nodes) {
  if (nodes.length === 0) {
    return null;
  }

  const midIndex = Math.floor(nodes.length / 2);
  const rootNode = nodes[midIndex];

  rootNode.left = constructBalancedBinaryTree(nodes.slice(0, midIndex));
  rootNode.right = constructBalancedBinaryTree(nodes.slice(midIndex + 1));

  return rootNode;
}

const balancedBinaryTree = constructBalancedBinaryTree(nodeArray);
console.log(balancedBinaryTree);

// 3
function generateDotCode(node) {
  let dotCode = '';

  if (node) {
    dotCode += `"Node${node.id}" [label="${node.name}"];\n`;

    if (node.left) {
      dotCode += generateDotCode(node.left);
      dotCode += `"Node${node.id}" -> "Node${node.left.id}" [label="Left"];\n`;
    }

    if (node.right) {
      dotCode += generateDotCode(node.right);
      dotCode += `"Node${node.id}" -> "Node${node.right.id}" [label="Right"];\n`;
    }
  }

  return dotCode;
}

const dotCode = `digraph BalancedBinaryTree {
  node [shape=circle];
  ${generateDotCode(balancedBinaryTree)}
}`;
console.log(dotCode);

// 4
function createGrid(nodes, numRows, numColumns) {
  const grid = [];
  let index = 0;

  for (let row = 0; row < numRows; row++) {
    const gridRow = [];
    
    for (let column = 0; column < numColumns; column++) {
      if (index < nodes.length) {
        gridRow.push(nodes[index]);
        index++;
      } else {
        gridRow.push(null);
      }
    }

    grid.push(gridRow);
  }

  return grid;
}

const grid = createGrid(nodeArray, 10, 12);
console.log(grid);
})()

/*
digraph BalancedBinaryTree {
  node [shape=circle];
  "Node61" [label="Node 61"];
"Node31" [label="Node 31"];
"Node16" [label="Node 16"];
"Node8" [label="Node 8"];
"Node4" [label="Node 4"];
"Node2" [label="Node 2"];
"Node1" [label="Node 1"];
"Node2" -> "Node1" [label="Left"];
"Node3" [label="Node 3"];
"Node2" -> "Node3" [label="Right"];
"Node4" -> "Node2" [label="Left"];
"Node6" [label="Node 6"];
"Node5" [label="Node 5"];
"Node6" -> "Node5" [label="Left"];
"Node7" [label="Node 7"];
"Node6" -> "Node7" [label="Right"];
"Node4" -> "Node6" [label="Right"];
"Node8" -> "Node4" [label="Left"];
"Node12" [label="Node 12"];
"Node10" [label="Node 10"];
"Node9" [label="Node 9"];
"Node10" -> "Node9" [label="Left"];
"Node11" [label="Node 11"];
"Node10" -> "Node11" [label="Right"];
"Node12" -> "Node10" [label="Left"];
"Node14" [label="Node 14"];
"Node13" [label="Node 13"];
"Node14" -> "Node13" [label="Left"];
"Node15" [label="Node 15"];
"Node14" -> "Node15" [label="Right"];
"Node12" -> "Node14" [label="Right"];
"Node8" -> "Node12" [label="Right"];
"Node16" -> "Node8" [label="Left"];
"Node24" [label="Node 24"];
"Node20" [label="Node 20"];
"Node18" [label="Node 18"];
"Node17" [label="Node 17"];
"Node18" -> "Node17" [label="Left"];
"Node19" [label="Node 19"];
"Node18" -> "Node19" [label="Right"];
"Node20" -> "Node18" [label="Left"];
"Node22" [label="Node 22"];
"Node21" [label="Node 21"];
"Node22" -> "Node21" [label="Left"];
"Node23" [label="Node 23"];
"Node22" -> "Node23" [label="Right"];
"Node20" -> "Node22" [label="Right"];
"Node24" -> "Node20" [label="Left"];
"Node28" [label="Node 28"];
"Node26" [label="Node 26"];
"Node25" [label="Node 25"];
"Node26" -> "Node25" [label="Left"];
"Node27" [label="Node 27"];
"Node26" -> "Node27" [label="Right"];
"Node28" -> "Node26" [label="Left"];
"Node30" [label="Node 30"];
"Node29" [label="Node 29"];
"Node30" -> "Node29" [label="Left"];
"Node28" -> "Node30" [label="Right"];
"Node24" -> "Node28" [label="Right"];
"Node16" -> "Node24" [label="Right"];
"Node31" -> "Node16" [label="Left"];
"Node46" [label="Node 46"];
"Node39" [label="Node 39"];
"Node35" [label="Node 35"];
"Node33" [label="Node 33"];
"Node32" [label="Node 32"];
"Node33" -> "Node32" [label="Left"];
"Node34" [label="Node 34"];
"Node33" -> "Node34" [label="Right"];
"Node35" -> "Node33" [label="Left"];
"Node37" [label="Node 37"];
"Node36" [label="Node 36"];
"Node37" -> "Node36" [label="Left"];
"Node38" [label="Node 38"];
"Node37" -> "Node38" [label="Right"];
"Node35" -> "Node37" [label="Right"];
"Node39" -> "Node35" [label="Left"];
"Node43" [label="Node 43"];
"Node41" [label="Node 41"];
"Node40" [label="Node 40"];
"Node41" -> "Node40" [label="Left"];
"Node42" [label="Node 42"];
"Node41" -> "Node42" [label="Right"];
"Node43" -> "Node41" [label="Left"];
"Node45" [label="Node 45"];
"Node44" [label="Node 44"];
"Node45" -> "Node44" [label="Left"];
"Node43" -> "Node45" [label="Right"];
"Node39" -> "Node43" [label="Right"];
"Node46" -> "Node39" [label="Left"];
"Node54" [label="Node 54"];
"Node50" [label="Node 50"];
"Node48" [label="Node 48"];
"Node47" [label="Node 47"];
"Node48" -> "Node47" [label="Left"];
"Node49" [label="Node 49"];
"Node48" -> "Node49" [label="Right"];
"Node50" -> "Node48" [label="Left"];
"Node52" [label="Node 52"];
"Node51" [label="Node 51"];
"Node52" -> "Node51" [label="Left"];
"Node53" [label="Node 53"];
"Node52" -> "Node53" [label="Right"];
"Node50" -> "Node52" [label="Right"];
"Node54" -> "Node50" [label="Left"];
"Node58" [label="Node 58"];
"Node56" [label="Node 56"];
"Node55" [label="Node 55"];
"Node56" -> "Node55" [label="Left"];
"Node57" [label="Node 57"];
"Node56" -> "Node57" [label="Right"];
"Node58" -> "Node56" [label="Left"];
"Node60" [label="Node 60"];
"Node59" [label="Node 59"];
"Node60" -> "Node59" [label="Left"];
"Node58" -> "Node60" [label="Right"];
"Node54" -> "Node58" [label="Right"];
"Node46" -> "Node54" [label="Right"];
"Node31" -> "Node46" [label="Right"];
"Node61" -> "Node31" [label="Left"];
"Node91" [label="Node 91"];
"Node76" [label="Node 76"];
"Node69" [label="Node 69"];
"Node65" [label="Node 65"];
"Node63" [label="Node 63"];
"Node62" [label="Node 62"];
"Node63" -> "Node62" [label="Left"];
"Node64" [label="Node 64"];
"Node63" -> "Node64" [label="Right"];
"Node65" -> "Node63" [label="Left"];
"Node67" [label="Node 67"];
"Node66" [label="Node 66"];
"Node67" -> "Node66" [label="Left"];
"Node68" [label="Node 68"];
"Node67" -> "Node68" [label="Right"];
"Node65" -> "Node67" [label="Right"];
"Node69" -> "Node65" [label="Left"];
"Node73" [label="Node 73"];
"Node71" [label="Node 71"];
"Node70" [label="Node 70"];
"Node71" -> "Node70" [label="Left"];
"Node72" [label="Node 72"];
"Node71" -> "Node72" [label="Right"];
"Node73" -> "Node71" [label="Left"];
"Node75" [label="Node 75"];
"Node74" [label="Node 74"];
"Node75" -> "Node74" [label="Left"];
"Node73" -> "Node75" [label="Right"];
"Node69" -> "Node73" [label="Right"];
"Node76" -> "Node69" [label="Left"];
"Node84" [label="Node 84"];
"Node80" [label="Node 80"];
"Node78" [label="Node 78"];
"Node77" [label="Node 77"];
"Node78" -> "Node77" [label="Left"];
"Node79" [label="Node 79"];
"Node78" -> "Node79" [label="Right"];
"Node80" -> "Node78" [label="Left"];
"Node82" [label="Node 82"];
"Node81" [label="Node 81"];
"Node82" -> "Node81" [label="Left"];
"Node83" [label="Node 83"];
"Node82" -> "Node83" [label="Right"];
"Node80" -> "Node82" [label="Right"];
"Node84" -> "Node80" [label="Left"];
"Node88" [label="Node 88"];
"Node86" [label="Node 86"];
"Node85" [label="Node 85"];
"Node86" -> "Node85" [label="Left"];
"Node87" [label="Node 87"];
"Node86" -> "Node87" [label="Right"];
"Node88" -> "Node86" [label="Left"];
"Node90" [label="Node 90"];
"Node89" [label="Node 89"];
"Node90" -> "Node89" [label="Left"];
"Node88" -> "Node90" [label="Right"];
"Node84" -> "Node88" [label="Right"];
"Node76" -> "Node84" [label="Right"];
"Node91" -> "Node76" [label="Left"];
"Node106" [label="Node 106"];
"Node99" [label="Node 99"];
"Node95" [label="Node 95"];
"Node93" [label="Node 93"];
"Node92" [label="Node 92"];
"Node93" -> "Node92" [label="Left"];
"Node94" [label="Node 94"];
"Node93" -> "Node94" [label="Right"];
"Node95" -> "Node93" [label="Left"];
"Node97" [label="Node 97"];
"Node96" [label="Node 96"];
"Node97" -> "Node96" [label="Left"];
"Node98" [label="Node 98"];
"Node97" -> "Node98" [label="Right"];
"Node95" -> "Node97" [label="Right"];
"Node99" -> "Node95" [label="Left"];
"Node103" [label="Node 103"];
"Node101" [label="Node 101"];
"Node100" [label="Node 100"];
"Node101" -> "Node100" [label="Left"];
"Node102" [label="Node 102"];
"Node101" -> "Node102" [label="Right"];
"Node103" -> "Node101" [label="Left"];
"Node105" [label="Node 105"];
"Node104" [label="Node 104"];
"Node105" -> "Node104" [label="Left"];
"Node103" -> "Node105" [label="Right"];
"Node99" -> "Node103" [label="Right"];
"Node106" -> "Node99" [label="Left"];
"Node114" [label="Node 114"];
"Node110" [label="Node 110"];
"Node108" [label="Node 108"];
"Node107" [label="Node 107"];
"Node108" -> "Node107" [label="Left"];
"Node109" [label="Node 109"];
"Node108" -> "Node109" [label="Right"];
"Node110" -> "Node108" [label="Left"];
"Node112" [label="Node 112"];
"Node111" [label="Node 111"];
"Node112" -> "Node111" [label="Left"];
"Node113" [label="Node 113"];
"Node112" -> "Node113" [label="Right"];
"Node110" -> "Node112" [label="Right"];
"Node114" -> "Node110" [label="Left"];
"Node118" [label="Node 118"];
"Node116" [label="Node 116"];
"Node115" [label="Node 115"];
"Node116" -> "Node115" [label="Left"];
"Node117" [label="Node 117"];
"Node116" -> "Node117" [label="Right"];
"Node118" -> "Node116" [label="Left"];
"Node120" [label="Node 120"];
"Node119" [label="Node 119"];
"Node120" -> "Node119" [label="Left"];
"Node118" -> "Node120" [label="Right"];
"Node114" -> "Node118" [label="Right"];
"Node106" -> "Node114" [label="Right"];
"Node91" -> "Node106" [label="Right"];
"Node61" -> "Node91" [label="Right"];

}
*/

// http://www.webgraphviz.com
/*
<svg width="6081pt" height="998pt" viewBox="0.00 0.00 6081.00 998.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph1" class="graph" transform="scale(1 1) rotate(0) translate(4 994)">
<title>BalancedBinaryTree</title>
<polygon fill="white" stroke="white" points="-4,5 -4,-994 6078,-994 6078,5 -4,5"></polygon>
<!-- Node61 -->
<g id="node1" class="node"><title>Node61</title>
<ellipse fill="none" stroke="black" cx="3242" cy="-946" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3242" y="-941.8" font-family="Times,serif" font-size="14.00">Node 61</text>
</g>
<!-- Node31 -->
<g id="node2" class="node"><title>Node31</title>
<ellipse fill="none" stroke="black" cx="2400" cy="-804" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2400" y="-799.8" font-family="Times,serif" font-size="14.00">Node 31</text>
</g>
<!-- Node61&#45;&gt;Node31 -->
<g id="edge120" class="edge"><title>Node61-&gt;Node31</title>
<path fill="none" stroke="black" d="M3198.5,-937.768C3056.87,-914.218 2609.1,-839.768 2453.73,-813.934"></path>
<polygon fill="black" stroke="black" points="2453.93,-810.419 2443.49,-812.231 2452.78,-817.324 2453.93,-810.419"></polygon>
<text text-anchor="middle" x="2883.66" y="-870.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node91 -->
<g id="node122" class="node"><title>Node91</title>
<ellipse fill="none" stroke="black" cx="3757" cy="-804" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3757" y="-799.8" font-family="Times,serif" font-size="14.00">Node 91</text>
</g>
<!-- Node61&#45;&gt;Node91 -->
<g id="edge238" class="edge"><title>Node61-&gt;Node91</title>
<path fill="none" stroke="black" d="M3284.58,-933.424C3378.46,-907.905 3602.93,-846.882 3704.95,-819.149"></path>
<polygon fill="black" stroke="black" points="3706,-822.492 3714.73,-816.491 3704.16,-815.737 3706,-822.492"></polygon>
<text text-anchor="middle" x="3546.56" y="-870.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node16 -->
<g id="node3" class="node"><title>Node16</title>
<ellipse fill="none" stroke="black" cx="1226" cy="-657" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1226" y="-652.8" font-family="Times,serif" font-size="14.00">Node 16</text>
</g>
<!-- Node31&#45;&gt;Node16 -->
<g id="edge60" class="edge"><title>Node31-&gt;Node16</title>
<path fill="none" stroke="black" d="M2356.12,-797.58C2174.15,-775.105 1479.07,-689.257 1279.73,-664.636"></path>
<polygon fill="black" stroke="black" points="1280.14,-661.16 1269.79,-663.408 1279.28,-668.108 1280.14,-661.16"></polygon>
<text text-anchor="middle" x="1895.66" y="-728.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node46 -->
<g id="node63" class="node"><title>Node46</title>
<ellipse fill="none" stroke="black" cx="2400" cy="-657" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2400" y="-652.8" font-family="Times,serif" font-size="14.00">Node 46</text>
</g>
<!-- Node31&#45;&gt;Node46 -->
<g id="edge118" class="edge"><title>Node31-&gt;Node46</title>
<path fill="none" stroke="black" d="M2400,-759.888C2400,-744.685 2400,-727.407 2400,-711.454"></path>
<polygon fill="black" stroke="black" points="2403.5,-711.196 2400,-701.196 2396.5,-711.196 2403.5,-711.196"></polygon>
<text text-anchor="middle" x="2415.56" y="-728.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node8 -->
<g id="node4" class="node"><title>Node8</title>
<ellipse fill="none" stroke="black" cx="577" cy="-505" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="577" y="-500.8" font-family="Times,serif" font-size="14.00">Node 8</text>
</g>
<!-- Node16&#45;&gt;Node8 -->
<g id="edge30" class="edge"><title>Node16-&gt;Node8</title>
<path fill="none" stroke="black" d="M1183.17,-646.1C1067.05,-619.263 746.828,-545.252 624.948,-517.082"></path>
<polygon fill="black" stroke="black" points="625.679,-513.659 615.148,-514.817 624.103,-520.479 625.679,-513.659"></polygon>
<text text-anchor="middle" x="952.659" y="-576.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node24 -->
<g id="node34" class="node"><title>Node24</title>
<ellipse fill="none" stroke="black" cx="1226" cy="-505" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1226" y="-500.8" font-family="Times,serif" font-size="14.00">Node 24</text>
</g>
<!-- Node16&#45;&gt;Node24 -->
<g id="edge58" class="edge"><title>Node16-&gt;Node24</title>
<path fill="none" stroke="black" d="M1226,-612.614C1226,-595.906 1226,-576.635 1226,-559.112"></path>
<polygon fill="black" stroke="black" points="1229.5,-559.029 1226,-549.029 1222.5,-559.03 1229.5,-559.029"></polygon>
<text text-anchor="middle" x="1241.56" y="-576.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node4 -->
<g id="node5" class="node"><title>Node4</title>
<ellipse fill="none" stroke="black" cx="279" cy="-353" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="279" y="-348.8" font-family="Times,serif" font-size="14.00">Node 4</text>
</g>
<!-- Node8&#45;&gt;Node4 -->
<g id="edge14" class="edge"><title>Node8-&gt;Node4</title>
<path fill="none" stroke="black" d="M542.232,-486.5C487.727,-459.064 382.253,-405.973 322.696,-375.994"></path>
<polygon fill="black" stroke="black" points="324.052,-372.759 313.546,-371.389 320.905,-379.011 324.052,-372.759"></polygon>
<text text-anchor="middle" x="457.659" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node12 -->
<g id="node19" class="node"><title>Node12</title>
<ellipse fill="none" stroke="black" cx="577" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="577" y="-348.8" font-family="Times,serif" font-size="14.00">Node 12</text>
</g>
<!-- Node8&#45;&gt;Node12 -->
<g id="edge28" class="edge"><title>Node8-&gt;Node12</title>
<path fill="none" stroke="black" d="M577,-465.761C577,-448.029 577,-426.655 577,-407.368"></path>
<polygon fill="black" stroke="black" points="580.5,-407.205 577,-397.205 573.5,-407.205 580.5,-407.205"></polygon>
<text text-anchor="middle" x="592.559" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node2 -->
<g id="node6" class="node"><title>Node2</title>
<ellipse fill="none" stroke="black" cx="135" cy="-201" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="135" y="-196.8" font-family="Times,serif" font-size="14.00">Node 2</text>
</g>
<!-- Node4&#45;&gt;Node2 -->
<g id="edge6" class="edge"><title>Node4-&gt;Node2</title>
<path fill="none" stroke="black" d="M252.252,-324.138C228.685,-299.588 194.239,-263.707 168.776,-237.183"></path>
<polygon fill="black" stroke="black" points="171.299,-234.757 161.849,-229.967 166.249,-239.605 171.299,-234.757"></polygon>
<text text-anchor="middle" x="227.659" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node6 -->
<g id="node12" class="node"><title>Node6</title>
<ellipse fill="none" stroke="black" cx="279" cy="-201" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="279" y="-196.8" font-family="Times,serif" font-size="14.00">Node 6</text>
</g>
<!-- Node4&#45;&gt;Node6 -->
<g id="edge12" class="edge"><title>Node4-&gt;Node6</title>
<path fill="none" stroke="black" d="M279,-313.761C279,-294.529 279,-271.013 279,-250.522"></path>
<polygon fill="black" stroke="black" points="282.5,-250.43 279,-240.43 275.5,-250.43 282.5,-250.43"></polygon>
<text text-anchor="middle" x="294.559" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node1 -->
<g id="node7" class="node"><title>Node1</title>
<ellipse fill="none" stroke="black" cx="39" cy="-49" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="39" y="-44.8" font-family="Times,serif" font-size="14.00">Node 1</text>
</g>
<!-- Node2&#45;&gt;Node1 -->
<g id="edge2" class="edge"><title>Node2-&gt;Node1</title>
<path fill="none" stroke="black" d="M114.169,-167.452C99.8282,-145.044 80.6623,-115.097 65.2729,-91.0514"></path>
<polygon fill="black" stroke="black" points="68.1285,-89.0203 59.7899,-82.4842 62.2325,-92.7937 68.1285,-89.0203"></polygon>
<text text-anchor="middle" x="104.659" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node3 -->
<g id="node9" class="node"><title>Node3</title>
<ellipse fill="none" stroke="black" cx="135" cy="-49" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="135" y="-44.8" font-family="Times,serif" font-size="14.00">Node 3</text>
</g>
<!-- Node2&#45;&gt;Node3 -->
<g id="edge4" class="edge"><title>Node2-&gt;Node3</title>
<path fill="none" stroke="black" d="M135,-161.761C135,-142.529 135,-119.013 135,-98.5216"></path>
<polygon fill="black" stroke="black" points="138.5,-98.4301 135,-88.4301 131.5,-98.4302 138.5,-98.4301"></polygon>
<text text-anchor="middle" x="150.559" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node5 -->
<g id="node13" class="node"><title>Node5</title>
<ellipse fill="none" stroke="black" cx="231" cy="-49" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="231" y="-44.8" font-family="Times,serif" font-size="14.00">Node 5</text>
</g>
<!-- Node6&#45;&gt;Node5 -->
<g id="edge8" class="edge"><title>Node6-&gt;Node5</title>
<path fill="none" stroke="black" d="M267.258,-163.306C260.783,-143.073 252.682,-117.757 245.78,-96.189"></path>
<polygon fill="black" stroke="black" points="249.085,-95.0325 242.704,-86.575 242.418,-97.1659 249.085,-95.0325"></polygon>
<text text-anchor="middle" x="269.659" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node7 -->
<g id="node15" class="node"><title>Node7</title>
<ellipse fill="none" stroke="black" cx="327" cy="-49" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="327" y="-44.8" font-family="Times,serif" font-size="14.00">Node 7</text>
</g>
<!-- Node6&#45;&gt;Node7 -->
<g id="edge10" class="edge"><title>Node6-&gt;Node7</title>
<path fill="none" stroke="black" d="M290.742,-163.306C297.217,-143.073 305.318,-117.757 312.22,-96.189"></path>
<polygon fill="black" stroke="black" points="315.582,-97.1659 315.296,-86.575 308.915,-95.0325 315.582,-97.1659"></polygon>
<text text-anchor="middle" x="321.559" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node10 -->
<g id="node20" class="node"><title>Node10</title>
<ellipse fill="none" stroke="black" cx="524" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="524" y="-196.8" font-family="Times,serif" font-size="14.00">Node 10</text>
</g>
<!-- Node12&#45;&gt;Node10 -->
<g id="edge20" class="edge"><title>Node12-&gt;Node10</title>
<path fill="none" stroke="black" d="M562.518,-311.012C556.094,-292.831 548.475,-271.268 541.716,-252.138"></path>
<polygon fill="black" stroke="black" points="545.005,-250.941 538.373,-242.679 538.405,-253.273 545.005,-250.941"></polygon>
<text text-anchor="middle" x="565.659" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node14 -->
<g id="node26" class="node"><title>Node14</title>
<ellipse fill="none" stroke="black" cx="630" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="630" y="-196.8" font-family="Times,serif" font-size="14.00">Node 14</text>
</g>
<!-- Node12&#45;&gt;Node14 -->
<g id="edge26" class="edge"><title>Node12-&gt;Node14</title>
<path fill="none" stroke="black" d="M591.482,-311.012C597.906,-292.831 605.525,-271.268 612.284,-252.138"></path>
<polygon fill="black" stroke="black" points="615.595,-253.273 615.627,-242.679 608.995,-250.941 615.595,-253.273"></polygon>
<text text-anchor="middle" x="622.559" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node9 -->
<g id="node21" class="node"><title>Node9</title>
<ellipse fill="none" stroke="black" cx="423" cy="-49" rx="39.2918" ry="39.3894"></ellipse>
<text text-anchor="middle" x="423" y="-44.8" font-family="Times,serif" font-size="14.00">Node 9</text>
</g>
<!-- Node10&#45;&gt;Node9 -->
<g id="edge16" class="edge"><title>Node10-&gt;Node9</title>
<path fill="none" stroke="black" d="M499.808,-164.071C484.904,-141.937 465.76,-113.505 450.312,-90.5629"></path>
<polygon fill="black" stroke="black" points="453.078,-88.4038 444.59,-82.0637 447.272,-92.3135 453.078,-88.4038"></polygon>
<text text-anchor="middle" x="491.659" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node11 -->
<g id="node23" class="node"><title>Node11</title>
<ellipse fill="none" stroke="black" cx="524" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="524" y="-44.8" font-family="Times,serif" font-size="14.00">Node 11</text>
</g>
<!-- Node10&#45;&gt;Node11 -->
<g id="edge18" class="edge"><title>Node10-&gt;Node11</title>
<path fill="none" stroke="black" d="M524,-156.614C524,-139.906 524,-120.635 524,-103.112"></path>
<polygon fill="black" stroke="black" points="527.5,-103.029 524,-93.0295 520.5,-103.03 527.5,-103.029"></polygon>
<text text-anchor="middle" x="539.559" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node13 -->
<g id="node27" class="node"><title>Node13</title>
<ellipse fill="none" stroke="black" cx="630" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="630" y="-44.8" font-family="Times,serif" font-size="14.00">Node 13</text>
</g>
<!-- Node14&#45;&gt;Node13 -->
<g id="edge22" class="edge"><title>Node14-&gt;Node13</title>
<path fill="none" stroke="black" d="M630,-156.614C630,-139.906 630,-120.635 630,-103.112"></path>
<polygon fill="black" stroke="black" points="633.5,-103.029 630,-93.0295 626.5,-103.03 633.5,-103.029"></polygon>
<text text-anchor="middle" x="641.659" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node15 -->
<g id="node29" class="node"><title>Node15</title>
<ellipse fill="none" stroke="black" cx="736" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="736" y="-44.8" font-family="Times,serif" font-size="14.00">Node 15</text>
</g>
<!-- Node14&#45;&gt;Node15 -->
<g id="edge24" class="edge"><title>Node14-&gt;Node15</title>
<path fill="none" stroke="black" d="M655.121,-164.452C670.104,-143.25 689.242,-116.166 705.141,-93.6688"></path>
<polygon fill="black" stroke="black" points="708.147,-95.4793 711.06,-85.2927 702.43,-91.4395 708.147,-95.4793"></polygon>
<text text-anchor="middle" x="705.559" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node20 -->
<g id="node35" class="node"><title>Node20</title>
<ellipse fill="none" stroke="black" cx="1107" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1107" y="-348.8" font-family="Times,serif" font-size="14.00">Node 20</text>
</g>
<!-- Node24&#45;&gt;Node20 -->
<g id="edge44" class="edge"><title>Node24-&gt;Node20</title>
<path fill="none" stroke="black" d="M1199,-469.963C1181.58,-448.003 1158.79,-419.286 1140.26,-395.923"></path>
<polygon fill="black" stroke="black" points="1142.85,-393.561 1133.9,-387.903 1137.37,-397.912 1142.85,-393.561"></polygon>
<text text-anchor="middle" x="1185.66" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node28 -->
<g id="node49" class="node"><title>Node28</title>
<ellipse fill="none" stroke="black" cx="1292" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1292" y="-348.8" font-family="Times,serif" font-size="14.00">Node 28</text>
</g>
<!-- Node24&#45;&gt;Node28 -->
<g id="edge56" class="edge"><title>Node24-&gt;Node28</title>
<path fill="none" stroke="black" d="M1243.51,-464.197C1251.82,-445.315 1261.82,-422.584 1270.58,-402.684"></path>
<polygon fill="black" stroke="black" points="1273.81,-404.032 1274.63,-393.469 1267.4,-401.213 1273.81,-404.032"></polygon>
<text text-anchor="middle" x="1278.56" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node18 -->
<g id="node36" class="node"><title>Node18</title>
<ellipse fill="none" stroke="black" cx="948" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="948" y="-196.8" font-family="Times,serif" font-size="14.00">Node 18</text>
</g>
<!-- Node20&#45;&gt;Node18 -->
<g id="edge36" class="edge"><title>Node20-&gt;Node18</title>
<path fill="none" stroke="black" d="M1075.21,-322.006C1049.86,-298.092 1014.24,-264.492 987.141,-238.926"></path>
<polygon fill="black" stroke="black" points="989.415,-236.259 979.739,-231.942 984.611,-241.35 989.415,-236.259"></polygon>
<text text-anchor="middle" x="1049.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node22 -->
<g id="node42" class="node"><title>Node22</title>
<ellipse fill="none" stroke="black" cx="1107" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1107" y="-196.8" font-family="Times,serif" font-size="14.00">Node 22</text>
</g>
<!-- Node20&#45;&gt;Node22 -->
<g id="edge42" class="edge"><title>Node20-&gt;Node22</title>
<path fill="none" stroke="black" d="M1107,-308.614C1107,-291.906 1107,-272.635 1107,-255.112"></path>
<polygon fill="black" stroke="black" points="1110.5,-255.029 1107,-245.029 1103.5,-255.03 1110.5,-255.029"></polygon>
<text text-anchor="middle" x="1122.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node17 -->
<g id="node37" class="node"><title>Node17</title>
<ellipse fill="none" stroke="black" cx="842" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="842" y="-44.8" font-family="Times,serif" font-size="14.00">Node 17</text>
</g>
<!-- Node18&#45;&gt;Node17 -->
<g id="edge32" class="edge"><title>Node18-&gt;Node17</title>
<path fill="none" stroke="black" d="M922.879,-164.452C907.896,-143.25 888.758,-116.166 872.859,-93.6688"></path>
<polygon fill="black" stroke="black" points="875.57,-91.4395 866.94,-85.2927 869.853,-95.4793 875.57,-91.4395"></polygon>
<text text-anchor="middle" x="913.659" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node19 -->
<g id="node39" class="node"><title>Node19</title>
<ellipse fill="none" stroke="black" cx="948" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="948" y="-44.8" font-family="Times,serif" font-size="14.00">Node 19</text>
</g>
<!-- Node18&#45;&gt;Node19 -->
<g id="edge34" class="edge"><title>Node18-&gt;Node19</title>
<path fill="none" stroke="black" d="M948,-156.614C948,-139.906 948,-120.635 948,-103.112"></path>
<polygon fill="black" stroke="black" points="951.5,-103.029 948,-93.0295 944.5,-103.03 951.5,-103.029"></polygon>
<text text-anchor="middle" x="963.559" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node21 -->
<g id="node43" class="node"><title>Node21</title>
<ellipse fill="none" stroke="black" cx="1054" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1054" y="-44.8" font-family="Times,serif" font-size="14.00">Node 21</text>
</g>
<!-- Node22&#45;&gt;Node21 -->
<g id="edge38" class="edge"><title>Node22-&gt;Node21</title>
<path fill="none" stroke="black" d="M1092.52,-159.012C1086.09,-140.831 1078.47,-119.268 1071.72,-100.138"></path>
<polygon fill="black" stroke="black" points="1075,-98.9414 1068.37,-90.6787 1068.4,-101.273 1075,-98.9414"></polygon>
<text text-anchor="middle" x="1095.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node23 -->
<g id="node45" class="node"><title>Node23</title>
<ellipse fill="none" stroke="black" cx="1160" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1160" y="-44.8" font-family="Times,serif" font-size="14.00">Node 23</text>
</g>
<!-- Node22&#45;&gt;Node23 -->
<g id="edge40" class="edge"><title>Node22-&gt;Node23</title>
<path fill="none" stroke="black" d="M1121.48,-159.012C1127.91,-140.831 1135.53,-119.268 1142.28,-100.138"></path>
<polygon fill="black" stroke="black" points="1145.6,-101.273 1145.63,-90.6787 1139,-98.9414 1145.6,-101.273"></polygon>
<text text-anchor="middle" x="1152.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node26 -->
<g id="node50" class="node"><title>Node26</title>
<ellipse fill="none" stroke="black" cx="1292" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1292" y="-196.8" font-family="Times,serif" font-size="14.00">Node 26</text>
</g>
<!-- Node28&#45;&gt;Node26 -->
<g id="edge50" class="edge"><title>Node28-&gt;Node26</title>
<path fill="none" stroke="black" d="M1292,-308.614C1292,-291.906 1292,-272.635 1292,-255.112"></path>
<polygon fill="black" stroke="black" points="1295.5,-255.029 1292,-245.029 1288.5,-255.03 1295.5,-255.029"></polygon>
<text text-anchor="middle" x="1303.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node30 -->
<g id="node56" class="node"><title>Node30</title>
<ellipse fill="none" stroke="black" cx="1451" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1451" y="-196.8" font-family="Times,serif" font-size="14.00">Node 30</text>
</g>
<!-- Node28&#45;&gt;Node30 -->
<g id="edge54" class="edge"><title>Node28-&gt;Node30</title>
<path fill="none" stroke="black" d="M1323.79,-322.006C1349.14,-298.092 1384.76,-264.492 1411.86,-238.926"></path>
<polygon fill="black" stroke="black" points="1414.39,-241.35 1419.26,-231.942 1409.59,-236.259 1414.39,-241.35"></polygon>
<text text-anchor="middle" x="1397.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node25 -->
<g id="node51" class="node"><title>Node25</title>
<ellipse fill="none" stroke="black" cx="1266" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1266" y="-44.8" font-family="Times,serif" font-size="14.00">Node 25</text>
</g>
<!-- Node26&#45;&gt;Node25 -->
<g id="edge46" class="edge"><title>Node26-&gt;Node25</title>
<path fill="none" stroke="black" d="M1284.62,-157.417C1281.66,-140.323 1278.21,-120.446 1275.1,-102.472"></path>
<polygon fill="black" stroke="black" points="1278.51,-101.685 1273.35,-92.4294 1271.61,-102.88 1278.51,-101.685"></polygon>
<text text-anchor="middle" x="1292.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node27 -->
<g id="node53" class="node"><title>Node27</title>
<ellipse fill="none" stroke="black" cx="1372" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1372" y="-44.8" font-family="Times,serif" font-size="14.00">Node 27</text>
</g>
<!-- Node26&#45;&gt;Node27 -->
<g id="edge48" class="edge"><title>Node26-&gt;Node27</title>
<path fill="none" stroke="black" d="M1312.39,-161.761C1322.88,-142.102 1335.75,-117.966 1346.85,-97.1617"></path>
<polygon fill="black" stroke="black" points="1350.03,-98.6402 1351.64,-88.1696 1343.85,-95.3461 1350.03,-98.6402"></polygon>
<text text-anchor="middle" x="1352.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node29 -->
<g id="node57" class="node"><title>Node29</title>
<ellipse fill="none" stroke="black" cx="1478" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1478" y="-44.8" font-family="Times,serif" font-size="14.00">Node 29</text>
</g>
<!-- Node30&#45;&gt;Node29 -->
<g id="edge52" class="edge"><title>Node30-&gt;Node29</title>
<path fill="none" stroke="black" d="M1458.66,-157.417C1461.74,-140.323 1465.32,-120.446 1468.56,-102.472"></path>
<polygon fill="black" stroke="black" points="1472.04,-102.891 1470.36,-92.4294 1465.15,-101.651 1472.04,-102.891"></polygon>
<text text-anchor="middle" x="1478.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node39 -->
<g id="node64" class="node"><title>Node39</title>
<ellipse fill="none" stroke="black" cx="2193" cy="-505" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2193" y="-500.8" font-family="Times,serif" font-size="14.00">Node 39</text>
</g>
<!-- Node46&#45;&gt;Node39 -->
<g id="edge88" class="edge"><title>Node46-&gt;Node39</title>
<path fill="none" stroke="black" d="M2364.42,-630.214C2329.06,-604.593 2274.77,-565.254 2236.79,-537.731"></path>
<polygon fill="black" stroke="black" points="2238.62,-534.734 2228.47,-531.7 2234.51,-540.402 2238.62,-534.734"></polygon>
<text text-anchor="middle" x="2320.66" y="-576.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node54 -->
<g id="node92" class="node"><title>Node54</title>
<ellipse fill="none" stroke="black" cx="2470" cy="-505" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2470" y="-500.8" font-family="Times,serif" font-size="14.00">Node 54</text>
</g>
<!-- Node46&#45;&gt;Node54 -->
<g id="edge116" class="edge"><title>Node46-&gt;Node54</title>
<path fill="none" stroke="black" d="M2418.39,-616.589C2427.27,-597.556 2438.01,-574.542 2447.39,-554.447"></path>
<polygon fill="black" stroke="black" points="2450.67,-555.689 2451.73,-545.148 2444.33,-552.729 2450.67,-555.689"></polygon>
<text text-anchor="middle" x="2455.56" y="-576.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node35 -->
<g id="node65" class="node"><title>Node35</title>
<ellipse fill="none" stroke="black" cx="1849" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1849" y="-348.8" font-family="Times,serif" font-size="14.00">Node 35</text>
</g>
<!-- Node39&#45;&gt;Node35 -->
<g id="edge74" class="edge"><title>Node39-&gt;Node35</title>
<path fill="none" stroke="black" d="M2152.87,-486.5C2089.64,-458.931 1967.01,-405.46 1898.45,-375.562"></path>
<polygon fill="black" stroke="black" points="1899.71,-372.294 1889.14,-371.505 1896.91,-378.71 1899.71,-372.294"></polygon>
<text text-anchor="middle" x="2053.66" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node43 -->
<g id="node79" class="node"><title>Node43</title>
<ellipse fill="none" stroke="black" cx="2193" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2193" y="-348.8" font-family="Times,serif" font-size="14.00">Node 43</text>
</g>
<!-- Node39&#45;&gt;Node43 -->
<g id="edge86" class="edge"><title>Node39-&gt;Node43</title>
<path fill="none" stroke="black" d="M2193,-460.614C2193,-443.906 2193,-424.635 2193,-407.112"></path>
<polygon fill="black" stroke="black" points="2196.5,-407.029 2193,-397.029 2189.5,-407.03 2196.5,-407.029"></polygon>
<text text-anchor="middle" x="2208.56" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node33 -->
<g id="node66" class="node"><title>Node33</title>
<ellipse fill="none" stroke="black" cx="1690" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1690" y="-196.8" font-family="Times,serif" font-size="14.00">Node 33</text>
</g>
<!-- Node35&#45;&gt;Node33 -->
<g id="edge66" class="edge"><title>Node35-&gt;Node33</title>
<path fill="none" stroke="black" d="M1817.21,-322.006C1791.86,-298.092 1756.24,-264.492 1729.14,-238.926"></path>
<polygon fill="black" stroke="black" points="1731.41,-236.259 1721.74,-231.942 1726.61,-241.35 1731.41,-236.259"></polygon>
<text text-anchor="middle" x="1791.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node37 -->
<g id="node72" class="node"><title>Node37</title>
<ellipse fill="none" stroke="black" cx="1849" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1849" y="-196.8" font-family="Times,serif" font-size="14.00">Node 37</text>
</g>
<!-- Node35&#45;&gt;Node37 -->
<g id="edge72" class="edge"><title>Node35-&gt;Node37</title>
<path fill="none" stroke="black" d="M1849,-308.614C1849,-291.906 1849,-272.635 1849,-255.112"></path>
<polygon fill="black" stroke="black" points="1852.5,-255.029 1849,-245.029 1845.5,-255.03 1852.5,-255.029"></polygon>
<text text-anchor="middle" x="1864.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node32 -->
<g id="node67" class="node"><title>Node32</title>
<ellipse fill="none" stroke="black" cx="1584" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1584" y="-44.8" font-family="Times,serif" font-size="14.00">Node 32</text>
</g>
<!-- Node33&#45;&gt;Node32 -->
<g id="edge62" class="edge"><title>Node33-&gt;Node32</title>
<path fill="none" stroke="black" d="M1664.88,-164.452C1649.9,-143.25 1630.76,-116.166 1614.86,-93.6688"></path>
<polygon fill="black" stroke="black" points="1617.57,-91.4395 1608.94,-85.2927 1611.85,-95.4793 1617.57,-91.4395"></polygon>
<text text-anchor="middle" x="1655.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node34 -->
<g id="node69" class="node"><title>Node34</title>
<ellipse fill="none" stroke="black" cx="1690" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1690" y="-44.8" font-family="Times,serif" font-size="14.00">Node 34</text>
</g>
<!-- Node33&#45;&gt;Node34 -->
<g id="edge64" class="edge"><title>Node33-&gt;Node34</title>
<path fill="none" stroke="black" d="M1690,-156.614C1690,-139.906 1690,-120.635 1690,-103.112"></path>
<polygon fill="black" stroke="black" points="1693.5,-103.029 1690,-93.0295 1686.5,-103.03 1693.5,-103.029"></polygon>
<text text-anchor="middle" x="1705.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node36 -->
<g id="node73" class="node"><title>Node36</title>
<ellipse fill="none" stroke="black" cx="1796" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1796" y="-44.8" font-family="Times,serif" font-size="14.00">Node 36</text>
</g>
<!-- Node37&#45;&gt;Node36 -->
<g id="edge68" class="edge"><title>Node37-&gt;Node36</title>
<path fill="none" stroke="black" d="M1834.52,-159.012C1828.09,-140.831 1820.47,-119.268 1813.72,-100.138"></path>
<polygon fill="black" stroke="black" points="1817,-98.9414 1810.37,-90.6787 1810.4,-101.273 1817,-98.9414"></polygon>
<text text-anchor="middle" x="1837.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node38 -->
<g id="node75" class="node"><title>Node38</title>
<ellipse fill="none" stroke="black" cx="1902" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="1902" y="-44.8" font-family="Times,serif" font-size="14.00">Node 38</text>
</g>
<!-- Node37&#45;&gt;Node38 -->
<g id="edge70" class="edge"><title>Node37-&gt;Node38</title>
<path fill="none" stroke="black" d="M1863.48,-159.012C1869.91,-140.831 1877.53,-119.268 1884.28,-100.138"></path>
<polygon fill="black" stroke="black" points="1887.6,-101.273 1887.63,-90.6787 1881,-98.9414 1887.6,-101.273"></polygon>
<text text-anchor="middle" x="1894.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node41 -->
<g id="node80" class="node"><title>Node41</title>
<ellipse fill="none" stroke="black" cx="2114" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2114" y="-196.8" font-family="Times,serif" font-size="14.00">Node 41</text>
</g>
<!-- Node43&#45;&gt;Node41 -->
<g id="edge80" class="edge"><title>Node43-&gt;Node41</title>
<path fill="none" stroke="black" d="M2172.86,-313.761C2162.51,-294.102 2149.8,-269.966 2138.84,-249.162"></path>
<polygon fill="black" stroke="black" points="2141.86,-247.387 2134.1,-240.17 2135.67,-250.649 2141.86,-247.387"></polygon>
<text text-anchor="middle" x="2170.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node45 -->
<g id="node86" class="node"><title>Node45</title>
<ellipse fill="none" stroke="black" cx="2220" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2220" y="-196.8" font-family="Times,serif" font-size="14.00">Node 45</text>
</g>
<!-- Node43&#45;&gt;Node45 -->
<g id="edge84" class="edge"><title>Node43-&gt;Node45</title>
<path fill="none" stroke="black" d="M2200.66,-309.417C2203.74,-292.323 2207.32,-272.446 2210.56,-254.472"></path>
<polygon fill="black" stroke="black" points="2214.04,-254.891 2212.36,-244.429 2207.15,-253.651 2214.04,-254.891"></polygon>
<text text-anchor="middle" x="2224.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node40 -->
<g id="node81" class="node"><title>Node40</title>
<ellipse fill="none" stroke="black" cx="2008" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2008" y="-44.8" font-family="Times,serif" font-size="14.00">Node 40</text>
</g>
<!-- Node41&#45;&gt;Node40 -->
<g id="edge76" class="edge"><title>Node41-&gt;Node40</title>
<path fill="none" stroke="black" d="M2088.88,-164.452C2073.9,-143.25 2054.76,-116.166 2038.86,-93.6688"></path>
<polygon fill="black" stroke="black" points="2041.57,-91.4395 2032.94,-85.2927 2035.85,-95.4793 2041.57,-91.4395"></polygon>
<text text-anchor="middle" x="2079.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node42 -->
<g id="node83" class="node"><title>Node42</title>
<ellipse fill="none" stroke="black" cx="2114" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2114" y="-44.8" font-family="Times,serif" font-size="14.00">Node 42</text>
</g>
<!-- Node41&#45;&gt;Node42 -->
<g id="edge78" class="edge"><title>Node41-&gt;Node42</title>
<path fill="none" stroke="black" d="M2114,-156.614C2114,-139.906 2114,-120.635 2114,-103.112"></path>
<polygon fill="black" stroke="black" points="2117.5,-103.029 2114,-93.0295 2110.5,-103.03 2117.5,-103.029"></polygon>
<text text-anchor="middle" x="2129.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node44 -->
<g id="node87" class="node"><title>Node44</title>
<ellipse fill="none" stroke="black" cx="2220" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2220" y="-44.8" font-family="Times,serif" font-size="14.00">Node 44</text>
</g>
<!-- Node45&#45;&gt;Node44 -->
<g id="edge82" class="edge"><title>Node45-&gt;Node44</title>
<path fill="none" stroke="black" d="M2220,-156.614C2220,-139.906 2220,-120.635 2220,-103.112"></path>
<polygon fill="black" stroke="black" points="2223.5,-103.029 2220,-93.0295 2216.5,-103.03 2223.5,-103.029"></polygon>
<text text-anchor="middle" x="2231.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node50 -->
<g id="node93" class="node"><title>Node50</title>
<ellipse fill="none" stroke="black" cx="2470" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2470" y="-348.8" font-family="Times,serif" font-size="14.00">Node 50</text>
</g>
<!-- Node54&#45;&gt;Node50 -->
<g id="edge102" class="edge"><title>Node54-&gt;Node50</title>
<path fill="none" stroke="black" d="M2470,-460.614C2470,-443.906 2470,-424.635 2470,-407.112"></path>
<polygon fill="black" stroke="black" points="2473.5,-407.029 2470,-397.029 2466.5,-407.03 2473.5,-407.029"></polygon>
<text text-anchor="middle" x="2481.66" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node58 -->
<g id="node107" class="node"><title>Node58</title>
<ellipse fill="none" stroke="black" cx="2777" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2777" y="-348.8" font-family="Times,serif" font-size="14.00">Node 58</text>
</g>
<!-- Node54&#45;&gt;Node58 -->
<g id="edge114" class="edge"><title>Node54-&gt;Node58</title>
<path fill="none" stroke="black" d="M2509.19,-484.85C2565.16,-457.505 2667.9,-407.308 2728.56,-377.669"></path>
<polygon fill="black" stroke="black" points="2730.11,-380.808 2737.55,-373.273 2727.03,-374.518 2730.11,-380.808"></polygon>
<text text-anchor="middle" x="2657.56" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node48 -->
<g id="node94" class="node"><title>Node48</title>
<ellipse fill="none" stroke="black" cx="2432" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2432" y="-196.8" font-family="Times,serif" font-size="14.00">Node 48</text>
</g>
<!-- Node50&#45;&gt;Node48 -->
<g id="edge94" class="edge"><title>Node50-&gt;Node48</title>
<path fill="none" stroke="black" d="M2459.41,-310.217C2454.97,-292.655 2449.75,-272.048 2445.06,-253.555"></path>
<polygon fill="black" stroke="black" points="2448.44,-252.653 2442.59,-243.819 2441.66,-254.373 2448.44,-252.653"></polygon>
<text text-anchor="middle" x="2465.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node52 -->
<g id="node100" class="node"><title>Node52</title>
<ellipse fill="none" stroke="black" cx="2538" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2538" y="-196.8" font-family="Times,serif" font-size="14.00">Node 52</text>
</g>
<!-- Node50&#45;&gt;Node52 -->
<g id="edge100" class="edge"><title>Node50-&gt;Node52</title>
<path fill="none" stroke="black" d="M2487.87,-312.589C2496.46,-293.631 2506.85,-270.723 2515.93,-250.685"></path>
<polygon fill="black" stroke="black" points="2519.19,-251.961 2520.14,-241.408 2512.82,-249.07 2519.19,-251.961"></polygon>
<text text-anchor="middle" x="2524.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node47 -->
<g id="node95" class="node"><title>Node47</title>
<ellipse fill="none" stroke="black" cx="2326" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2326" y="-44.8" font-family="Times,serif" font-size="14.00">Node 47</text>
</g>
<!-- Node48&#45;&gt;Node47 -->
<g id="edge90" class="edge"><title>Node48-&gt;Node47</title>
<path fill="none" stroke="black" d="M2406.88,-164.452C2391.9,-143.25 2372.76,-116.166 2356.86,-93.6688"></path>
<polygon fill="black" stroke="black" points="2359.57,-91.4395 2350.94,-85.2927 2353.85,-95.4793 2359.57,-91.4395"></polygon>
<text text-anchor="middle" x="2397.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node49 -->
<g id="node97" class="node"><title>Node49</title>
<ellipse fill="none" stroke="black" cx="2432" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2432" y="-44.8" font-family="Times,serif" font-size="14.00">Node 49</text>
</g>
<!-- Node48&#45;&gt;Node49 -->
<g id="edge92" class="edge"><title>Node48-&gt;Node49</title>
<path fill="none" stroke="black" d="M2432,-156.614C2432,-139.906 2432,-120.635 2432,-103.112"></path>
<polygon fill="black" stroke="black" points="2435.5,-103.029 2432,-93.0295 2428.5,-103.03 2435.5,-103.029"></polygon>
<text text-anchor="middle" x="2447.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node51 -->
<g id="node101" class="node"><title>Node51</title>
<ellipse fill="none" stroke="black" cx="2538" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2538" y="-44.8" font-family="Times,serif" font-size="14.00">Node 51</text>
</g>
<!-- Node52&#45;&gt;Node51 -->
<g id="edge96" class="edge"><title>Node52-&gt;Node51</title>
<path fill="none" stroke="black" d="M2538,-156.614C2538,-139.906 2538,-120.635 2538,-103.112"></path>
<polygon fill="black" stroke="black" points="2541.5,-103.029 2538,-93.0295 2534.5,-103.03 2541.5,-103.029"></polygon>
<text text-anchor="middle" x="2549.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node53 -->
<g id="node103" class="node"><title>Node53</title>
<ellipse fill="none" stroke="black" cx="2644" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2644" y="-44.8" font-family="Times,serif" font-size="14.00">Node 53</text>
</g>
<!-- Node52&#45;&gt;Node53 -->
<g id="edge98" class="edge"><title>Node52-&gt;Node53</title>
<path fill="none" stroke="black" d="M2563.12,-164.452C2578.1,-143.25 2597.24,-116.166 2613.14,-93.6688"></path>
<polygon fill="black" stroke="black" points="2616.15,-95.4793 2619.06,-85.2927 2610.43,-91.4395 2616.15,-95.4793"></polygon>
<text text-anchor="middle" x="2613.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node56 -->
<g id="node108" class="node"><title>Node56</title>
<ellipse fill="none" stroke="black" cx="2777" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2777" y="-196.8" font-family="Times,serif" font-size="14.00">Node 56</text>
</g>
<!-- Node58&#45;&gt;Node56 -->
<g id="edge108" class="edge"><title>Node58-&gt;Node56</title>
<path fill="none" stroke="black" d="M2777,-308.614C2777,-291.906 2777,-272.635 2777,-255.112"></path>
<polygon fill="black" stroke="black" points="2780.5,-255.029 2777,-245.029 2773.5,-255.03 2780.5,-255.029"></polygon>
<text text-anchor="middle" x="2788.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node60 -->
<g id="node114" class="node"><title>Node60</title>
<ellipse fill="none" stroke="black" cx="2936" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2936" y="-196.8" font-family="Times,serif" font-size="14.00">Node 60</text>
</g>
<!-- Node58&#45;&gt;Node60 -->
<g id="edge112" class="edge"><title>Node58-&gt;Node60</title>
<path fill="none" stroke="black" d="M2808.79,-322.006C2834.14,-298.092 2869.76,-264.492 2896.86,-238.926"></path>
<polygon fill="black" stroke="black" points="2899.39,-241.35 2904.26,-231.942 2894.59,-236.259 2899.39,-241.35"></polygon>
<text text-anchor="middle" x="2882.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node55 -->
<g id="node109" class="node"><title>Node55</title>
<ellipse fill="none" stroke="black" cx="2750" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2750" y="-44.8" font-family="Times,serif" font-size="14.00">Node 55</text>
</g>
<!-- Node56&#45;&gt;Node55 -->
<g id="edge104" class="edge"><title>Node56-&gt;Node55</title>
<path fill="none" stroke="black" d="M2769.34,-157.417C2766.26,-140.323 2762.68,-120.446 2759.44,-102.472"></path>
<polygon fill="black" stroke="black" points="2762.85,-101.651 2757.64,-92.4294 2755.96,-102.891 2762.85,-101.651"></polygon>
<text text-anchor="middle" x="2777.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node57 -->
<g id="node111" class="node"><title>Node57</title>
<ellipse fill="none" stroke="black" cx="2856" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2856" y="-44.8" font-family="Times,serif" font-size="14.00">Node 57</text>
</g>
<!-- Node56&#45;&gt;Node57 -->
<g id="edge106" class="edge"><title>Node56-&gt;Node57</title>
<path fill="none" stroke="black" d="M2797.14,-161.761C2807.49,-142.102 2820.2,-117.966 2831.16,-97.1617"></path>
<polygon fill="black" stroke="black" points="2834.33,-98.6485 2835.9,-88.1696 2828.14,-95.3866 2834.33,-98.6485"></polygon>
<text text-anchor="middle" x="2837.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node59 -->
<g id="node115" class="node"><title>Node59</title>
<ellipse fill="none" stroke="black" cx="2962" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="2962" y="-44.8" font-family="Times,serif" font-size="14.00">Node 59</text>
</g>
<!-- Node60&#45;&gt;Node59 -->
<g id="edge110" class="edge"><title>Node60-&gt;Node59</title>
<path fill="none" stroke="black" d="M2943.38,-157.417C2946.34,-140.323 2949.79,-120.446 2952.9,-102.472"></path>
<polygon fill="black" stroke="black" points="2956.39,-102.88 2954.65,-92.4294 2949.49,-101.685 2956.39,-102.88"></polygon>
<text text-anchor="middle" x="2962.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node76 -->
<g id="node123" class="node"><title>Node76</title>
<ellipse fill="none" stroke="black" cx="3757" cy="-657" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3757" y="-652.8" font-family="Times,serif" font-size="14.00">Node 76</text>
</g>
<!-- Node91&#45;&gt;Node76 -->
<g id="edge178" class="edge"><title>Node91-&gt;Node76</title>
<path fill="none" stroke="black" d="M3757,-759.888C3757,-744.685 3757,-727.407 3757,-711.454"></path>
<polygon fill="black" stroke="black" points="3760.5,-711.196 3757,-701.196 3753.5,-711.196 3760.5,-711.196"></polygon>
<text text-anchor="middle" x="3768.66" y="-728.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node106 -->
<g id="node181" class="node"><title>Node106</title>
<ellipse fill="none" stroke="black" cx="4859" cy="-657" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="4859" y="-652.8" font-family="Times,serif" font-size="14.00">Node 106</text>
</g>
<!-- Node91&#45;&gt;Node106 -->
<g id="edge236" class="edge"><title>Node91-&gt;Node106</title>
<path fill="none" stroke="black" d="M3800.54,-797.271C3972.58,-774.635 4605.13,-691.404 4800.88,-665.648"></path>
<polygon fill="black" stroke="black" points="4801.5,-669.096 4810.96,-664.321 4800.59,-662.156 4801.5,-669.096"></polygon>
<text text-anchor="middle" x="4357.56" y="-728.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node69 -->
<g id="node124" class="node"><title>Node69</title>
<ellipse fill="none" stroke="black" cx="3677" cy="-505" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3677" y="-500.8" font-family="Times,serif" font-size="14.00">Node 69</text>
</g>
<!-- Node76&#45;&gt;Node69 -->
<g id="edge148" class="edge"><title>Node76-&gt;Node69</title>
<path fill="none" stroke="black" d="M3736.61,-617.761C3726.12,-598.102 3713.25,-573.966 3702.15,-553.162"></path>
<polygon fill="black" stroke="black" points="3705.15,-551.346 3697.36,-544.17 3698.97,-554.64 3705.15,-551.346"></polygon>
<text text-anchor="middle" x="3733.66" y="-576.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node84 -->
<g id="node152" class="node"><title>Node84</title>
<ellipse fill="none" stroke="black" cx="3995" cy="-505" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3995" y="-500.8" font-family="Times,serif" font-size="14.00">Node 84</text>
</g>
<!-- Node76&#45;&gt;Node84 -->
<g id="edge176" class="edge"><title>Node76-&gt;Node84</title>
<path fill="none" stroke="black" d="M3793.93,-632.727C3835.79,-606.343 3904.07,-563.307 3949.27,-534.821"></path>
<polygon fill="black" stroke="black" points="3951.39,-537.62 3957.99,-529.328 3947.66,-531.698 3951.39,-537.62"></polygon>
<text text-anchor="middle" x="3906.56" y="-576.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node65 -->
<g id="node125" class="node"><title>Node65</title>
<ellipse fill="none" stroke="black" cx="3333" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3333" y="-348.8" font-family="Times,serif" font-size="14.00">Node 65</text>
</g>
<!-- Node69&#45;&gt;Node65 -->
<g id="edge134" class="edge"><title>Node69-&gt;Node65</title>
<path fill="none" stroke="black" d="M3636.87,-486.5C3573.64,-458.931 3451.01,-405.46 3382.45,-375.562"></path>
<polygon fill="black" stroke="black" points="3383.71,-372.294 3373.14,-371.505 3380.91,-378.71 3383.71,-372.294"></polygon>
<text text-anchor="middle" x="3537.66" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node73 -->
<g id="node139" class="node"><title>Node73</title>
<ellipse fill="none" stroke="black" cx="3677" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3677" y="-348.8" font-family="Times,serif" font-size="14.00">Node 73</text>
</g>
<!-- Node69&#45;&gt;Node73 -->
<g id="edge146" class="edge"><title>Node69-&gt;Node73</title>
<path fill="none" stroke="black" d="M3677,-460.614C3677,-443.906 3677,-424.635 3677,-407.112"></path>
<polygon fill="black" stroke="black" points="3680.5,-407.029 3677,-397.029 3673.5,-407.03 3680.5,-407.029"></polygon>
<text text-anchor="middle" x="3692.56" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node63 -->
<g id="node126" class="node"><title>Node63</title>
<ellipse fill="none" stroke="black" cx="3174" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3174" y="-196.8" font-family="Times,serif" font-size="14.00">Node 63</text>
</g>
<!-- Node65&#45;&gt;Node63 -->
<g id="edge126" class="edge"><title>Node65-&gt;Node63</title>
<path fill="none" stroke="black" d="M3301.21,-322.006C3275.86,-298.092 3240.24,-264.492 3213.14,-238.926"></path>
<polygon fill="black" stroke="black" points="3215.41,-236.259 3205.74,-231.942 3210.61,-241.35 3215.41,-236.259"></polygon>
<text text-anchor="middle" x="3275.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node67 -->
<g id="node132" class="node"><title>Node67</title>
<ellipse fill="none" stroke="black" cx="3333" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3333" y="-196.8" font-family="Times,serif" font-size="14.00">Node 67</text>
</g>
<!-- Node65&#45;&gt;Node67 -->
<g id="edge132" class="edge"><title>Node65-&gt;Node67</title>
<path fill="none" stroke="black" d="M3333,-308.614C3333,-291.906 3333,-272.635 3333,-255.112"></path>
<polygon fill="black" stroke="black" points="3336.5,-255.029 3333,-245.029 3329.5,-255.03 3336.5,-255.029"></polygon>
<text text-anchor="middle" x="3348.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node62 -->
<g id="node127" class="node"><title>Node62</title>
<ellipse fill="none" stroke="black" cx="3068" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3068" y="-44.8" font-family="Times,serif" font-size="14.00">Node 62</text>
</g>
<!-- Node63&#45;&gt;Node62 -->
<g id="edge122" class="edge"><title>Node63-&gt;Node62</title>
<path fill="none" stroke="black" d="M3148.88,-164.452C3133.9,-143.25 3114.76,-116.166 3098.86,-93.6688"></path>
<polygon fill="black" stroke="black" points="3101.57,-91.4395 3092.94,-85.2927 3095.85,-95.4793 3101.57,-91.4395"></polygon>
<text text-anchor="middle" x="3139.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node64 -->
<g id="node129" class="node"><title>Node64</title>
<ellipse fill="none" stroke="black" cx="3174" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3174" y="-44.8" font-family="Times,serif" font-size="14.00">Node 64</text>
</g>
<!-- Node63&#45;&gt;Node64 -->
<g id="edge124" class="edge"><title>Node63-&gt;Node64</title>
<path fill="none" stroke="black" d="M3174,-156.614C3174,-139.906 3174,-120.635 3174,-103.112"></path>
<polygon fill="black" stroke="black" points="3177.5,-103.029 3174,-93.0295 3170.5,-103.03 3177.5,-103.029"></polygon>
<text text-anchor="middle" x="3189.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node66 -->
<g id="node133" class="node"><title>Node66</title>
<ellipse fill="none" stroke="black" cx="3280" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3280" y="-44.8" font-family="Times,serif" font-size="14.00">Node 66</text>
</g>
<!-- Node67&#45;&gt;Node66 -->
<g id="edge128" class="edge"><title>Node67-&gt;Node66</title>
<path fill="none" stroke="black" d="M3318.52,-159.012C3312.09,-140.831 3304.47,-119.268 3297.72,-100.138"></path>
<polygon fill="black" stroke="black" points="3301,-98.9414 3294.37,-90.6787 3294.4,-101.273 3301,-98.9414"></polygon>
<text text-anchor="middle" x="3321.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node68 -->
<g id="node135" class="node"><title>Node68</title>
<ellipse fill="none" stroke="black" cx="3386" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3386" y="-44.8" font-family="Times,serif" font-size="14.00">Node 68</text>
</g>
<!-- Node67&#45;&gt;Node68 -->
<g id="edge130" class="edge"><title>Node67-&gt;Node68</title>
<path fill="none" stroke="black" d="M3347.48,-159.012C3353.91,-140.831 3361.53,-119.268 3368.28,-100.138"></path>
<polygon fill="black" stroke="black" points="3371.6,-101.273 3371.63,-90.6787 3365,-98.9414 3371.6,-101.273"></polygon>
<text text-anchor="middle" x="3378.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node71 -->
<g id="node140" class="node"><title>Node71</title>
<ellipse fill="none" stroke="black" cx="3598" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3598" y="-196.8" font-family="Times,serif" font-size="14.00">Node 71</text>
</g>
<!-- Node73&#45;&gt;Node71 -->
<g id="edge140" class="edge"><title>Node73-&gt;Node71</title>
<path fill="none" stroke="black" d="M3656.86,-313.761C3646.51,-294.102 3633.8,-269.966 3622.84,-249.162"></path>
<polygon fill="black" stroke="black" points="3625.86,-247.387 3618.1,-240.17 3619.67,-250.649 3625.86,-247.387"></polygon>
<text text-anchor="middle" x="3654.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node75 -->
<g id="node146" class="node"><title>Node75</title>
<ellipse fill="none" stroke="black" cx="3704" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3704" y="-196.8" font-family="Times,serif" font-size="14.00">Node 75</text>
</g>
<!-- Node73&#45;&gt;Node75 -->
<g id="edge144" class="edge"><title>Node73-&gt;Node75</title>
<path fill="none" stroke="black" d="M3684.66,-309.417C3687.74,-292.323 3691.32,-272.446 3694.56,-254.472"></path>
<polygon fill="black" stroke="black" points="3698.04,-254.891 3696.36,-244.429 3691.15,-253.651 3698.04,-254.891"></polygon>
<text text-anchor="middle" x="3708.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node70 -->
<g id="node141" class="node"><title>Node70</title>
<ellipse fill="none" stroke="black" cx="3492" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3492" y="-44.8" font-family="Times,serif" font-size="14.00">Node 70</text>
</g>
<!-- Node71&#45;&gt;Node70 -->
<g id="edge136" class="edge"><title>Node71-&gt;Node70</title>
<path fill="none" stroke="black" d="M3572.88,-164.452C3557.9,-143.25 3538.76,-116.166 3522.86,-93.6688"></path>
<polygon fill="black" stroke="black" points="3525.57,-91.4395 3516.94,-85.2927 3519.85,-95.4793 3525.57,-91.4395"></polygon>
<text text-anchor="middle" x="3563.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node72 -->
<g id="node143" class="node"><title>Node72</title>
<ellipse fill="none" stroke="black" cx="3598" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3598" y="-44.8" font-family="Times,serif" font-size="14.00">Node 72</text>
</g>
<!-- Node71&#45;&gt;Node72 -->
<g id="edge138" class="edge"><title>Node71-&gt;Node72</title>
<path fill="none" stroke="black" d="M3598,-156.614C3598,-139.906 3598,-120.635 3598,-103.112"></path>
<polygon fill="black" stroke="black" points="3601.5,-103.029 3598,-93.0295 3594.5,-103.03 3601.5,-103.029"></polygon>
<text text-anchor="middle" x="3613.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node74 -->
<g id="node147" class="node"><title>Node74</title>
<ellipse fill="none" stroke="black" cx="3704" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3704" y="-44.8" font-family="Times,serif" font-size="14.00">Node 74</text>
</g>
<!-- Node75&#45;&gt;Node74 -->
<g id="edge142" class="edge"><title>Node75-&gt;Node74</title>
<path fill="none" stroke="black" d="M3704,-156.614C3704,-139.906 3704,-120.635 3704,-103.112"></path>
<polygon fill="black" stroke="black" points="3707.5,-103.029 3704,-93.0295 3700.5,-103.03 3707.5,-103.029"></polygon>
<text text-anchor="middle" x="3715.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node80 -->
<g id="node153" class="node"><title>Node80</title>
<ellipse fill="none" stroke="black" cx="3995" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3995" y="-348.8" font-family="Times,serif" font-size="14.00">Node 80</text>
</g>
<!-- Node84&#45;&gt;Node80 -->
<g id="edge162" class="edge"><title>Node84-&gt;Node80</title>
<path fill="none" stroke="black" d="M3995,-460.614C3995,-443.906 3995,-424.635 3995,-407.112"></path>
<polygon fill="black" stroke="black" points="3998.5,-407.029 3995,-397.029 3991.5,-407.03 3998.5,-407.029"></polygon>
<text text-anchor="middle" x="4006.66" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node88 -->
<g id="node167" class="node"><title>Node88</title>
<ellipse fill="none" stroke="black" cx="4287" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4287" y="-348.8" font-family="Times,serif" font-size="14.00">Node 88</text>
</g>
<!-- Node84&#45;&gt;Node88 -->
<g id="edge174" class="edge"><title>Node84-&gt;Node88</title>
<path fill="none" stroke="black" d="M4033.78,-484.081C4086.68,-456.905 4181.45,-408.223 4238.84,-378.74"></path>
<polygon fill="black" stroke="black" points="4240.77,-381.684 4248.06,-374.001 4237.57,-375.457 4240.77,-381.684"></polygon>
<text text-anchor="middle" x="4174.56" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node78 -->
<g id="node154" class="node"><title>Node78</title>
<ellipse fill="none" stroke="black" cx="3916" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3916" y="-196.8" font-family="Times,serif" font-size="14.00">Node 78</text>
</g>
<!-- Node80&#45;&gt;Node78 -->
<g id="edge154" class="edge"><title>Node80-&gt;Node78</title>
<path fill="none" stroke="black" d="M3974.86,-313.761C3964.51,-294.102 3951.8,-269.966 3940.84,-249.162"></path>
<polygon fill="black" stroke="black" points="3943.86,-247.387 3936.1,-240.17 3937.67,-250.649 3943.86,-247.387"></polygon>
<text text-anchor="middle" x="3972.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node82 -->
<g id="node160" class="node"><title>Node82</title>
<ellipse fill="none" stroke="black" cx="4022" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4022" y="-196.8" font-family="Times,serif" font-size="14.00">Node 82</text>
</g>
<!-- Node80&#45;&gt;Node82 -->
<g id="edge160" class="edge"><title>Node80-&gt;Node82</title>
<path fill="none" stroke="black" d="M4002.66,-309.417C4005.74,-292.323 4009.32,-272.446 4012.56,-254.472"></path>
<polygon fill="black" stroke="black" points="4016.04,-254.891 4014.36,-244.429 4009.15,-253.651 4016.04,-254.891"></polygon>
<text text-anchor="middle" x="4026.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node77 -->
<g id="node155" class="node"><title>Node77</title>
<ellipse fill="none" stroke="black" cx="3810" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3810" y="-44.8" font-family="Times,serif" font-size="14.00">Node 77</text>
</g>
<!-- Node78&#45;&gt;Node77 -->
<g id="edge150" class="edge"><title>Node78-&gt;Node77</title>
<path fill="none" stroke="black" d="M3890.88,-164.452C3875.9,-143.25 3856.76,-116.166 3840.86,-93.6688"></path>
<polygon fill="black" stroke="black" points="3843.57,-91.4395 3834.94,-85.2927 3837.85,-95.4793 3843.57,-91.4395"></polygon>
<text text-anchor="middle" x="3881.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node79 -->
<g id="node157" class="node"><title>Node79</title>
<ellipse fill="none" stroke="black" cx="3916" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="3916" y="-44.8" font-family="Times,serif" font-size="14.00">Node 79</text>
</g>
<!-- Node78&#45;&gt;Node79 -->
<g id="edge152" class="edge"><title>Node78-&gt;Node79</title>
<path fill="none" stroke="black" d="M3916,-156.614C3916,-139.906 3916,-120.635 3916,-103.112"></path>
<polygon fill="black" stroke="black" points="3919.5,-103.029 3916,-93.0295 3912.5,-103.03 3919.5,-103.029"></polygon>
<text text-anchor="middle" x="3931.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node81 -->
<g id="node161" class="node"><title>Node81</title>
<ellipse fill="none" stroke="black" cx="4022" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4022" y="-44.8" font-family="Times,serif" font-size="14.00">Node 81</text>
</g>
<!-- Node82&#45;&gt;Node81 -->
<g id="edge156" class="edge"><title>Node82-&gt;Node81</title>
<path fill="none" stroke="black" d="M4022,-156.614C4022,-139.906 4022,-120.635 4022,-103.112"></path>
<polygon fill="black" stroke="black" points="4025.5,-103.029 4022,-93.0295 4018.5,-103.03 4025.5,-103.029"></polygon>
<text text-anchor="middle" x="4033.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node83 -->
<g id="node163" class="node"><title>Node83</title>
<ellipse fill="none" stroke="black" cx="4128" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4128" y="-44.8" font-family="Times,serif" font-size="14.00">Node 83</text>
</g>
<!-- Node82&#45;&gt;Node83 -->
<g id="edge158" class="edge"><title>Node82-&gt;Node83</title>
<path fill="none" stroke="black" d="M4047.12,-164.452C4062.1,-143.25 4081.24,-116.166 4097.14,-93.6688"></path>
<polygon fill="black" stroke="black" points="4100.15,-95.4793 4103.06,-85.2927 4094.43,-91.4395 4100.15,-95.4793"></polygon>
<text text-anchor="middle" x="4097.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node86 -->
<g id="node168" class="node"><title>Node86</title>
<ellipse fill="none" stroke="black" cx="4287" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4287" y="-196.8" font-family="Times,serif" font-size="14.00">Node 86</text>
</g>
<!-- Node88&#45;&gt;Node86 -->
<g id="edge168" class="edge"><title>Node88-&gt;Node86</title>
<path fill="none" stroke="black" d="M4287,-308.614C4287,-291.906 4287,-272.635 4287,-255.112"></path>
<polygon fill="black" stroke="black" points="4290.5,-255.029 4287,-245.029 4283.5,-255.03 4290.5,-255.029"></polygon>
<text text-anchor="middle" x="4298.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node90 -->
<g id="node174" class="node"><title>Node90</title>
<ellipse fill="none" stroke="black" cx="4393" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4393" y="-196.8" font-family="Times,serif" font-size="14.00">Node 90</text>
</g>
<!-- Node88&#45;&gt;Node90 -->
<g id="edge172" class="edge"><title>Node88-&gt;Node90</title>
<path fill="none" stroke="black" d="M4312.12,-316.452C4327.1,-295.25 4346.24,-268.166 4362.14,-245.669"></path>
<polygon fill="black" stroke="black" points="4365.15,-247.479 4368.06,-237.293 4359.43,-243.44 4365.15,-247.479"></polygon>
<text text-anchor="middle" x="4362.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node85 -->
<g id="node169" class="node"><title>Node85</title>
<ellipse fill="none" stroke="black" cx="4234" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4234" y="-44.8" font-family="Times,serif" font-size="14.00">Node 85</text>
</g>
<!-- Node86&#45;&gt;Node85 -->
<g id="edge164" class="edge"><title>Node86-&gt;Node85</title>
<path fill="none" stroke="black" d="M4272.52,-159.012C4266.09,-140.831 4258.47,-119.268 4251.72,-100.138"></path>
<polygon fill="black" stroke="black" points="4255,-98.9414 4248.37,-90.6787 4248.4,-101.273 4255,-98.9414"></polygon>
<text text-anchor="middle" x="4275.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node87 -->
<g id="node171" class="node"><title>Node87</title>
<ellipse fill="none" stroke="black" cx="4340" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4340" y="-44.8" font-family="Times,serif" font-size="14.00">Node 87</text>
</g>
<!-- Node86&#45;&gt;Node87 -->
<g id="edge166" class="edge"><title>Node86-&gt;Node87</title>
<path fill="none" stroke="black" d="M4301.48,-159.012C4307.91,-140.831 4315.53,-119.268 4322.28,-100.138"></path>
<polygon fill="black" stroke="black" points="4325.6,-101.273 4325.63,-90.6787 4319,-98.9414 4325.6,-101.273"></polygon>
<text text-anchor="middle" x="4332.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node89 -->
<g id="node175" class="node"><title>Node89</title>
<ellipse fill="none" stroke="black" cx="4446" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4446" y="-44.8" font-family="Times,serif" font-size="14.00">Node 89</text>
</g>
<!-- Node90&#45;&gt;Node89 -->
<g id="edge170" class="edge"><title>Node90-&gt;Node89</title>
<path fill="none" stroke="black" d="M4407.48,-159.012C4413.91,-140.831 4421.53,-119.268 4428.28,-100.138"></path>
<polygon fill="black" stroke="black" points="4431.6,-101.273 4431.63,-90.6787 4425,-98.9414 4431.6,-101.273"></polygon>
<text text-anchor="middle" x="4434.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node99 -->
<g id="node182" class="node"><title>Node99</title>
<ellipse fill="none" stroke="black" cx="4859" cy="-505" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4859" y="-500.8" font-family="Times,serif" font-size="14.00">Node 99</text>
</g>
<!-- Node106&#45;&gt;Node99 -->
<g id="edge206" class="edge"><title>Node106-&gt;Node99</title>
<path fill="none" stroke="black" d="M4859,-608.127C4859,-592.583 4859,-575.243 4859,-559.327"></path>
<polygon fill="black" stroke="black" points="4862.5,-559.107 4859,-549.107 4855.5,-559.107 4862.5,-559.107"></polygon>
<text text-anchor="middle" x="4870.66" y="-576.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node114 -->
<g id="node210" class="node"><title>Node114</title>
<ellipse fill="none" stroke="black" cx="5532" cy="-505" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5532" y="-500.8" font-family="Times,serif" font-size="14.00">Node 114</text>
</g>
<!-- Node106&#45;&gt;Node114 -->
<g id="edge234" class="edge"><title>Node106-&gt;Node114</title>
<path fill="none" stroke="black" d="M4906.32,-645.452C5026.76,-618.61 5344.53,-547.784 5474.93,-518.721"></path>
<polygon fill="black" stroke="black" points="5475.73,-522.128 5484.73,-516.536 5474.21,-515.295 5475.73,-522.128"></polygon>
<text text-anchor="middle" x="5251.56" y="-576.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node95 -->
<g id="node183" class="node"><title>Node95</title>
<ellipse fill="none" stroke="black" cx="4817" cy="-353" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4817" y="-348.8" font-family="Times,serif" font-size="14.00">Node 95</text>
</g>
<!-- Node99&#45;&gt;Node95 -->
<g id="edge192" class="edge"><title>Node99-&gt;Node95</title>
<path fill="none" stroke="black" d="M4847.3,-462.217C4842.36,-444.581 4836.57,-423.875 4831.37,-405.323"></path>
<polygon fill="black" stroke="black" points="4834.7,-404.245 4828.64,-395.559 4827.96,-406.133 4834.7,-404.245"></polygon>
<text text-anchor="middle" x="4852.66" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node103 -->
<g id="node197" class="node"><title>Node103</title>
<ellipse fill="none" stroke="black" cx="5025" cy="-353" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5025" y="-348.8" font-family="Times,serif" font-size="14.00">Node 103</text>
</g>
<!-- Node99&#45;&gt;Node103 -->
<g id="edge204" class="edge"><title>Node99-&gt;Node103</title>
<path fill="none" stroke="black" d="M4891.4,-474.722C4917.1,-451.499 4953.27,-418.817 4981.49,-393.313"></path>
<polygon fill="black" stroke="black" points="4984.15,-395.626 4989.23,-386.324 4979.46,-390.432 4984.15,-395.626"></polygon>
<text text-anchor="middle" x="4967.56" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node93 -->
<g id="node184" class="node"><title>Node93</title>
<ellipse fill="none" stroke="black" cx="4658" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4658" y="-196.8" font-family="Times,serif" font-size="14.00">Node 93</text>
</g>
<!-- Node95&#45;&gt;Node93 -->
<g id="edge184" class="edge"><title>Node95-&gt;Node93</title>
<path fill="none" stroke="black" d="M4785.21,-322.006C4759.86,-298.092 4724.24,-264.492 4697.14,-238.926"></path>
<polygon fill="black" stroke="black" points="4699.41,-236.259 4689.74,-231.942 4694.61,-241.35 4699.41,-236.259"></polygon>
<text text-anchor="middle" x="4759.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node97 -->
<g id="node190" class="node"><title>Node97</title>
<ellipse fill="none" stroke="black" cx="4817" cy="-201" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4817" y="-196.8" font-family="Times,serif" font-size="14.00">Node 97</text>
</g>
<!-- Node95&#45;&gt;Node97 -->
<g id="edge190" class="edge"><title>Node95-&gt;Node97</title>
<path fill="none" stroke="black" d="M4817,-308.614C4817,-291.906 4817,-272.635 4817,-255.112"></path>
<polygon fill="black" stroke="black" points="4820.5,-255.029 4817,-245.029 4813.5,-255.03 4820.5,-255.029"></polygon>
<text text-anchor="middle" x="4832.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node92 -->
<g id="node185" class="node"><title>Node92</title>
<ellipse fill="none" stroke="black" cx="4552" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4552" y="-44.8" font-family="Times,serif" font-size="14.00">Node 92</text>
</g>
<!-- Node93&#45;&gt;Node92 -->
<g id="edge180" class="edge"><title>Node93-&gt;Node92</title>
<path fill="none" stroke="black" d="M4632.88,-164.452C4617.9,-143.25 4598.76,-116.166 4582.86,-93.6688"></path>
<polygon fill="black" stroke="black" points="4585.57,-91.4395 4576.94,-85.2927 4579.85,-95.4793 4585.57,-91.4395"></polygon>
<text text-anchor="middle" x="4623.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node94 -->
<g id="node187" class="node"><title>Node94</title>
<ellipse fill="none" stroke="black" cx="4658" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4658" y="-44.8" font-family="Times,serif" font-size="14.00">Node 94</text>
</g>
<!-- Node93&#45;&gt;Node94 -->
<g id="edge182" class="edge"><title>Node93-&gt;Node94</title>
<path fill="none" stroke="black" d="M4658,-156.614C4658,-139.906 4658,-120.635 4658,-103.112"></path>
<polygon fill="black" stroke="black" points="4661.5,-103.029 4658,-93.0295 4654.5,-103.03 4661.5,-103.029"></polygon>
<text text-anchor="middle" x="4673.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node96 -->
<g id="node191" class="node"><title>Node96</title>
<ellipse fill="none" stroke="black" cx="4764" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4764" y="-44.8" font-family="Times,serif" font-size="14.00">Node 96</text>
</g>
<!-- Node97&#45;&gt;Node96 -->
<g id="edge186" class="edge"><title>Node97-&gt;Node96</title>
<path fill="none" stroke="black" d="M4802.52,-159.012C4796.09,-140.831 4788.47,-119.268 4781.72,-100.138"></path>
<polygon fill="black" stroke="black" points="4785,-98.9414 4778.37,-90.6787 4778.4,-101.273 4785,-98.9414"></polygon>
<text text-anchor="middle" x="4805.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node98 -->
<g id="node193" class="node"><title>Node98</title>
<ellipse fill="none" stroke="black" cx="4870" cy="-49" rx="44.0341" ry="44.0454"></ellipse>
<text text-anchor="middle" x="4870" y="-44.8" font-family="Times,serif" font-size="14.00">Node 98</text>
</g>
<!-- Node97&#45;&gt;Node98 -->
<g id="edge188" class="edge"><title>Node97-&gt;Node98</title>
<path fill="none" stroke="black" d="M4831.48,-159.012C4837.91,-140.831 4845.53,-119.268 4852.28,-100.138"></path>
<polygon fill="black" stroke="black" points="4855.6,-101.273 4855.63,-90.6787 4849,-98.9414 4855.6,-101.273"></polygon>
<text text-anchor="middle" x="4862.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node101 -->
<g id="node198" class="node"><title>Node101</title>
<ellipse fill="none" stroke="black" cx="5025" cy="-201" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5025" y="-196.8" font-family="Times,serif" font-size="14.00">Node 101</text>
</g>
<!-- Node103&#45;&gt;Node101 -->
<g id="edge198" class="edge"><title>Node103-&gt;Node101</title>
<path fill="none" stroke="black" d="M5025,-304.127C5025,-290.19 5025,-274.809 5025,-260.306"></path>
<polygon fill="black" stroke="black" points="5028.5,-259.933 5025,-249.933 5021.5,-259.933 5028.5,-259.933"></polygon>
<text text-anchor="middle" x="5036.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node105 -->
<g id="node204" class="node"><title>Node105</title>
<ellipse fill="none" stroke="black" cx="5155" cy="-201" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5155" y="-196.8" font-family="Times,serif" font-size="14.00">Node 105</text>
</g>
<!-- Node103&#45;&gt;Node105 -->
<g id="edge202" class="edge"><title>Node103-&gt;Node105</title>
<path fill="none" stroke="black" d="M5056.47,-315.689C5074.69,-294.67 5097.74,-268.069 5116.97,-245.883"></path>
<polygon fill="black" stroke="black" points="5119.69,-248.085 5123.6,-238.236 5114.4,-243.501 5119.69,-248.085"></polygon>
<text text-anchor="middle" x="5113.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node100 -->
<g id="node199" class="node"><title>Node100</title>
<ellipse fill="none" stroke="black" cx="4981" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="4981" y="-44.8" font-family="Times,serif" font-size="14.00">Node 100</text>
</g>
<!-- Node101&#45;&gt;Node100 -->
<g id="edge194" class="edge"><title>Node101-&gt;Node100</title>
<path fill="none" stroke="black" d="M5011.44,-153.771C5006.99,-138.587 5001.99,-121.549 4997.35,-105.736"></path>
<polygon fill="black" stroke="black" points="5000.69,-104.687 4994.52,-96.0763 4993.97,-106.657 5000.69,-104.687"></polygon>
<text text-anchor="middle" x="5017.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node102 -->
<g id="node201" class="node"><title>Node102</title>
<ellipse fill="none" stroke="black" cx="5097" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5097" y="-44.8" font-family="Times,serif" font-size="14.00">Node 102</text>
</g>
<!-- Node101&#45;&gt;Node102 -->
<g id="edge196" class="edge"><title>Node101-&gt;Node102</title>
<path fill="none" stroke="black" d="M5045.83,-156.614C5053.96,-139.667 5063.36,-120.085 5071.87,-102.363"></path>
<polygon fill="black" stroke="black" points="5075.05,-103.819 5076.22,-93.2887 5068.74,-100.789 5075.05,-103.819"></polygon>
<text text-anchor="middle" x="5081.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node104 -->
<g id="node205" class="node"><title>Node104</title>
<ellipse fill="none" stroke="black" cx="5213" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5213" y="-44.8" font-family="Times,serif" font-size="14.00">Node 104</text>
</g>
<!-- Node105&#45;&gt;Node104 -->
<g id="edge200" class="edge"><title>Node105-&gt;Node104</title>
<path fill="none" stroke="black" d="M5172.4,-154.995C5178.57,-139.053 5185.57,-120.945 5192,-104.311"></path>
<polygon fill="black" stroke="black" points="5195.37,-105.304 5195.71,-94.7145 5188.84,-102.779 5195.37,-105.304"></polygon>
<text text-anchor="middle" x="5199.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node110 -->
<g id="node211" class="node"><title>Node110</title>
<ellipse fill="none" stroke="black" cx="5532" cy="-353" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5532" y="-348.8" font-family="Times,serif" font-size="14.00">Node 110</text>
</g>
<!-- Node114&#45;&gt;Node110 -->
<g id="edge220" class="edge"><title>Node114-&gt;Node110</title>
<path fill="none" stroke="black" d="M5532,-456.127C5532,-442.19 5532,-426.809 5532,-412.306"></path>
<polygon fill="black" stroke="black" points="5535.5,-411.933 5532,-401.933 5528.5,-411.933 5535.5,-411.933"></polygon>
<text text-anchor="middle" x="5543.66" y="-424.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node118 -->
<g id="node225" class="node"><title>Node118</title>
<ellipse fill="none" stroke="black" cx="5822" cy="-353" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5822" y="-348.8" font-family="Times,serif" font-size="14.00">Node 118</text>
</g>
<!-- Node114&#45;&gt;Node118 -->
<g id="edge232" class="edge"><title>Node114-&gt;Node118</title>
<path fill="none" stroke="black" d="M5574.79,-481.867C5626.73,-455.003 5714.26,-409.726 5770.03,-380.882"></path>
<polygon fill="black" stroke="black" points="5771.76,-383.927 5779.03,-376.224 5768.54,-377.709 5771.76,-383.927"></polygon>
<text text-anchor="middle" x="5710.56" y="-424.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node108 -->
<g id="node212" class="node"><title>Node108</title>
<ellipse fill="none" stroke="black" cx="5445" cy="-201" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5445" y="-196.8" font-family="Times,serif" font-size="14.00">Node 108</text>
</g>
<!-- Node110&#45;&gt;Node108 -->
<g id="edge212" class="edge"><title>Node110-&gt;Node108</title>
<path fill="none" stroke="black" d="M5507.77,-310.217C5497.35,-292.256 5485.08,-271.111 5474.17,-252.299"></path>
<polygon fill="black" stroke="black" points="5477.15,-250.454 5469.1,-243.559 5471.09,-253.966 5477.15,-250.454"></polygon>
<text text-anchor="middle" x="5505.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node112 -->
<g id="node218" class="node"><title>Node112</title>
<ellipse fill="none" stroke="black" cx="5561" cy="-201" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5561" y="-196.8" font-family="Times,serif" font-size="14.00">Node 112</text>
</g>
<!-- Node110&#45;&gt;Node112 -->
<g id="edge218" class="edge"><title>Node110-&gt;Node112</title>
<path fill="none" stroke="black" d="M5541.1,-304.951C5543.89,-290.5 5547,-274.434 5549.91,-259.374"></path>
<polygon fill="black" stroke="black" points="5553.42,-259.623 5551.89,-249.14 5546.55,-258.294 5553.42,-259.623"></polygon>
<text text-anchor="middle" x="5564.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node107 -->
<g id="node213" class="node"><title>Node107</title>
<ellipse fill="none" stroke="black" cx="5329" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5329" y="-44.8" font-family="Times,serif" font-size="14.00">Node 107</text>
</g>
<!-- Node108&#45;&gt;Node107 -->
<g id="edge208" class="edge"><title>Node108-&gt;Node107</title>
<path fill="none" stroke="black" d="M5415.43,-161.761C5399.96,-141.761 5380.91,-117.128 5364.64,-96.0818"></path>
<polygon fill="black" stroke="black" points="5367.2,-93.679 5358.32,-87.9096 5361.67,-97.9613 5367.2,-93.679"></polygon>
<text text-anchor="middle" x="5405.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node109 -->
<g id="node215" class="node"><title>Node109</title>
<ellipse fill="none" stroke="black" cx="5445" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5445" y="-44.8" font-family="Times,serif" font-size="14.00">Node 109</text>
</g>
<!-- Node108&#45;&gt;Node109 -->
<g id="edge210" class="edge"><title>Node108-&gt;Node109</title>
<path fill="none" stroke="black" d="M5445,-152.127C5445,-138.19 5445,-122.809 5445,-108.306"></path>
<polygon fill="black" stroke="black" points="5448.5,-107.933 5445,-97.933 5441.5,-107.933 5448.5,-107.933"></polygon>
<text text-anchor="middle" x="5460.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node111 -->
<g id="node219" class="node"><title>Node111</title>
<ellipse fill="none" stroke="black" cx="5561" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5561" y="-44.8" font-family="Times,serif" font-size="14.00">Node 111</text>
</g>
<!-- Node112&#45;&gt;Node111 -->
<g id="edge214" class="edge"><title>Node112-&gt;Node111</title>
<path fill="none" stroke="black" d="M5561,-152.127C5561,-138.19 5561,-122.809 5561,-108.306"></path>
<polygon fill="black" stroke="black" points="5564.5,-107.933 5561,-97.933 5557.5,-107.933 5564.5,-107.933"></polygon>
<text text-anchor="middle" x="5572.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node113 -->
<g id="node221" class="node"><title>Node113</title>
<ellipse fill="none" stroke="black" cx="5677" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5677" y="-44.8" font-family="Times,serif" font-size="14.00">Node 113</text>
</g>
<!-- Node112&#45;&gt;Node113 -->
<g id="edge216" class="edge"><title>Node112-&gt;Node113</title>
<path fill="none" stroke="black" d="M5590.57,-161.761C5606.04,-141.761 5625.09,-117.128 5641.36,-96.0818"></path>
<polygon fill="black" stroke="black" points="5644.33,-97.9613 5647.68,-87.9096 5638.8,-93.679 5644.33,-97.9613"></polygon>
<text text-anchor="middle" x="5641.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node116 -->
<g id="node226" class="node"><title>Node116</title>
<ellipse fill="none" stroke="black" cx="5822" cy="-201" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5822" y="-196.8" font-family="Times,serif" font-size="14.00">Node 116</text>
</g>
<!-- Node118&#45;&gt;Node116 -->
<g id="edge226" class="edge"><title>Node118-&gt;Node116</title>
<path fill="none" stroke="black" d="M5822,-304.127C5822,-290.19 5822,-274.809 5822,-260.306"></path>
<polygon fill="black" stroke="black" points="5825.5,-259.933 5822,-249.933 5818.5,-259.933 5825.5,-259.933"></polygon>
<text text-anchor="middle" x="5833.66" y="-272.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node120 -->
<g id="node232" class="node"><title>Node120</title>
<ellipse fill="none" stroke="black" cx="5996" cy="-201" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5996" y="-196.8" font-family="Times,serif" font-size="14.00">Node 120</text>
</g>
<!-- Node118&#45;&gt;Node120 -->
<g id="edge230" class="edge"><title>Node118-&gt;Node120</title>
<path fill="none" stroke="black" d="M5858.48,-320.555C5885.62,-297.155 5922.81,-265.097 5951.67,-240.217"></path>
<polygon fill="black" stroke="black" points="5954.28,-242.584 5959.57,-233.404 5949.71,-237.282 5954.28,-242.584"></polygon>
<text text-anchor="middle" x="5935.56" y="-272.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node115 -->
<g id="node227" class="node"><title>Node115</title>
<ellipse fill="none" stroke="black" cx="5793" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5793" y="-44.8" font-family="Times,serif" font-size="14.00">Node 115</text>
</g>
<!-- Node116&#45;&gt;Node115 -->
<g id="edge222" class="edge"><title>Node116-&gt;Node115</title>
<path fill="none" stroke="black" d="M5812.9,-152.951C5810.11,-138.5 5807,-122.434 5804.09,-107.374"></path>
<polygon fill="black" stroke="black" points="5807.45,-106.294 5802.11,-97.1401 5800.58,-107.623 5807.45,-106.294"></polygon>
<text text-anchor="middle" x="5821.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
<!-- Node117 -->
<g id="node229" class="node"><title>Node117</title>
<ellipse fill="none" stroke="black" cx="5909" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="5909" y="-44.8" font-family="Times,serif" font-size="14.00">Node 117</text>
</g>
<!-- Node116&#45;&gt;Node117 -->
<g id="edge224" class="edge"><title>Node116-&gt;Node117</title>
<path fill="none" stroke="black" d="M5846.23,-158.217C5856.65,-140.256 5868.92,-119.111 5879.83,-100.299"></path>
<polygon fill="black" stroke="black" points="5882.91,-101.966 5884.9,-91.5593 5876.85,-98.4536 5882.91,-101.966"></polygon>
<text text-anchor="middle" x="5886.56" y="-120.8" font-family="Times,serif" font-size="14.00">Right</text>
</g>
<!-- Node119 -->
<g id="node233" class="node"><title>Node119</title>
<ellipse fill="none" stroke="black" cx="6025" cy="-49" rx="48.2785" ry="48.7028"></ellipse>
<text text-anchor="middle" x="6025" y="-44.8" font-family="Times,serif" font-size="14.00">Node 119</text>
</g>
<!-- Node120&#45;&gt;Node119 -->
<g id="edge228" class="edge"><title>Node120-&gt;Node119</title>
<path fill="none" stroke="black" d="M6005.1,-152.951C6007.89,-138.5 6011,-122.434 6013.91,-107.374"></path>
<polygon fill="black" stroke="black" points="6017.42,-107.623 6015.89,-97.1401 6010.55,-106.294 6017.42,-107.623"></polygon>
<text text-anchor="middle" x="6024.66" y="-120.8" font-family="Times,serif" font-size="14.00">Left</text>
</g>
</g>
</svg>
*/

