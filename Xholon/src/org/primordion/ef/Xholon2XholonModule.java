/* Xholon Runtime Framework - executes event-driven & dynamic applications
 * Copyright (C) 2025 Ken Webb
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

/*
result:
<HelloWorldSystem State="0" State="0">
  <Annotation>Hello and World cooperate to create Hello World!</Annotation>
  <Hello State="0" State="0"></Hello>
  <World State="0" State="0"></World>
</HelloWorldSystem>

17 Jul 2025  it works!
- I exported Cell Model, and then copies and pasted into a new file, with ih, cd, csh merged
 - I saved as /home/ken/gwtspace2025/Xholon/Xholon/module/moduleCellModel03.xml
- I then started the Chameleon app
 - pasted the contents of moduleCellModel03.xml into clipboard tab
 - did M S to show d3 circlepack, with one step, and then set it running
 - selected root node (Chameleon) in d3, and did Edit > PasteLastChild
 - it successfully ran, with cahnged pheneVal values
 */
package org.primordion.ef;

import java.util.Date;

import org.primordion.xholon.base.IXholon;
import org.primordion.xholon.app.IApplication;
import org.primordion.xholon.io.xml.IXholon2Xml;
import org.primordion.xholon.io.xml.XmlPrettyPrinter;
import org.primordion.xholon.service.ef.IXholon2ExternalFormat;
import org.primordion.ef.xholon.Xholon2Cd;

/**
 * Export a Xholon model in XML format.
 * @author <a href="mailto:ken@primordion.com">Ken Webb</a>
 * @see <a href="http://www.primordion.com/Xholon">Xholon Project website</a>
 * @since 0.9.2 (Created on July 15, 2025)
 */
@SuppressWarnings("serial")
public class Xholon2XholonModule extends AbstractXholon2ExternalFormat implements IXholon2ExternalFormat {

  private String outFileName;
  private String outPath = "./ef/xml/";
  private String modelName;
  private IXholon root;
  private StringBuilder sb;
  
  /** Current date and time. */
  private Date timeNow;
  private long timeStamp;
  
  private IXholon2ExternalFormat xholon2XmlIh; // ih
  private IXholon2ExternalFormat xholon2Cd;    // cd
  private IXholon2ExternalFormat xholon2Xml;   // csh
  
  /**
   * Constructor
   */
  public Xholon2XholonModule() {}
  
    @Override
  public String getVal_String() {
    return sb.toString();
  }
  
  /*
   * @see org.primordion.ef.IXholon2ExternalFormat#initialize(java.lang.String, java.lang.String, org.primordion.xholon.base.IXholon)
   */
  public boolean initialize(String outFileName, String modelName, IXholon root) {
    timeNow = new Date();
    timeStamp = timeNow.getTime();
    if (outFileName == null) {
      this.outFileName = outPath + root.getXhcName() + "_" + root.getId() + "_" + timeStamp + ".xml";
    }
    else {
      this.outFileName = outFileName;
    }
    this.modelName = modelName;
    this.root = root;
    
    xholon2XmlIh = new Xholon2XmlIh();
    xholon2XmlIh.initialize(outFileName, modelName, root);
    
    xholon2Cd = new Xholon2Cd();
    xholon2Cd.initialize(outFileName, modelName, root);
    
    xholon2Xml = new Xholon2Xml();
    xholon2Xml.initialize(outFileName, modelName, root);
    
    return true;
  }
  
    /*
   * @see org.primordion.ef.IXholon2ExternalFormat#writeAll()
   */
  public void writeAll() {
    
    String one =
  "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
+ "<XholonModule>\n"
+ "  <XholonMap>\n"
+ "   <Attribute_String roleName=\"ih\"><![CDATA[\n"
+ "<_-.XholonClass>\n";
    this.println(one);
    
    // use switch to call the specified ih... function
    String ihstr = "";
    switch (getIhWhereFrom()) {
    case "ihcurrent": ihstr = writeIhCurrent(); break;
    case "ihfile": ihstr = writeIhFile();break;
    default: ihstr = "<!-- ERROR: p.ihWhereFrom must be \"ihcurrent\" or \"ihfile\" -->\n"; break;
    }
    
    this.println(ihstr);
    
    String two = 
  "</_-.XholonClass>\n"
+ "    ]]></Attribute_String> <!-- end of ih -->\n"
+ "    \n"
+ "    <Attribute_String roleName=\"cd\">\n"
+ "    <!-- TODO for now, the cd content is being written to a separate tab called \"cd\" -->\n"
+ "    <![CDATA[\n";
    this.println(two);
    
    // write CD to a separate tab
    xholon2Cd.setWriteToTab(true); // false
    xholon2Cd.setWriteToPrintlnOut(false); // true
    xholon2Cd.writeAll();
    
    String three = 
  "    ]]></Attribute_String> <!-- end of cd -->\n"
+ "    \n"
+ "    <Attribute_String roleName=\"csh\"><![CDATA[\n"
+ "<_-.csh>\n";
    this.println(three);
    
    // CSH
    // write to the println out tab, rather than to a new tab
    xholon2Xml.setWriteToTab(false); // false
    xholon2Xml.setWriteToPrintlnOut(true); // true
    xholon2Xml.setEfParamsFromJsonString(this.getEfParamsAsJsonString());
    xholon2Xml.writeAll();
    
    String four = 
  "</_-.csh>\n"
+ "    ]]></Attribute_String> <!-- end of csh -->\n"
+ "    \n"
+ "  </XholonMap>\n"
+ "</XholonModule>";
    this.println(four);
  }
  
  /**
   * Make a JavaScript object with all the parameters for this external format.
   * 16 Jul 2025 p.xxx are taken fromXholon2Xml

   */
  protected native void makeEfParams() /*-{
    var p = {};
    p.xhAttrStyle = 1;
    p.nameTemplate = "^^C^^^";
    p.xhAttrReturnAll = true;
    p.writeStartDocument = false;
    p.writeXholonId = false;
    p.writeXholonRoleName = true;
    p.writePorts = false;
    p.writeAnnotations = true;
    p.shouldPrettyPrint = true;
    p.writeAttributes = true;
    p.writeStandardAttributes = true;
    p.shouldWriteVal = false;
    p.shouldWriteAllPorts = false;
    p.shouldWriteLinks = false;
    p.showComments = true;
    // 16 Jul 2025 - the following are new
    p.ihAppSpecificOnly = true; // only write out Xholon classes that are app-specific (id < 1000000)
    p.ihWhereFrom = "ihcurrent"; // ihfile(exactly as found in original ih.xml file) ihcurrent(current in-memory content)
    this.efParams = p;
  }-*/;
  
  // are these functions necessary? are they correct?
  public native boolean isIhAppSpecificOnly() /*-{return this.efParams.ihAppSpecificOnly;}-*/;
  public native void setIhAppSpecificOnly(boolean value) /*-{this.efParams.ihAppSpecificOnly = value;}-*/;
  public native String getIhWhereFrom() /*-{return this.efParams.ihWhereFrom;}-*/;
  public native boolean isWriteAnnotations() /*-{return this.efParams.writeAnnotations;}-*/;
  
  /**
   * Write the XmlIh inheritance hierarchy.  16 July 2025
   * see: public void toXml(IXholon2Xml xholon2xml, IXmlWriter xmlWriter)
   */
  protected String writeIhCurrent() {
    StringBuilder sb = new StringBuilder();
    IApplication app = root.getApp();
    IXholon ihRoot = app.getXhcRoot();
    ih2Xml(ihRoot, sb, "");
    String ihstr = sb.toString();
    return ihstr;
  }
  
  /**
   * Write ih String from ih.xml file.
   */
  protected String writeIhFile() {
    xholon2XmlIh.setWriteToTab(false); // false
    xholon2XmlIh.setWriteToPrintlnOut(true); // true
    xholon2XmlIh.writeAll();
    return "";
  }
  
  /*
   * @see org.primordion.xholon.base.IXholon#toXml(org.primordion.xholon.io.xml.IXholon2Xml, org.primordion.xholon.io.xml.XmlWriter)
   */
  //public void toXml(IXholon2Xml xholon2xml, IXmlWriter xmlWriter)
  protected void ih2Xml(IXholon node, StringBuilder sb, String blanks)
  {
    int id = node.getId();
    boolean hasChildNodes = node.hasChildNodes();
    String localName = node.getXhcName();
    String anno = null;
    if (isWriteAnnotations() && node.hasAnnotation()) {
      anno = node.getAnnotation();
    }
    if ((id < 1000000) && (id > 0)) {
      String superClass = node.getParentNode().getId() > 1000000 ? " superClass=\"" + node.getParentNode().getName() + "\"" : "";
      sb.append(blanks).append("<").append(localName).append(superClass).append((hasChildNodes || (anno != null)) ? ">\n" : "/>\n");
      if (anno != null) {
        // TODO annotations can only be defined through the ClassDetails (CD) part of a module
        sb.append(blanks + "  ").append("<!--<Anno>").append(anno).append("</Anno>-->\n");
      }
    }
    // write children
    IXholon childNode = node.getFirstChild();
    while (childNode != null) {
      ih2Xml(childNode, sb, blanks + "  ");
      childNode = childNode.getNextSibling();
    }
    // write end element
    if ((id < 1000000) && (id > 0) && (hasChildNodes || (anno != null))) {
      sb.append(blanks).append("</").append(localName).append(">\n");
    }
  }
  
}
