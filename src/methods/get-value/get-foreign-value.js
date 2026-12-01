const { getRandomInt } = require("../../lib/helpers");
const mockSettingsPromise = require("../../promises/mock-settings-promise");

const getForeignValue = async (_columnName, foreignRef) => {
    const mockSettings = await mockSettingsPromise;

    const foreignMax = mockSettings[foreignRef.foreignTable] || 1;
    const foreignId = getRandomInt(1, foreignMax);

    return foreignId;
};

module.exports = getForeignValue;
