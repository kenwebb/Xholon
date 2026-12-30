Ken Webb
2025 Sept 28
example from TypeScript Handbook

ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/module01$ tsc --init

Created a new tsconfig.json with:                                                                                       
                                                                                                                     TS 
  target: es2016
  module: commonjs
  strict: true
  esModuleInterop: true
  skipLibCheck: true
  forceConsistentCasingInFileNames: true


You can learn more at https://aka.ms/tsconfig
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/module01$ tsc
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/module01$ ls -l
total 28
-rw-rw-r-- 1 ken ken   190 Sep 28 10:38 hello.js
-rw-rw-r-- 1 ken ken    97 Sep 28 10:36 hello.ts
-rw-rw-r-- 1 ken ken   302 Sep 28 10:38 test01.js
-rw-rw-r-- 1 ken ken    52 Sep 28 10:38 test01.ts
-rw-rw-r-- 1 ken ken 11298 Sep 28 10:38 tsconfig.json
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/module01$ node test01.js
Hello, world!


