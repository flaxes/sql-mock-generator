const mockSettingsPromise = require("../promises/mock-settings-promise");
const structPromise = require("../promises/struct-promise");
const uniqueStorage = require("../storages/unique-storage");
const getForeignValue = require("./get-value/get-foreign-value");
const getUniqueValue = require("./get-value/get-unique-value");
const getValueForColumn = require("./get-value/get-value-for-column");

const { chance_of_null_value, chance_of_default_value } = require("../lib/config").generation;
const IGNORED_DEFAULT_VALUES = ["CURRENT_TIMESTAMP", "AUTO_INCREMENT", "NOW"];

const getValuesForTable = async (tableName) => {
    const mockSettings = await mockSettingsPromise;
    const maxId = mockSettings[tableName];
    if (!maxId) return;

    const { tables, tableForeigns } = await structPromise;

    const table = tables[tableName];
    const foreigns = tableForeigns[tableName] || {};

    uniqueStorage[tableName] = {};

    const values = [];

    /**
     *
     * @param {import("../lib/gen-table-struct").InterfaceRowData} column
     * @param {number} id
     */
    const getValue = (column, id) => {
        if (column.defaultValue && Math.random() < chance_of_default_value) {
            const defaultValueFormatted = column.defaultValue.toUpperCase().replace("()", "").trim();
            const isIgnored =
                IGNORED_DEFAULT_VALUES.includes(defaultValueFormatted) ||
                (column.extra && IGNORED_DEFAULT_VALUES.includes(column.extra));

            if (isIgnored) {
                return;
            }

            return column.defaultValue;
        }

        if (column.nullable && Math.random() < chance_of_null_value) {
            if (column.defaultValue || column.extra) return;

            // Skip column = NULL
            // return null;

            return;
        }

        const foreignRef = foreigns[column.name];
        if (column.uniqueGroups) {
            return getUniqueValue(column, id);
        }
        if (foreignRef) {
            return getForeignValue(column.name, foreignRef);
        }

        return getValueForColumn(tableName, column);
    };

    const getRow = async (id) => {
        const row = {};

        for (const column of table) {
            if (column.name === "id") {
                row.id = id;
                continue;
            }

            const val = await getValue(column, id);

            if (val || val !== undefined) {
                row[column.name] = val;
            } else if (!column.nullable && !column.defaultValue) {
                return console.warn(
                    "WARNING.",
                    "cannot generate for",
                    column.tableName,
                    column.name,
                    "check unique indexes and other tables",
                );
            }
        }

        return row;
    };

    for (let id = 1; id < maxId + 1; id++) {
        const row = await getRow(id);
        if (row) values.push(row);
        else break;
    }

    return values;
};

module.exports = getValuesForTable;
