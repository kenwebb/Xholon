// JSON2Schema
// File for ID 'template_id': jsoneditor_app/tpl/template4json_tpl.js
// created with JSON2Schema: https://niehausbert.gitlab.io/JSON2Schema

vDataJSON.tpl.template4json =  `

  <!-- Object: root --> 
*  
{{#ifcond selection "==" "#xhanim"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhanim' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond selection "==" "#xhgraph"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhgraph' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond selection "==" "#xhgraph>div[1]"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhgraph>div[1]' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond selection "==" "#xhgraph>one"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhgraph>one' in output format 'markdown' -->
{{/ifcond}} 
*  {{{xpath}}}
 <!-- String Format: text --> 
*  
{{#ifcond duration "==" "0.2"}}
  {{{duration}}}
  <!--   Attribute 'duration' has value '0.2' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond duration "==" "0.5"}}
  {{{duration}}}
  <!--   Attribute 'duration' has value '0.5' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond duration "==" "1.0"}}
  {{{duration}}}
  <!--   Attribute 'duration' has value '1.0' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond duration "==" "2.0"}}
  {{{duration}}}
  <!--   Attribute 'duration' has value '2.0' in output format 'markdown' -->
{{/ifcond}} 
*  {{{cssStyle}}}
 <!-- String Format: text --> 
*  
{{#ifcond tweenScript "==" "xhSvgTween"}}
  {{{tweenScript}}}
  <!--   Attribute 'tweenScript' has value 'xhSvgTween' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond tweenScript "==" "xhSvgTween_exp"}}
  {{{tweenScript}}}
  <!--   Attribute 'tweenScript' has value 'xhSvgTween_exp' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond tweenScript "==" "xhSvgTween_not"}}
  {{{tweenScript}}}
  <!--   Attribute 'tweenScript' has value 'xhSvgTween_not' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond tweenScript "==" "xhSvgTweenLite"}}
  {{{tweenScript}}}
  <!--   Attribute 'tweenScript' has value 'xhSvgTweenLite' in output format 'markdown' -->
{{/ifcond}} 
*  
  <!-- Object: root.efParams --> 
{{#with efParams}}
*  
{{#ifcond selection "==" "#xhanim"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhanim' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond selection "==" "#xhgraph"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhgraph' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond selection "==" "#xhgraph>div[1]"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhgraph>div[1]' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond selection "==" "#xhgraph>one"}}
  {{{selection}}}
  <!--   Attribute 'selection' has value '#xhgraph>one' in output format 'markdown' -->
{{/ifcond}} 
*  
{{#ifcond sort "==" "default"}}
  {{{sort}}}
  <!--   Attribute 'sort' has value 'default' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond sort "==" "disable"}}
  {{{sort}}}
  <!--   Attribute 'sort' has value 'disable' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond sort "==" "ascending"}}
  {{{sort}}}
  <!--   Attribute 'sort' has value 'ascending' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond sort "==" "descending"}}
  {{{sort}}}
  <!--   Attribute 'sort' has value 'descending' in output format 'markdown' -->
{{/ifcond}} 
*  
{{#ifcond width "==" "-1"}}
  {{{width}}}
  <!--   Attribute 'width' has value '-1' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond width "==" "600"}}
  {{{width}}}
  <!--   Attribute 'width' has value '600' in output format 'markdown' -->
{{/ifcond}} 
*  
{{#ifcond height "==" "-1"}}
  {{{height}}}
  <!--   Attribute 'height' has value '-1' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond height "==" "600"}}
  {{{height}}}
  <!--   Attribute 'height' has value '600' in output format 'markdown' -->
{{/ifcond}} 
*  
{{#ifcond mode "==" "new"}}
  {{{mode}}}
  <!--   Attribute 'mode' has value 'new' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond mode "==" "replace"}}
  {{{mode}}}
  <!--   Attribute 'mode' has value 'replace' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond mode "==" "tween"}}
  {{{mode}}}
  <!--   Attribute 'mode' has value 'tween' in output format 'markdown' -->
{{/ifcond}} 
*  {{{maxChars}}} 
*  {{{filter}}}
 <!-- String Format: text --> 
*  
{{#if labelContainers}}
       <!--  root.efParams.labelContainers=true  -->
{{else}}
       <!--  root.efParams.labelContainers=false  -->
{{/if}} 
*  
{{#ifcond labelContainersOptions "==" "top"}}
  {{{labelContainersOptions}}}
  <!--   Attribute 'labelContainersOptions' has value 'top' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond labelContainersOptions "==" "bottom"}}
  {{{labelContainersOptions}}}
  <!--   Attribute 'labelContainersOptions' has value 'bottom' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond labelContainersOptions "==" "center"}}
  {{{labelContainersOptions}}}
  <!--   Attribute 'labelContainersOptions' has value 'center' in output format 'markdown' -->
{{/ifcond}} 
*  
{{#if includeId}}
       <!--  root.efParams.includeId=true  -->
{{else}}
       <!--  root.efParams.includeId=false  -->
{{/if}} 
*  
{{#if includeClass}}
       <!--  root.efParams.includeClass=true  -->
{{else}}
       <!--  root.efParams.includeClass=false  -->
{{/if}} 
*  
{{#ifcond shape "==" "circle"}}
  {{{shape}}}
  <!--   Attribute 'shape' has value 'circle' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond shape "==" "ellipse"}}
  {{{shape}}}
  <!--   Attribute 'shape' has value 'ellipse' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond shape "==" "rect"}}
  {{{shape}}}
  <!--   Attribute 'shape' has value 'rect' in output format 'markdown' -->
{{/ifcond}} 
*  {{{shapeParams}}}
 <!-- String Format: text --> 
*  {{{maxSvg}}} 
*  
{{#if useIcons}}
       <!--  root.efParams.useIcons=true  -->
{{else}}
       <!--  root.efParams.useIcons=false  -->
{{/if}} 
*  
{{#ifcond iconPos "==" "outside"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "inside"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'inside' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "background"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'background' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside n"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside n' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside s"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside s' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside e"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside e' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside w"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside w' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside nw"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside nw' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside ne"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside ne' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside sw"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside sw' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond iconPos "==" "outside se"}}
  {{{iconPos}}}
  <!--   Attribute 'iconPos' has value 'outside se' in output format 'markdown' -->
{{/ifcond}} 
*  
{{#if useSymbols}}
       <!--  root.efParams.useSymbols=true  -->
{{else}}
       <!--  root.efParams.useSymbols=false  -->
{{/if}} 
*  
{{#if useAnno}}
       <!--  root.efParams.useAnno=true  -->
{{else}}
       <!--  root.efParams.useAnno=false  -->
{{/if}} 
*  
{{#ifcond annoPos "==" "outside"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "inside"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'inside' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "tooltip"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'tooltip' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside n"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside n' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside s"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside s' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside e"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside e' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside w"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside w' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside nw"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside nw' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside ne"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside ne' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside sw"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside sw' in output format 'markdown' -->
{{/ifcond}}
{{#ifcond annoPos "==" "outside se"}}
  {{{annoPos}}}
  <!--   Attribute 'annoPos' has value 'outside se' in output format 'markdown' -->
{{/ifcond}} 
*  {{{fontSizeMultiplier}}} 
*  {{{marble}}}
 <!-- String Format: text --> 
*  
{{#if supportTouch}}
       <!--  root.efParams.supportTouch=true  -->
{{else}}
       <!--  root.efParams.supportTouch=false  -->
{{/if}} 
*  
{{#if _jsdata}}
       <!--  root.efParams._jsdata=true  -->
{{else}}
       <!--  root.efParams._jsdata=false  -->
{{/if}} 
*  
{{#if nonportPorts}}
       <!--  root.efParams.nonportPorts=true  -->
{{else}}
       <!--  root.efParams.nonportPorts=false  -->
{{/if}} 
*  
{{#if togglePortColors}}
       <!--  root.efParams.togglePortColors=true  -->
{{else}}
       <!--  root.efParams.togglePortColors=false  -->
{{/if}} 
*  
{{#if supportClick}}
       <!--  root.efParams.supportClick=true  -->
{{else}}
       <!--  root.efParams.supportClick=false  -->
{{/if}} 
*  
{{#if supportContextmenu}}
       <!--  root.efParams.supportContextmenu=true  -->
{{else}}
       <!--  root.efParams.supportContextmenu=false  -->
{{/if}} 
*  
{{#if supportDblclick}}
       <!--  root.efParams.supportDblclick=true  -->
{{else}}
       <!--  root.efParams.supportDblclick=false  -->
{{/if}} 
*  
{{#if shouldShowStateMachineEntities}}
       <!--  root.efParams.shouldShowStateMachineEntities=true  -->
{{else}}
       <!--  root.efParams.shouldShowStateMachineEntities=false  -->
{{/if}} 
*  
{{#if shouldIncludeDecorations}}
       <!--  root.efParams.shouldIncludeDecorations=true  -->
{{else}}
       <!--  root.efParams.shouldIncludeDecorations=false  -->
{{/if}} 
{{/with}}
  <!-- Object: root.efParams --> 
  <!-- Object: root -->`;
