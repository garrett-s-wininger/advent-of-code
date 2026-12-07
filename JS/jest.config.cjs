module.exports = {
    extensionsToTreatAsEsm: [".mts"],
    transform: {
        "\\.mts$": "<rootDir>/jest-strip-types.cjs",
    },
};
