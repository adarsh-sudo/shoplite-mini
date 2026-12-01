import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

// The server runs on Node, not in a browser, so it gets Node globals
// (process, Buffer, ...) instead of the browser ones the frontend config uses.
export default defineConfig([
  {
    files: ["**/*.js"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
]);
