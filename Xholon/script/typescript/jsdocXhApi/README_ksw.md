Ken Webb
2025 Sept 28
JsDoc test on copy of XholonJsApi.js
it fails
I am currently using yuidoc which works OK
so I don't need JsDoc, but it would be nice for compatibility with TypeScript

ken@rip:~/gwtspace/Xholon/Xholon/script/typescript$ mkdir jsdocXhApi
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript$ cd jsdocXhApi/
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/jsdocXhApi$ ls -l
total 56
-rwxrwxrwx 1 ken ken 57313 Aug 19 11:26 XholonJsApi.js
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/jsdocXhApi$ jsdoc
Command 'jsdoc' not found, but can be installed with:
sudo apt install jsdoc-toolkit
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/jsdocXhApi$ npm install --save-dev jsdoc

added 30 packages in 3s

2 packages are looking for funding
  run `npm fund` for details
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/jsdocXhApi$ ls -l
total 76
drwxrwxr-x 28 ken ken  4096 Sep 28 08:41 node_modules
-rw-rw-r--  1 ken ken    53 Sep 28 08:41 package.json
-rw-rw-r--  1 ken ken 11519 Sep 28 08:41 package-lock.json
-rwxrwxrwx  1 ken ken 57313 Aug 19 11:26 XholonJsApi.js
ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/jsdocXhApi$ ./node_modules/.bin/jsdoc XholonJsApi.js 
ERROR: Unable to parse /home/ken/gwtspace/Xholon/Xholon/script/typescript/jsdocXhApi/XholonJsApi.js: Unexpected token (37:13)

ken@rip:~/gwtspace/Xholon/Xholon/script/typescript/jsdocXhApi$ ls -l
total 80
drwxrwxr-x 28 ken ken  4096 Sep 28 08:41 node_modules
drwxrwxr-x  5 ken ken  4096 Sep 28 08:41 out
-rw-rw-r--  1 ken ken    53 Sep 28 08:41 package.json
-rw-rw-r--  1 ken ken 11519 Sep 28 08:41 package-lock.json
-rwxrwxrwx  1 ken ken 57315 Sep 28 08:46 XholonJsApi.js
