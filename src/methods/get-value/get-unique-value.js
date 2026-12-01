const { getRandomInt } = require("../../lib/helpers");
const mockSettingsPromise = require("../../promises/mock-settings-promise");
const structPromise = require("../../promises/struct-promise");
const uniqueStorage = require("../../storages/unique-storage");
const getForeignValue = require("./get-foreign-value");
const getValueForColumn = require("./get-value-for-column");

/**
 *
 * @param {import('../../lib/gen-table-struct').InterfaceRowData} column
 * @param {number} id
 */
const getUniqueValue = async (column, id) => {
    const uniqueTableStorage = uniqueStorage[column.tableName];

    let tries = 5;
    const columnName = column.name;

    const previous = uniqueTableStorage[columnName] || (uniqueTableStorage[columnName] = new Set());

    const { tableForeigns } = await structPromise;
    const mockSettings = await mockSettingsPromise;

    const foreigns = tableForeigns[column.tableName] || {};
    const foreignRef = foreigns[columnName];

    while (tries--) {
        let val;
        if (foreignRef) {
            const foreignMax = mockSettings[foreignRef.foreignTable] || 1;
            if (mockSettings[column.tableName] >= foreignMax) {
                val = Math.min(id, foreignMax);
            } else {
                val = await getForeignValue(columnName, foreignRef);
            }
        } else {
            val = await getValueForColumn(column.tableName, column);
        }

        if (previous.has(val)) {
            // additional check for number
            if (typeof val === "number" && previous.has(val)) {
                continue;
            }

            // additional check for string
            if (typeof val === "string") {
                val = `${getRandomInt(0, 9)}${val}`;
                if (previous.has(val)) continue;
            }
        }

        previous.add(val);

        return val;
    }
};

module.exports = getUniqueValue;
