const js = require("@eslint/js");
const { defineConfig } = require("eslint/config");
const globals = require("globals");

module.exports = defineConfig([
    {
        files: ["**/*.{js,cjs,mjs}"],
        extends: [js.configs.recommended],
        languageOptions: { globals: globals.node },
    },
    {
        files: ["**/*.{js,cjs}"],
        languageOptions: {
            sourceType: "commonjs",
        },
    },
    {
        files: ["**/*.test.{js,cjs,mjs}"],
        languageOptions: {
            globals: globals.jest,
        },
    },
]);
