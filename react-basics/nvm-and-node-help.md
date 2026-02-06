PS C:\Users\USER> nvm install --lts
"--" prefixes are unnecessary in NVM for Windows!
attempting to install "lts" instead...

Downloading node.js version 24.13.0 (64-bit)...
Extracting node and npm...
Complete
Installation complete.
If you want to use this version, type:

nvm use 24.13.0
PS C:\Users\USER> node -v
node : The term 'node' is not recognized as the name of a cmdlet, function, script file, or operable program. Check
the spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ node -v
+ ~~~~
    + CategoryInfo          : ObjectNotFound: (node:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException

PS C:\Users\USER> nvm current
No current version. Run 'nvm use x.x.x' to set a version.
PS C:\Users\USER> nvm use lts
Now using node v24.13.0 (64-bit)
PS C:\Users\USER> nvm current
v24.13.0
PS C:\Users\USER> node
Welcome to Node.js v24.13.0.
Type ".help" for more information.
>

