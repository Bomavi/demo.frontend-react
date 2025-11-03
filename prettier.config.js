//  @ts-check

/** @type {import('prettier').Config} & import('prettier-plugin-tailwindcss').PluginOptions */
const config = {
  trailingComma: 'all',
  tabWidth: 2,
  semi: true,
  singleQuote: true,
  printWidth: 80,

  // plugins: ['prettier-plugin-tailwindcss'],
  // tailwindPreserveDuplicates: true,
  // tailwindPreserveWhitespace: true,
  // tailwindFunctions: ['clsx'],
};

export default config;
