/** @type {import("prettier").Config} */
const config = {
  plugins: ["prettier-plugin-svelte", "prettier-plugin-tailwindcss"],
  overrides: [{ files: "*.svelte", options: { parser: "svelte" } }],
  tailwindStylesheet: "./src/routes/layout.css",
  // A repó Windowson készül, és a fájlok CRLF-fel vannak verziózva: a formázás
  // kövesse a fájl saját sorvégét, hogy a lint ne a sorvégtől függjön.
  endOfLine: "auto",
};

export default config;
