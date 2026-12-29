/* Xholon Runtime Framework - executes event-driven & dynamic applications
 * Copyright (C) 2026 Ken Webb
 *
 * This library is free software; you can redistribute it and/or modify
 * it under the terms of the GNU Lesser General Public License
 * as published by the Free Software Foundation; either version 2.1
 * of the License, or (at your option) any later version.
 *
 * This library is distributed in the hope that it will be useful, but
 * WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU
 * Lesser General Public License for more details.
 *
 * You should have received a copy of the GNU Lesser General Public
 * License along with this library; if not, write to the Free Software
 * Foundation, Inc., 59 Temple Place, Suite 330, Boston, MA 02111-1307  USA
 */

package org.primordion.ef.other;

import java.util.Date;

import org.primordion.xholon.base.IXholon;
import org.primordion.xholon.common.mechanism.CeStateMachineEntity;
import org.primordion.ef.AbstractXholon2ExternalFormat;
import org.primordion.xholon.service.ef.IXholon2ExternalFormat;

/**
 * Export a Xholon model in a Box Notation format.
 * correct example of the output (how it should be):
[
  "Chameleon",
  [
    [
      "RecipeSystem",
      [
        [
          "Pommes Frites",
          [
            [
              "Ingredients",
              [
                [
                  "potato",
                  null
                ]
              ]
            ],
            [
              "Fish",
              [
                [
                  "Bake",
                  [
                    [
                      "DotWith",
                      [
                        [
                          "SprinkleWith",
                          [
                            [
                              "PourOver",
                              [
                                [
                                  "Add",
                                  [
                                    [
                                      "Add",
                                      [
                                        [
                                          "Add",
                                          [
                                            [
                                              "Grind",
                                              [
                                                [
                                                  "Hazelnut",
                                                  null
                                                ]
                                              ],
                                              [
                                                "Milk",
                                                null
                                              ]
                                            ]
                                          ],
                                          [
                                            "Cheese",
                                            null
                                          ]
                                        ]
                                      ],
                                      [
                                        "Sherry",
                                        null
                                      ]
                                    ]
                                  ],
                                  [
                                    "RubWith",
                                    [
                                      [
                                        "LetStand",
                                        [
                                          [
                                            "BrushWith",
                                            [
                                              [
                                                "Bone",
                                                [
                                                  [
                                                    "Slice",
                                                    [
                                                      [
                                                        "Fish",
                                                        null
                                                      ]
                                                    ]
                                                  ],
                                                  [
                                                    "Mix",
                                                    [
                                                      [
                                                        "Add",
                                                        [
                                                          [
                                                            "Salt",
                                                            [
                                                              "Pepper",
                                                              null
                                                            ]
                                                          ]
                                                        ],
                                                        [
                                                          "LemonJuice",
                                                          null
                                                        ]
                                                      ]
                                                    ]
                                                  ]
                                                ]
                                              ],
                                              [
                                                "Butter",
                                                null
                                              ]
                                            ]
                                          ]
                                        ]
                                      ],
                                      [
                                        "And",
                                        [
                                          [
                                            "And",
                                            [
                                              [
                                                "And",
                                                [
                                                  [
                                                    "Salt",
                                                    [
                                                      "Pepper",
                                                      null
                                                    ]
                                                  ]
                                                ],
                                                [
                                                  "Nutmeg",
                                                  null
                                                ]
                                              ]
                                            ],
                                            [
                                              "Breadcrumbs",
                                              null
                                            ]
                                          ]
                                        ]
                                      ]
                                    ],
                                    [
                                      "Butter",
                                      null
                                    ]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ]
  ]
]

 * 
 * @author <a href="mailto:ken@primordion.com">Ken Webb</a>
 * @see <a href="http://www.primordion.com/Xholon">Xholon Project website</a>
 * @since 0.9.1 (Created on Frbruary 1, 2026)
 * @see <a href="https://sicp.sourceacademy.org/chapters/2.2.html">Box Notation format</a>
 * @see <a href="https://gist.github.com/kenwebb/a3e08c9caf59947e9f3a73ac748f79b3">Lambda Calculus - 2025 Dec 30</a>
 * @see <a href="https://jsonlint.com/">for testing the JSON validity</a>
 */
@SuppressWarnings("serial")
public class Xholon2BoxNotationHB extends AbstractXholon2ExternalFormat implements IXholon2ExternalFormat {
  
  private String outFileName;
  private String outPath = "./ef/boxnotHB/";
  private String modelName;
  private IXholon root; // the root of this subtree
  private StringBuilder sb;
  
  /** Current date and time. */
  private Date timeNow;
  private long timeStamp;
  
  /** Whether or not to show state machine nodes. */
  private boolean shouldShowStateMachineEntities = false;
  
  /** Template to use when writing out node names. */
  //protected String nameTemplate = "r:C^^^";
  //protected String nameTemplate = "^^C^^^"; // don't include role name
  protected String nameTemplate = "R^^^^^";
  
  protected String comma = ",";
  
  private Object lambd;
  
  /**
   * Constructor.
   */
  public Xholon2BoxNotationHB() {}
  
  public native Object getLambd() /*-{
    console.log("starting native pair(): ", x, y);
    console.log($wnd);
    console.log($wnd.xh);
    console.log($wnd.xh.lambd);
    var lambd = $wnd.xh.lambd("default");
    console.log(lambd);
    return lambd;
  }-*/;
  
  public void setLambd() {
    this.lambd = setLambdNative();
  }
  
  public native Object setLambdNative() /*-{
    //this.outFileName = outFileName;
    console.log("setLambd(): ");
    console.log($wnd);
    console.log($wnd.xh);
    console.log($wnd.xh.lambd);
    var lambd = $wnd.xh.lambd("default");
    return lambd;
  }-*/;
  
  @Override
  public String getVal_String() {
    return sb.toString();
  }
  
  /*
   * @see org.primordion.xholon.io.IXholon2ExternalFormat#initialize(java.lang.String, java.lang.String, org.primordion.xholon.base.IXholon)
   */
  public boolean initialize(String mmFileName, String modelName, IXholon root) {
    timeNow = new Date();
    timeStamp = timeNow.getTime();
    if (mmFileName == null) {
      this.outFileName = outPath + root.getXhcName() + "_" + root.getId() + "_" + timeStamp + ".hs";
    }
    else {
      this.outFileName = mmFileName;
    }
    this.modelName = modelName;
    this.root = root;
    return true;
  }
  
  /*
   * @see org.primordion.xholon.io.IXholon2ExternalFormat#writeAll()
   */
  public void writeAll() {
    sb = new StringBuilder();
    
    if (root.getFirstChild() == null) {
      String nodeDescrip = buildNameOrDescription(root, root.getName(nameTemplate), getDataFormat());
      String quote = "\"";
      if (nodeDescrip.startsWith("{")) {
        quote = "";
      }

      sb
      .append(getOpenBracket())
      .append(quote)
      .append(nodeDescrip)
      .append(quote)
      .append(comma)
      .append(" null")
      .append(getCloseBracket())
      .append("\n");
    }
    else {
      writeNode(root, " ");
      sb
      .append(getCloseBracket())
      .append("\n");
    }
    writeToTarget(sb.toString(), outFileName, outPath, root);
    // TODO there may be extra commas in the last few lines
    // TODO there may be missing end brackrys at the end
  }
  
  protected void writeNode(IXholon node, String indent) {
    // only show state machine nodes if should show them, or if root is a StateMachineCE
    if ((node.getXhcId() == CeStateMachineEntity.StateMachineCE)
        && (shouldShowStateMachineEntities == false)
        && (node != root)) {
      return;
    }
    
    // REPLACE  OLD
    /*String nodeName = node.getName(nameTemplate);
    String dataFormatJsonStr = getDataFormat();
    consoleLog(dataFormatJsonStr);
    String nodeDescrip = buildDescription(node, dataFormatJsonStr);
    String quote = "";
    if (nodeDescrip == null) {
      nodeDescrip = nodeName;
      quote = "\"";
    }*/
    // END REPLACE
    
    // a more comprehensive description of the object/node
    //dataFormat = '{"name": "r:C^^^", "role": "r^^^^^", "xhcname": "^^C^^^"}';
    String nodeDescrip = buildNameOrDescription(node, node.getName(nameTemplate), getDataFormat());
    String quote = "\"";
    if (nodeDescrip.startsWith("{")) {
      quote = "";
    }
    
    // handle the dataFormat to generate data for this node; convert JSON to JSO
    sb
    .append("\n")
    .append(indent)
    .append(getOpenBracket())
    .append(quote)
    .append(nodeDescrip)
    .append(quote);
    
    if (node.getFirstChild() == null && node.getNextSibling() == null) {
      sb
      .append(comma)
      .append(" null")
      .append(getCloseBracket());
      return;
    }
    else {
      sb
      .append(comma)
      .append(" ");
    }
    
    // do first()
    if (node.getFirstChild() != null) {
      sb
      .append("\n")
      .append(indent)
      .append(getOpenBracket());
      writeNode(node.getFirstChild(), indent + " ");
      sb
      .append(getCloseBracket());
      if (node.getNextSibling() != null) {
        sb
        .append(comma);  // returning from a child, it needs a comma, IF this node has a nextSibling
      }
      sb
      .append("\n")
      .append(indent);
    }
    else {
      
    }
    
    // do next()
    // ignore any sibling of the root node
    if ((node.getNextSibling() != null) && (node != root)) {
      writeNode(node.getNextSibling(), indent + " ");
      if ((node.getNextSibling().getNextSibling() == null)) {
        // this is the end of a sibling sequence, end of a list
      }
      sb
      .append(getCloseBracket());
    }
    else {
      
    }
  }
  
  /**
   * 
   */
  protected String buildNameOrDescription(Object node, String nodeName, String dataFormatJsonStr) {
    String nodeDescrip = buildDescription(node, dataFormatJsonStr);
    //String quote = "";
    if (nodeDescrip == null) {
      nodeDescrip = nodeName;
      //quote = "\"";
    }
    return nodeDescrip;
  }
  
  /**
   * Build a description of the node.
   * @param node an IXholon node
   * @param template a JSON template ex: '{"name": "r:C^^^", "role": "R^^^^^", "xhcname": "^^C^^^"}'
   * @return a String result of applying the template
   */
  protected native String buildDescription(Object node, String template)  /*-{
    console.log("starting buildDescription ...");
    if (template === null || template === "") {return null};
    var jso = JSON.parse(template);
    var result = {};
    if (jso.id) {
      result.id = node.id();
    }
    if (jso.name) {
      result.name = node.name(jso.name);
    }
    if (jso.role) {
      result.role = node.name(jso.role);
    }
    if (jso.xhcname) {
      result.xhcname = node.name(jso.xhcname);
    }
    if (jso.anno) {
      result.anno = node.anno();
    }
    var resultStr = JSON.stringify(result);
    return resultStr;
  }-*/;
  
  public native void consoleLog(Object obj) /*-{
    console.log(obj);
  }-*/;

/**
   * Make a JavaScript object with all the parameters for this external format.
   */
  protected native void makeEfParams() /*-{
    var p = {};
    //p.shouldShowStateMachineEntities = false;
    p.nameTemplate = "R^^^^^";
    p.dataFormat = '{"name": "r:C^^^", "role": "r^^^^^", "xhcname": "^^C^^^"}';
    //p.xhAttrReturnAll = true;
    //p.writeXholonId = false;
	  //p.writeXholonRoleName = true;
	  //p.writePorts = false;
    //p.writeAnnotations = true;
    p.shouldPrettyPrint = true;
    //p.writeAttributes = true;
    //p.writeStandardAttributes = true;
    //p.shouldWriteVal = true;
    //p.shouldWriteAllPorts = true;
    
    p.openBracket = "[";   // [ pair(
    p.closeBracket = "]";  // ] )
    
    this.efParams = p;
  }-*/;
  
  public native String getNameTemplate() /*-{
		return this.efParams.nameTemplate;
	}-*/;

	public native void setNameTemplate(String nameTemplate) /*-{
		this.efParams.nameTemplate = nameTemplate;
	}-*/;

  public native String getDataFormat() /*-{
		return this.efParams.dataFormat;
	}-*/;

	public native void setDataFormat(String dataFormat) /*-{
		this.efParams.dataFormat = dataFormat;
	}-*/;

  public native String getOpenBracket() /*-{
    return this.efParams.openBracket;
  }-*/;
  
  public native void setOpenBracket(String openBracket) /*-{
    this.efParams.openBracket = openBracket;
  }-*/;
  
  public native String getCloseBracket() /*-{
    return this.efParams.closeBracket;
  }-*/;
  
  public native void setCloseBracket(String closeBracket) /*-{
    this.efParams.closeBracket = closeBracket;
  }-*/;
  
  public String getOutFileName() {
    return outFileName;
  }

  public void setOutFileName(String outFileName) {
    this.outFileName = outFileName;
  }

  public String getModelName() {
    return modelName;
  }

  public void setModelName(String modelName) {
    this.modelName = modelName;
  }

  public IXholon getRoot() {
    return root;
  }

  public void setRoot(IXholon root) {
    this.root = root;
  }

  public boolean isShouldShowStateMachineEntities() {
    return shouldShowStateMachineEntities;
  }

  public void setShouldShowStateMachineEntities(
      boolean shouldShowStateMachineEntities) {
    this.shouldShowStateMachineEntities = shouldShowStateMachineEntities;
  }
  
  /*public String getNameTemplate() {
    return nameTemplate;
  }

  public void setNameTemplate(String nameTemplate) {
    this.nameTemplate = nameTemplate;
  }*/

  public String getOutPath() {
    return outPath;
  }

  public void setOutPath(String outPath) {
    this.outPath = outPath;
  }
  
  public native boolean isShouldPrettyPrint() /*-{
		return this.efParams.shouldPrettyPrint;
	}-*/;

	public native void setShouldPrettyPrint(boolean shouldPrettyPrint) /*-{
		this.efParams.shouldPrettyPrint = shouldPrettyPrint;
	}-*/;
	
}
