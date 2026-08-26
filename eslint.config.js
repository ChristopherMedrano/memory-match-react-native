const expoConfig = require("eslint-config-expo/flat");

module.exports = [
  {
    ignores: [".archive/**", "dist/**"],
  },
  ...expoConfig,
];
