import eslint from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["_site/**", "node_modules/**"] },
  eslint.configs.recommended,
  {
    files: ["*.js", "src/**/*.js", "eleventy.config.js"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: globals.node },
    rules: { "no-console": "off" }
  }
];
