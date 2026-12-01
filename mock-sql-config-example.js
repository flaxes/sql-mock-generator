/** @type {import('mysql2').ConnectionOptions} */
const database = {
    host: "localhost",
    port: 3306,
    user: "root",
    password: "root",
    database: "my_database",
};

const generation = {
    chance_of_null_value: 0.15,
    chance_of_default_value: 0.3,
    array_with_brackets: false,
};

module.exports = {
    database,
    generation,
};
