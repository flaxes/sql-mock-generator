const { chance_of_null_value, chance_of_default_value } = require("../../lib/config").generation;
const { getRandomInt, randomDate } = require("../../lib/helpers");
const { familiarNumber, familiarString } = require("../../custom/column-preset");
const checkFamliliar = require("./helpers/check-familliar");

const IGNORED_DEFAULT_VALUES = ["CURRENT_TIMESTAMP", "AUTO_INCREMENT", "NOW"];

/**
 * @param {string} _table - for future purposes
 * @param {Awaited<ReturnType<typeof import('../../lib/gen-table-struct')>>['tables'][0][0]} column
 * @returns {string | number | null | Date | undefined}
 */
const getValueForColumn = (_table, column) => {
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

        return null;
    }

    // Useful for enum
    if (column.possibles) {
        return column.possibles[~~(Math.random() * column.possibles.length)];
    }

    const getResult = () => {
        let val;

        switch (column.jsType) {
            case "number":
                val = checkFamliliar(column, familiarNumber);
                return typeof val === "number" ? val : getRandomInt(0, column.maxLength || 50);
            case "string":
                val = checkFamliliar(column, familiarString);

                return val;
            case "string | Date":
                return randomDate();
            case "Date":
                return randomDate();

            default:
                return null;
        }
    };

    const result = getResult();

    return result;
};

module.exports = getValueForColumn;
