Ken Webb
23 June 2025

- see my notes in notebook 23 June 2025
- I am trying to regenerate Xholon using GWT 2.12.2
I edited build.xml

cd gwtspace2025/Xholon/Xholon/
ken@rip:~/gwtspace2025/Xholon/Xholon$ ls -l
total 24
-rwxrwxrwx 1 ken ken 7155 Mar 31  2020 build.xml
-rwxrwxrwx 1 ken ken 1346 Apr 13  2014 README_ksw.txt
-rwxrwxrwx 1 ken ken 2425 Nov 15  2014 README_SuperDevMode.txt
-rwxrwxrwx 1 ken ken 2313 Jan 18  2014 README_toGWT.txt
-rwxrwxrwx 1 ken ken 3191 Aug 23  2013 README.txt
ken@rip:~/gwtspace2025/Xholon/Xholon$ ant devmode
Buildfile: /home/ken/gwtspace2025/Xholon/Xholon/build.xml

libs:
    [mkdir] Created dir: /home/ken/gwtspace2025/Xholon/Xholon/war/WEB-INF/lib
     [copy] Copying 1 file to /home/ken/gwtspace2025/Xholon/Xholon/war/WEB-INF/lib
     [copy] Copying 1 file to /home/ken/gwtspace2025/Xholon/Xholon/war/WEB-INF/lib

javac:
    [mkdir] Created dir: /home/ken/gwtspace2025/Xholon/Xholon/war/WEB-INF/classes
    [javac] /home/ken/gwtspace2025/Xholon/Xholon/build.xml:31: warning: 'includeantruntime' was not set, defaulting to build.sysclasspath=last; set to false for repeatable builds

BUILD FAILED
/home/ken/gwtspace2025/Xholon/Xholon/build.xml:31: srcdir "/home/ken/gwtspace2025/Xholon/Xholon/src" does not exist!

Total time: 0 seconds
ken@rip:~/gwtspace2025/Xholon/Xholon$ 


----------------
ken@rip:~/gwtspace2025/Xholon/Xholon$ ls -l
total 44
-rwxrwxrwx 1 ken ken 7155 Mar 31  2020 buildOLD01.xml
-rw-rw-r-- 1 ken ken 7324 Jun 23 07:53 build.xml
-rw-rw-r-- 1 ken ken 1313 Jun 23 07:50 README2025.txt
-rwxrwxrwx 1 ken ken 1346 Apr 13  2014 README_ksw.txt
-rwxrwxrwx 1 ken ken 2425 Nov 15  2014 README_SuperDevMode.txt
-rwxrwxrwx 1 ken ken 2313 Jan 18  2014 README_toGWT.txt
-rwxrwxrwx 1 ken ken 3191 Aug 23  2013 README.txt
drwxrwxrwx 3 ken ken 4096 Jan 27  2014 src
drwxrwxr-x 3 ken ken 4096 Jun 23 07:41 war
ken@rip:~/gwtspace2025/Xholon/Xholon$ ant devmode
Buildfile: /home/ken/gwtspace2025/Xholon/Xholon/build.xml

libs:

javac:
    [javac] /home/ken/gwtspace2025/Xholon/Xholon/build.xml:34: warning: 'includeantruntime' was not set, defaulting to build.sysclasspath=last; set to false for repeatable builds
    [javac] Compiling 1258 source files to /home/ken/gwtspace2025/Xholon/Xholon/war/WEB-INF/classes
    [javac] Note: Some input files use or override a deprecated API.
    [javac] Note: Recompile with -Xlint:deprecation for details.
    [javac] Note: Some input files use or override a deprecated API that is marked for removal.
    [javac] Note: Recompile with -Xlint:removal for details.
    [javac] Note: Some input files use unchecked or unsafe operations.
    [javac] Note: Recompile with -Xlint:unchecked for details.
     [copy] Copying 791 files to /home/ken/gwtspace2025/Xholon/Xholon/war/WEB-INF/classes
     [copy] Copied 66 empty directories to 1 empty directory under /home/ken/gwtspace2025/Xholon/Xholon/war/WEB-INF/classes

devmode:
     [java] Super Dev Mode starting up
     [java]    workDir: /tmp/gwt-codeserver-8572323264899922102.tmp
     [java]    Loading Java files in org.Xholon.2025-06-23 07:58:34.041:INFO::main: Logging initialized @4028ms to org.eclipse.jetty.util.log.StdErrLog
     [java] 
     [java]    Module setup completed in 15383 ms
     [java] 2025-06-23 07:58:48.930:INFO:oejs.Server:main: jetty-9.4.44.v20210927; built: 2021-09-27T23:02:44.612Z; git: 8da83308eeca865e495e53ef315a249d63ba9332; jvm 17.0.15+6-Ubuntu-0ubuntu124.04
     [java] 2025-06-23 07:58:48.947:INFO:oejsh.ContextHandler:main: Started o.e.j.s.ServletContextHandler@865db32{/,null,AVAILABLE}
     [java] 2025-06-23 07:58:49.887:INFO:oejs.AbstractConnector:main: Started ServerConnector@3b73b555{HTTP/1.1, (http/1.1)}{127.0.0.1:9876}
     [java] 
     [java] The code server is ready at http://127.0.0.1:9876/
     [java] 2025-06-23 07:58:49.887:INFO:oejs.Server:main: Started @19874ms
     [java] 2025-06-23 07:58:49.936:INFO:oejs.Server:main: jetty-9.4.44.v20210927; built: 2021-09-27T23:02:44.612Z; git: 8da83308eeca865e495e53ef315a249d63ba9332; jvm 17.0.15+6-Ubuntu-0ubuntu124.04
     [java] 2025-06-23 07:58:50.691:INFO:oejsh.ContextHandler:main: Started c.g.g.d.s.j.WebAppContextWithReload@5126f7e8{/,file:///home/ken/gwtspace2025/Xholon/Xholon/war/,AVAILABLE}{/home/ken/gwtspace2025/Xholon/Xholon/war}
     [java] 2025-06-23 07:58:50.696:INFO:oejs.AbstractConnector:main: Started ServerConnector@29043ca7{HTTP/1.1, (http/1.1)}{127.0.0.1:8888}
     [java] 2025-06-23 07:58:50.696:INFO:oejs.Server:main: Started @20683ms


- I copied index.html and Xholon.xml into the .../war directory

http://127.0.0.1:8888/Xholon.html
- it sort of works; error

http://127.0.0.1:8888/index.html
- it displays the Xholon Showcase page


ken@rip:~/gwtspace2025/Xholon/Xholon$ ant -Dgwt.args="-strict" gwtc
Buildfile: /home/ken/gwtspace2025/Xholon/Xholon/build.xml

libs:

javac:
    [javac] /home/ken/gwtspace2025/Xholon/Xholon/build.xml:34: warning: 'includeantruntime' was not set, defaulting to build.sysclasspath=last; set to false for repeatable builds

gwtc:
     [java] Compiling module org.Xholon
     [java] Starting AppGenerator.generate( typeName=org.primordion.xholon.app.Chameleon.AppChameleon
     [java] Starting AppGenerator.generate( typeName=org.primordion.xholon.app.Furcifer.AppFurcifer
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.Bestiary.AppBestiary
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.helloworldjnlp.AppHelloWorld
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.PingPong.AppPingPong
     [java] Starting AppGenerator.generate( typeName=org.primordion.cellontro.app.AppCell
     [java] Starting AppGenerator.generate( typeName=org.primordion.cellontro.app.AppLife
     [java] Starting AppGenerator.generate( typeName=org.primordion.cellontro.app.AppCellAutop
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.GameOfLife.AppGameOfLife
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.HelloWorld_TestTime.AppHelloWorld_TestTime
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.Simple1d.App1dSimple
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.Generic.AppGeneric
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.climatechange.model04.Appmodel04
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.climatechange.carboncycle03.Appcarboncycle03
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.SpringIdol.AppSpringIdol
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.TurtleExample1.AppTurtleExample1
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.WolfSheepGrass.AppWolfSheepGrass
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.climatechange.mdcs.m2_1mp.Appmdcs
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.climatechange.mdcs.m2_2mp.Appmdcs
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.climatechange.igm.Appigm
     [java] Starting AppGenerator.generate( typeName=org.primordion.ctrnn.AdapSysLab.AppAdapSysLab
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.MeTTTa.AppMeTTTa
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.climatechange.solarsystemtest.Appsolarsystemtest
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.Collisions.AppCollisions
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.Hex.AppHex
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.SpatialGames.App09SpatialGames
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.rcs.Rcs1.AppRcs1
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.rcs.Rcs2.AppRcs2
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Rcs_GP_FSM.AppRcs_GP_FSM
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Rcs_GP_FSM_Grid.AppRcs_GP_FSM_Grid
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Rcs_GP_MM.AppRcs_GP_MM
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Rcs_GP_MM_NoSymbols.AppRcs_GP_MM_NoSymbols
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.bigraph.roomsghosts.Approomsghosts
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.English2French.AppEnglish2French
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.XBar.AppXBar_ex1
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.RavaszHnm.AppRavaszHnm
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.Red.AppRed
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.TweenTrees.AppTweenTrees
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.WaterLogic.AppWaterLogic
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.TestFsm.AppTestFsmKW
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.Turnstile.AppTurnstile
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.testNodePorts.ApptestNodePorts
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.mathmltest1.AppMathmlTest1
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.OrNode.AppOrNodeSample
     [java] Starting AppGenerator.generate( typeName=org.primordion.ealontro.app.AntForaging.AppAntForaging
     [java] Starting AppGenerator.generate( typeName=org.primordion.ealontro.app.CartCentering.AppCartCentering
     [java] Starting AppGenerator.generate( typeName=org.primordion.ealontro.app.EcjAntTrail.AppAntTrail
     [java] Starting AppGenerator.generate( typeName=org.primordion.ealontro.app.EcjTutorial4.AppTutorial4
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm1.AppStupidModel1
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm2.AppStupidModel2
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm3.AppStupidModel3
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm4.AppStupidModel4
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm5.AppStupidModel5
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm5tg.AppStupidModel5tg
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm6.AppStupidModel6
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm7.AppStupidModel7
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm8.AppStupidModel8
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm9.AppStupidModel9
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm10.AppStupidModel10
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm11.AppStupidModel11
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm12.AppStupidModel12
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm13.AppStupidModel13
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm14.AppStupidModel14
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm15.AppStupidModel15
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm16.AppStupidModel16
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.StupidModel.sm16nl.AppStupidModel16nl
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.TestFsm.AppTestFsm
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.TestFsmForkJoin.AppTestFsmForkJoin
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.TestFsmHistory.AppTestFsmHistory
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.TestFsmJunction.AppTestFsmJunction
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.TestFsmOrthogonal.AppTestFsmOrthogonal
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Elevator.AppElevator
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Elevator.AppElevator_ShowStates
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.beard41.AppBeard2005_UML_Xholon_Step4_v1
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Fsm06ex1_Fsm.AppFsm06ex1_FsmXmi
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.HelloWorldTutorial.AppHelloWorldTutorial
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.HelloWorldTutorial_multiWorld.AppHelloWorldTutorial_multiWorld
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.HelloWorldTutorial_plus.AppHelloWorldTutorial_plus
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.HelloWorldTutorial_universe.AppHelloWorldTutorial_universe
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.ProvidedRequiredTest.AppProvidedRequiredTest
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.StopWatch.AppStopWatch
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.StopWatch_Xhym.AppStopWatch_Xhym
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiappsArgoUML.AppHelloWorldTutorialArgoUML
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiapps.Watch.AppWatch
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiappsTcSysML.AppHelloWorldTutorialSysML
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiappsTc.HelloWorldTutorial.AppHelloWorldTutorialTc
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.xmiappsTc.StateMachineOnly.AppStateMachineOnly
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.petrinet.feinberg1.Appfeinberg1
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.azimuth.pn01.Apppn
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.AppFibonacci
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.AppGravity1
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.AppInterest
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.AppScheffranNActor
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.AppScheffranTwoActor
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.AppTrain
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.leakybucket.Appleakybucket
     [java] Starting AppGenerator.generate( typeName=org.primordion.dynsys.app.stability.Appstability
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.BraneCalc1.AppBraneCalc1
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.CoopPSys00ex0.AppCoopPSys00ex0
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.CoopSys02ex32_1.AppCoopSys02ex32_1
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.CoopSys02ex343_1.AppCoopSys02ex343_1
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.CoopSys02ex343_2.AppCoopSys02ex343_2
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.Fsm06ex1.AppFsm06ex1
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.Fsm06ex1_Fsm.AppFsm06ex1_Fsm
     [java] Starting AppGenerator.generate( typeName=org.primordion.memcomp.app.SymAnti02ex41.AppSymAnti02ex41
     [java] Starting AppGenerator.generate( typeName=org.primordion.cellontro.app.sbml.AppSbml
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.bsim.brownian.Appbrownian
     [java] Starting AppGenerator.generate( typeName=org.primordion.user.app.groksimpl.ch03.AppCouponDog
     [java]    Compiling 2 permutations
     [java]       Compiling permutation 0...
     [java]       Compiling permutation 1...
     [java]    Compile of permutations succeeded
     [java]    Compilation succeeded -- 44.599s
     [java] Linking into /home/ken/gwtspace2025/Xholon/Xholon/war/xholon
     [java]    Link succeeded
     [java]    Linking succeeded -- 0.504s

BUILD SUCCESSFUL
Total time: 48 seconds
ken@rip:~/gwtspace2025/Xholon/Xholon$ ls -l
total 60
-rwxrwxrwx 1 ken ken  7155 Mar 31  2020 buildOLD01.xml
-rw-rw-r-- 1 ken ken  7324 Jun 23 07:53 build.xml
drwxrwxr-x 2 ken ken 12288 Jun 23 08:23 gwt-unitCache
-rw-rw-r-- 1 ken ken  4687 Jun 23 08:11 README2025.txt
-rwxrwxrwx 1 ken ken  1346 Apr 13  2014 README_ksw.txt
-rwxrwxrwx 1 ken ken  2425 Nov 15  2014 README_SuperDevMode.txt
-rwxrwxrwx 1 ken ken  2313 Jan 18  2014 README_toGWT.txt
-rwxrwxrwx 1 ken ken  3191 Aug 23  2013 README.txt
drwxrwxrwx 3 ken ken  4096 Jan 27  2014 src
drwxrwxr-x 4 ken ken  4096 Jun 23 08:05 war
ken@rip:~/gwtspace2025/Xholon/Xholon$ cd war
ken@rip:~/gwtspace2025/Xholon/Xholon/war$ ls -l
total 364
-rwxrwxrwx 1 ken ken 355804 Nov 27  2024 index.html
drwxrwxr-x 5 ken ken   4096 Jun 23 08:23 WEB-INF
drwxrwxr-x 4 ken ken   4096 Jun 23 08:23 xholon
-rwxrwxrwx 1 ken ken   7023 Nov  2  2024 Xholon.html
ken@rip:~/gwtspace2025/Xholon/Xholon/war$ npx http-server
Starting up http-server, serving ./

http-server version: 14.1.1

http-server settings: 
CORS: disabled
Cache: 3600 seconds
Connection Timeout: 120 seconds
Directory Listings: visible
AutoIndex: visible
Serve GZIP Files: false
Serve Brotli Files: false
Default File Extension: none

Available on:
  http://127.0.0.1:8080
  http://192.168.2.10:8080
Hit CTRL-C to stop the server

[2025-06-23T12:24:34.147Z]  "GET /" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
(node:1592951) [DEP0066] DeprecationWarning: OutgoingMessage.prototype._headers is deprecated
(Use `node --trace-deprecation ...` to show where the warning was created)
[2025-06-23T12:24:34.410Z]  "GET /favicon.ico" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:24:34.412Z]  "GET /favicon.ico" Error (404): "Not found"
[2025-06-23T12:26:28.006Z]  "GET /Xholon.html?app=HelloWorld&gui=none" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.076Z]  "GET /Xholon.css" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.078Z]  "GET /Xholon.css" Error (404): "Not found"
[2025-06-23T12:26:28.080Z]  "GET /snap.svg-min.js" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.081Z]  "GET /d3.min.js" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.082Z]  "GET /snap.svg-min.js" Error (404): "Not found"
[2025-06-23T12:26:28.083Z]  "GET /require.js" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.084Z]  "GET /d3.min.js" Error (404): "Not found"
[2025-06-23T12:26:28.085Z]  "GET /xholon/lib/hammer.min.js" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.086Z]  "GET /require.js" Error (404): "Not found"
[2025-06-23T12:26:28.089Z]  "GET /xholon/xholon.nocache.js" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.099Z]  "GET /require.js" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.099Z]  "GET /require.js" Error (404): "Not found"
[2025-06-23T12:26:28.105Z]  "GET /xholon/gwt/clean/clean.css" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.106Z]  "GET /xholon/C77EF3BF5271DB2912E32B8E8ABBFF08.cache.js" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.412Z]  "GET /config/helloworldjnlp/HelloWorld_xhn.xml" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.413Z]  "GET /config/helloworldjnlp/HelloWorld_xhn.xml" Error (404): "Not found"
[2025-06-23T12:26:28.446Z]  "GET /config/_default/InheritanceHierarchy.xml" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.447Z]  "GET /config/_default/InheritanceHierarchy.xml" Error (404): "Not found"
[2025-06-23T12:26:28.452Z]  "GET /config/_default/ClassDetails.xml" "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:139.0) Gecko/20100101 Firefox/139.0"
[2025-06-23T12:26:28.453Z]  "GET /config/_default/ClassDetails.xml" Error (404): "Not found"


