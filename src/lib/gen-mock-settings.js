const fs = require("fs");
const path = require("path");
const structPromise = require("../promises/struct-promise");
const { workingDirPath } = require("./working.dir");
const FILENAME = "mock-sql-settings.json";
const SIZE = process.argv[2];

const pathToMockSettings = path.resolve(workingDirPath, FILENAME);

const genTableMockSettings = async () => {
    console.log("Gen mock settings started");

    let settings;
    let size = Number(SIZE);
    const pathToSettings = pathToMockSettings;
    console.log("Path to settings", pathToSettings);

    const createSettings = async () => {
        const { tables } = await structPromise;

        settings = {};
        for (const key in tables) {
            settings[key] = size;
        }

        console.log("Gen mock settings finished");
        fs.writeFileSync(pathToMockSettings, JSON.stringify(settings, null, 4));

        console.log("Mock settings created.");
        return settings;
    };

    try {
        if (size) throw new Error("Go to catch block");

        settings = require(pathToSettings);
        console.log("Mock settings loaded...");
    } catch (err) {
        if (!size) size = 1;
        settings = await createSettings();
    }

    console.log("Settings\n", JSON.stringify(settings, null, 4));

    return settings;
};

module.exports = genTableMockSettings;
