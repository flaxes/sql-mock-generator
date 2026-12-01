const fs = require("fs");
const { escapeId, escape } = require("mysql2");

const CHECK_FOREIGN = "SET FOREIGN_KEY_CHECKS = ?;\n";

const sqlGenerate = (values, filePath) => {
    const results = [CHECK_FOREIGN.replace("?", "0")];

    for (const [table, rows] of Object.entries(values)) {
        const result = [`# <${table}> mock data`];

        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            console.log(table, i + 1);
            result.push(`INSERT IGNORE INTO ${escapeId(table)} SET ${escape(row)};`);
        }

        results.push(result.join("\n"));
    }

    results.push("\n", CHECK_FOREIGN.replace("?", "1"));

    const text = results.join("\n\n");
    fs.writeFileSync(filePath, text);

    return results;
};

module.exports = sqlGenerate;
