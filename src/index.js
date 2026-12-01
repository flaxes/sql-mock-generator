const { db, dbConfig } = require("./lib/db-connector");
const path = require("path");
const getValuesForTable = require("./methods/get-values-for-table");
const jsonGenerate = require("./methods/json-generate");
const sqlGenerate = require("./methods/sql-generate");
const structPromise = require("./promises/struct-promise");
const { workingDirPath } = require("./lib/working.dir");

async function main() {
    const { tables } = await structPromise;

    const tablesValues = {};

    for (const table in tables) {
        const values = await getValuesForTable(table);

        if (values && values.length) tablesValues[table] = values;
    }

    db.end();

    const pathToFile = path.join(workingDirPath, `mock-sql-${dbConfig.database}`);

    jsonGenerate(tablesValues, `${pathToFile}.json`);
    console.log("JSON created");

    sqlGenerate(tablesValues, `${pathToFile}.sql`);
    console.log("SQL created");
}

main();
