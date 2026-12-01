const mockSettingsPromise = require("../promises/mock-settings-promise");
const structPromise = require("../promises/struct-promise");
const uniqueStorage = require("../storages/unique-storage");
const getForeignValue = require("./get-value/get-foreign-value");
const getUniqueValue = require("./get-value/get-unique-value");
const getValueForColumn = require("./get-value/get-value-for-column");

const getValuesForTable = async (tableName) => {
    const mockSettings = await mockSettingsPromise;
    const maxId = mockSettings[tableName];
    if (!maxId) return;

    const { tableUniqueColumns, tables, tableForeigns } = await structPromise;

    const table = tables[tableName];
    const foreigns = tableForeigns[tableName] || {};

    uniqueStorage[tableName] = {};

    const values = [];

    const getValueForTable = async (id) => {
        const obj = {};

        for (const column of table) {
            const columnName = column.name;
            if (columnName === "id") {
                obj.id = id;
                continue;
            }

            const isUnique = !!tableUniqueColumns[column.name];
            const foreignRef = foreigns[column.name];

            let val;

            if (isUnique) {
                val = await getUniqueValue(column);
            } else if (foreignRef) {
                val = await getForeignValue(columnName, foreignRef);
            } else {
                val = await getValueForColumn(tableName, column);
            }

            if (val || val !== undefined) {
                obj[columnName] = val;
            }
        }

        return obj;
    };

    for (let id = 1; id < maxId + 1; id++) {
        const val = await getValueForTable(id);
        if (val) values.push(val);
    }

    return values;
};

module.exports = getValuesForTable;
