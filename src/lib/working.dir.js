const path = require("path");
const fs = require("fs");

const workingDir = "mock";
const workingDirPath = path.join(process.cwd(), workingDir);

if (!fs.existsSync(workingDirPath)) {
    fs.mkdirSync(workingDirPath);
}

module.exports = { workingDir, workingDirPath };
