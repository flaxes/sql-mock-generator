/** @type {typeof import('../../mock-sql-config-example')} */
let config;

const fs = require("fs");
const path = require("path");
const { workingDirPath } = require("./working.dir");

const CONFIG_FILENAME = "mock-sql-config.js";
const CONFIG_EXAMPL_FILENAME = "mock-sql-config-example.js";

const pathToConfig = path.join(workingDirPath, CONFIG_FILENAME);
const pathToConfigExample = path.join(__dirname, "../..", CONFIG_EXAMPL_FILENAME);

try {
    if (!fs.existsSync(pathToConfig)) {
        fs.copyFileSync(pathToConfigExample, pathToConfig);

        console.info(
            "Mock config not found. Created a new config file in the project root. Fill in the missing values and restart the app.",
            pathToConfig,
        );

        process.exit(1);
    }

    config = require(pathToConfig);
} catch (/** @type {any} */ err) {
    console.error("Failed to load config", "\n", err.message);

    process.exit(1);
}

module.exports = config;
