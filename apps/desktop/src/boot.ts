process.env.T3CODE_HOME = require("node:path").join(require("node:os").homedir(), ".atelier-code");
require("./compileCache.cjs");
require("./main.cjs");
