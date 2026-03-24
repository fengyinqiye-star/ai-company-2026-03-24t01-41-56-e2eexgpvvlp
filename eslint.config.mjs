import nextPlugin from "eslint-config-next";

export default [
  ...nextPlugin,
  {
    ignores: ["__tests__/**", ".next/**"],
  },
];
