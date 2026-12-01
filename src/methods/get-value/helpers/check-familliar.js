const faker = require("faker");
const escapeArray = require("./escape-array");

/**
 *
 * @param {import("../../../lib/gen-table-struct").InterfaceRowData} column
 * @param {Record<string, () => string | number>} list
 * @returns
 */
const getFamliliar = (column, list) => {
    const genName = (key) => {
        let res = list[key]();

        if (typeof res === "string" && column.maxLength) res = res.slice(0, column.maxLength);

        return res;
    };

    const genMany = (key) => {
        const L = ~~(Math.random() * 6) + 1;
        const array = [];

        for (let i = 0; i < L; i++) {
            array.push(genName(key));
        }

        return array;
    };

    for (const key in list) {
        if (column.nameCamelCase.startsWith(key)) {
            if (column.isArray) {
                return genMany(key);
            }

            return genName(key);
        }
    }
};

/**
 *
 * @param {import("../../../lib/gen-table-struct").InterfaceRowData} column
 * @param {Record<string, () => string | number>} list
 * @returns
 */
const checkFamliliar = (column, list) => {
    let val = getFamliliar(column, list);

    if (!val) {
        val = faker.random.word();

        if (column.isArray) val = [val];
    }

    if (Array.isArray(val)) val = escapeArray(column, val);

    return val;
};

module.exports = checkFamliliar;
