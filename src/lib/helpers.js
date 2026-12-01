module.exports.getRandomInt = (min, max) => {
    return Math.round(Math.random() * (max - min) + min);
};

/**
 *
 * @param {string} str
 * @returns {string}
 */
const camelToSnakeCase = (str) => str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

module.exports.camelToSnakeCase = camelToSnakeCase;

module.exports.randomDate = () => {
    return new Date(16e11 - 1e11 + Math.random() * 17e10);
};
