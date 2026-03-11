module.exports = {
  root: true,
  extends: '@react-native',
  overrides: [
    {
      files: ['*.mjs', '*.cjs'],
      parserOptions: {
        sourceType: 'module',
        ecmaVersion: 'latest',
      },
      env: {
        node: true,
        es2022: true,
      },
    },
  ],
};
