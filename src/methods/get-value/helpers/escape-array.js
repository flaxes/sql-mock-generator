const { array_with_brackets } = require("../../../lib/config").generation;

/**
 *
 * @param {import("../../../lib/gen-table-struct").InterfaceRowData} column
 * @param {any[]} array
 */
const escapeArray = (column, array) => {
    let val = JSON.stringify(array);

    if (column.maxLength) {
        val = val.slice(0, column.maxLength);

        if (array_with_brackets) {
            if (!val.endsWith('"]')) {
                val += val.endsWith('"') ? "]" : '"]';
            }
        } else {
            // Remove first bracket
            val = val.slice(1);

            if (val.endsWith("]")) val = val.slice(0, -1);
            if (!val.endsWith('"')) val += '"';
        }
    }

    return val;
};

module.exports = escapeArray;
