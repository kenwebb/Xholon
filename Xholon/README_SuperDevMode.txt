GWT Super Dev Mode - to debug "Countries of Europe"
------------------

cd ~/gwtspace/Xholon/Xholon

ant superdevmode
This produces the following text in the terminal:
superdevmode:
     [java] workDir: /tmp/gwt-codeserver-2769717283585124799.tmp
     [java] binding: user.agent=safari
     [java] binding: compiler.useSourceMaps=true
     [java] binding: locale=en
     [java] Compiling module org.Xholon
     [java] Starting AppGenerator.generate( typeName=org.primordion.xholon.app.Chameleon.AppChameleon
...
     [java] Starting AppGenerator.generate( typeName=org.primordion.cellontro.app.sbml.AppSbml
     [java]    Compiling 1 permutation
     [java]       Compiling permutation 0...
     [java]       Source Maps Enabled
     [java]    Compile of permutations succeeded
     [java] Linking into /tmp/gwt-codeserver-2769717283585124799.tmp/org.Xholon/compile-1/war/xholon; Writing extras to /tmp/gwt-codeserver-2769717283585124799.tmp/org.Xholon/compile-1/extras/xholon
     [java]    Link succeeded
     [java]    Compilation succeeded -- 53.929s
     [java] Compile completed in 54671 ms
     [java] 2014-04-26 03:20:20.588:INFO:oejs.Server:jetty-8.y.z-SNAPSHOT
     [java] 2014-04-26 03:20:20.660:INFO:oejs.AbstractConnector:Started SelectChannelConnector@127.0.0.1:9876
     [java] 
     [java] The code server is ready.
     [java] Next, visit: http://localhost:9876/

manually copy other runtime files to the generated tmp war directory
 for example: /tmp/gwt-codeserver-2769717283585124799.tmp/org.Xholon/compile-1/war
 copy the files from: public_html/Xholon_localhost
 - this results in an extra level, for example:
   war/xholon/config
   war/xholon/information
   war/xholon/wb
   war/xholon/xholon/gwt/*
   war/xholon/xholon/lib/*
   war/xholon/xholon/*
   war/xholon/d3.min.js
   ...
   war/xholon/index.html
   ...

start Google Chrome and go to
 http://localhost:9876/xholon/Xholon.html?app=Countries%20of%20Europe&src=lstr&gui=clsc
 http://localhost:9876/xholon/Xholon.html?app=Neo4j%20Movie-Actor%20example&src=lstr&gui=clsc
open Tools > Developer Tools
 select "Sources" tab
 select a breakpoint
 restart the app

Some good generic places for breakpoints:
org.client.Xholon.java
  method: appName = testXholon()  appName = Location.getParameter("app");
Application.java
  method: loadWorkbook()
  method: public void wbCallback(String data)
  
Notes:
 - I don't need to click on the 2 bookmarklets
 
