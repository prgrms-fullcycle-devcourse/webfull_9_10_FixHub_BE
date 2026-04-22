import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["dist", "generated", "node_modules", "coverage"],
  },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      "no-console": "off",
    },
  }
);