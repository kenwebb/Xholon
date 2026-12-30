// JSON2Schema
// File for ID 'schema_id': jsoneditor_app/schema/schema4json.js
// created with JSON2Schema: https://niehausbert.gitlab.io/JSON2Schema

vDataJSON.schema4json =  {
  "$schema": "http://json-schema.org/draft-04/schema#",
  "additionalProperties": true,
  "title": "animate",
  "definitions": {
    "comment": {
      "title": "Comment:",
      "type": "string",
      "format": "textarea",
      "default": ""
    },
    "yesno": {
      "default": "yes",
      "type": "string",
      "enum": [
        "yes",
        "no"
      ]
    }
  },
  "type": "object",
  "id": "https://niebert.github.io/json-editor",
  "options": {
    "disable_collapse": false,
    "disable_edit_json": false,
    "disable_properties": false,
    "collapsed": false,
    "hidden": false
  },
  "defaultProperties": [
    "selection",
    "xpath",
    "duration",
    "cssStyle",
    "tweenScript",
    "efParams"
  ],
  "properties": {
    "selection": {
      "type": "string",
      "id": "/properties/selection",
      "title": "Selection",
      "default": "#xhanim",
      "enum": [
        "#xhanim",
        "#xhgraph",
        "#xhgraph>div[1]",
        "#xhgraph>one"
      ],
      "format": "text",
      "description": "CSS selector, specifying where to place the Animate element within the HTML page.",
      "options": {
        "hidden": false
      },
      "propertyOrder": 10
    },
    "xpath": {
      "type": "string",
      "id": "/properties/xpath",
      "title": "Xpath",
      "default": "PhysicalSystem/*[1]",
      "format": "text",
      "description": "An XPath expression to get from the app's CSH root node to the animation root node (xhAnimRoot).\nex: PhysicalSystem/Universe",
      "options": {
        "hidden": false
      },
      "propertyOrder": 20
    },
    "duration": {
      "type": "number",
      "id": "/properties/duration",
      "title": "Duration",
      "default": 0.2,
      "enum": [
        0.2,
        0.5,
        1.0,
        2.0
      ],
      "format": "text",
      "description": "Tween duration in seconds.",
      "options": {
        "hidden": false
      },
      "propertyOrder": 30
    },
    "cssStyle": {
      "type": "string",
      "id": "/properties/cssStyle",
      "title": "CssStyle",
      "default": ".d3cpnode circle {stroke-width: 0px;} .d3cpleaf circle {stroke-width: 0px;}",
      "format": "text",
      "description": "Optional style tag that should be added to HTML head.\nex: .d3cpnode circle {stroke-width: 0px;} .d3cpleaf circle {stroke-width: 0px;}",
      "options": {
        "hidden": false
      },
      "propertyOrder": 40
    },
    "tweenScript": {
      "type": "string",
      "id": "/properties/tweenScript",
      "title": "TweenScript",
      "default": "xhSvgTween",
      "enum": [
        "xhSvgTween",
        "xhSvgTween_exp",
        "xhSvgTween_not",
        "xhSvgTweenLite"
      ],
      "format": "text",
      "description": "Description for 'tweenScript' Type: 'string' Path: '/properties/tweenScript'",
      "options": {
        "hidden": false
      },
      "propertyOrder": 50
    },
    "efParams": {
      "type": "object",
      "id": "/properties/efParams",
      "title": "EfParams",
      "options": {
        "disable_collapse": false,
        "disable_edit_json": false,
        "disable_properties": false,
        "collapsed": false,
        "hidden": false
      },
      "defaultProperties": [
        "selection",
        "sort",
        "width",
        "height",
        "mode",
        "maxChars",
        "filter",
        "labelContainers",
        "labelContainersOptions",
        "includeId",
        "includeClass",
        "shape",
        "shapeParams",
        "maxSvg",
        "useIcons",
        "iconPos",
        "useSymbols",
        "useAnno",
        "annoPos",
        "fontSizeMultiplier",
        "marble",
        "supportTouch",
        "_jsdata",
        "nonportPorts",
        "togglePortColors",
        "supportClick",
        "supportContextmenu",
        "supportDblclick",
        "shouldShowStateMachineEntities",
        "shouldIncludeDecorations"
      ],
      "properties": {
        "selection": {
          "type": "string",
          "id": "/properties/efParams/properties/selection",
          "title": "Selection",
          "default": "#xhanim",
          "enum": [
              "#xhanim",
              "#xhgraph",
              "#xhgraph>div[1]",
              "#xhgraph>one"
          ],
          "format": "text",
          "description": "Description for 'selection' Type: 'string' Path: '/properties/efParams/properties/selection'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 10
        },
        "sort": {
          "type": "string",
          "id": "/properties/efParams/properties/sort",
          "title": "Sort",
          "default": "default",
          "enum": [
              "default",
              "disable",
              "ascending",
              "descending"
          ],
          "format": "text",
          "description": "Description for 'sort' Type: 'string' Path: '/properties/efParams/properties/sort'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 20
        },
        "width": {
          "type": "number",
          "id": "/properties/efParams/properties/width",
          "title": "Width",
          "default": -1,
          "enum": [
              -1,
              600
          ],
          "format": "text",
          "description": "Description for 'width' Type: 'string' Path: '/properties/efParams/properties/width'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 30
        },
        "height": {
          "type": "number",
          "id": "/properties/efParams/properties/height",
          "title": "Height",
          "default": -1,
          "enum": [
              -1,
              600
          ],
          "format": "text",
          "description": "Description for 'height' Type: 'string' Path: '/properties/efParams/properties/height'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 40
        },
        "mode": {
          "type": "string",
          "id": "/properties/efParams/properties/mode",
          "title": "Mode",
          "default": "new",
          "enum": [
              "new",
              "replace",
              "tween"
          ],
          "format": "text",
          "description": "Description for 'mode' Type: 'string' Path: '/properties/efParams/properties/mode'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 50
        },
        "maxChars": {
          "type": "integer",
          "id": "/properties/efParams/properties/maxChars",
          "title": "MaxChars",
          "default": 1,
          "description": "A description for 'maxChars'  Type: 'integer'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 60
        },
        "filter": {
          "type": "string",
          "id": "/properties/efParams/properties/filter",
          "title": "Filter",
          "default": "",
          "format": "text",
          "description": "Description for 'filter' Type: 'string' Path: '/properties/efParams/properties/filter'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 70
        },
        "labelContainers": {
          "type": "boolean",
          "id": "/properties/efParams/properties/labelContainers",
          "title": "LabelContainers",
          "format": "checkbox",
          "default": false,
          "description": "Whether or not to label the container nodes.",
          "options": {
              "hidden": false
          },
          "propertyOrder": 80
        },
        "labelContainersOptions": {
          "type": "string",
          "id": "/properties/efParams/properties/labelContainersOptions",
          "title": "LabelContainersOptions",
          "default": "top",
          "enum": [
              "top",
              "bottom",
              "center"
          ],
          "format": "text",
          "description": "Description for 'labelContainersOptions' Type: 'string' Path: '/properties/efParams/properties/labelContainersOptions'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 90
        },
        "includeId": {
          "type": "boolean",
          "id": "/properties/efParams/properties/includeId",
          "title": "IncludeId",
          "format": "checkbox",
          "default": false,
          "description": "A description for 'includeId'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 100
        },
        "includeClass": {
          "type": "boolean",
          "id": "/properties/efParams/properties/includeClass",
          "title": "IncludeClass",
          "format": "checkbox",
          "default": true,
          "description": "A description for 'includeClass'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 110
        },
        "shape": {
          "type": "string",
          "id": "/properties/efParams/properties/shape",
          "title": "Shape",
          "default": "circle",
          "enum": [
              "circle",
              "ellipse",
              "rect"
          ],
          "format": "text",
          "description": "Description for 'shape' Type: 'string' Path: '/properties/efParams/properties/shape'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 120
        },
        "shapeParams": {
          "type": "string",
          "id": "/properties/efParams/properties/shapeParams",
          "title": "ShapeParams",
          "default": "",
          "format": "text",
          "description": "Description for 'shapeParams' Type: 'string' Path: '/properties/efParams/properties/shapeParams'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 130
        },
        "maxSvg": {
          "type": "integer",
          "id": "/properties/efParams/properties/maxSvg",
          "title": "MaxSvg",
          "default": 50,
          "description": "Max allowable number of SVG subtrees, to prevent running out of memory.",
          "options": {
              "hidden": false
          },
          "propertyOrder": 140
        },
        "useIcons": {
          "type": "boolean",
          "id": "/properties/efParams/properties/useIcons",
          "title": "UseIcons",
          "format": "checkbox",
          "default": false,
          "description": "A description for 'useIcons'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 150
        },
        "iconPos": {
          "type": "string",
          "id": "/properties/efParams/properties/iconPos",
          "title": "IconPos",
          "default": "outside",
          "enum": [
              "outside",
              "inside",
              "background",
              "outside n",
              "outside s",
              "outside e",
              "outside w",
              "outside nw",
              "outside ne",
              "outside sw",
              "outside se"
          ],
          "format": "text",
          "description": "Description for 'iconPos' Type: 'string' Path: '/properties/efParams/properties/iconPos'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 160
        },
        "useSymbols": {
          "type": "boolean",
          "id": "/properties/efParams/properties/useSymbols",
          "title": "UseSymbols",
          "format": "checkbox",
          "default": false,
          "description": "A description for 'useSymbols'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 170
        },
        "useAnno": {
          "type": "boolean",
          "id": "/properties/efParams/properties/useAnno",
          "title": "UseAnno",
          "format": "checkbox",
          "default": false,
          "description": "Whether or not to show Xholon annotations.",
          "options": {
              "hidden": false
          },
          "propertyOrder": 180
        },
        "annoPos": {
          "type": "string",
          "id": "/properties/efParams/properties/annoPos",
          "title": "AnnoPos",
          "default": "outside",
          "enum": [
              "outside",
              "inside",
              "tooltip",
              "outside n",
              "outside s",
              "outside e",
              "outside w",
              "outside nw",
              "outside ne",
              "outside sw",
              "outside se"
          ],
          "format": "text",
          "description": "outside, inside, tooltip, n s e w nw ne sw se   ex: outside nw",
          "options": {
              "hidden": false
          },
          "propertyOrder": 190
        },
        "fontSizeMultiplier": {
          "type": "number",
          "id": "/properties/efParams/properties/fontSizeMultiplier",
          "title": "FontSizeMultiplier",
          "default": 1.75,
          "description": "A description for 'fontSizeMultiplier'  Type: 'number'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 200
        },
        "marble": {
          "type": "string",
          "id": "/properties/efParams/properties/marble",
          "title": "Marble",
          "default": "",
          "format": "text",
          "description": "ex: {\"type\":\"default\",\"maxChars\":4}",
          "options": {
              "hidden": false
          },
          "propertyOrder": 210
        },
        "supportTouch": {
          "type": "boolean",
          "id": "/properties/efParams/properties/supportTouch",
          "title": "SupportTouch",
          "format": "checkbox",
          "default": false,
          "description": "Hammer.js",
          "options": {
              "hidden": false
          },
          "propertyOrder": 220
        },
        "_jsdata": {
          "type": "boolean",
          "id": "/properties/efParams/properties/_jsdata",
          "title": " Jsdata",
          "format": "checkbox",
          "default": false,
          "description": "A description for '_jsdata'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 230
        },
        "nonportPorts": {
          "type": "boolean",
          "id": "/properties/efParams/properties/nonportPorts",
          "title": "NonportPorts",
          "format": "checkbox",
          "default": true,
          "description": "Whether or not to call node.links() rather than node.ports().",
          "options": {
              "hidden": false
          },
          "propertyOrder": 240
        },
        "togglePortColors": {
          "type": "boolean",
          "id": "/properties/efParams/properties/togglePortColors",
          "title": "TogglePortColors",
          "format": "checkbox",
          "default": true,
          "description": "Whether or not to toggle the color of remote nodes when mouse hovers.",
          "options": {
              "hidden": false
          },
          "propertyOrder": 250
        },
        "supportClick": {
          "type": "boolean",
          "id": "/properties/efParams/properties/supportClick",
          "title": "SupportClick",
          "format": "checkbox",
          "default": true,
          "description": "A description for 'supportClick'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 260
        },
        "supportContextmenu": {
          "type": "boolean",
          "id": "/properties/efParams/properties/supportContextmenu",
          "title": "SupportContextmenu",
          "format": "checkbox",
          "default": true,
          "description": "A description for 'supportContextmenu'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 270
        },
        "supportDblclick": {
          "type": "boolean",
          "id": "/properties/efParams/properties/supportDblclick",
          "title": "SupportDblclick",
          "format": "checkbox",
          "default": true,
          "description": "A description for 'supportDblclick'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 280
        },
        "shouldShowStateMachineEntities": {
          "type": "boolean",
          "id": "/properties/efParams/properties/shouldShowStateMachineEntities",
          "title": "ShouldShowStateMachineEntities",
          "format": "checkbox",
          "default": false,
          "description": "A description for 'shouldShowStateMachineEntities'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 290
        },
        "shouldIncludeDecorations": {
          "type": "boolean",
          "id": "/properties/efParams/properties/shouldIncludeDecorations",
          "title": "ShouldIncludeDecorations",
          "format": "checkbox",
          "default": true,
          "description": "A description for 'shouldIncludeDecorations'  Type: 'boolean'",
          "options": {
              "hidden": false
          },
          "propertyOrder": 300
        }
      },
      "propertyOrder": 60
    }
  }
};
