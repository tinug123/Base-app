module.exports = {
  // your existing configuration
  env: {
    browser: true,
    es2021: true,
  },
  extends: ["eslint:recommended", "plugin:react/recommended"],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 12,
    sourceType: "module",
  },
  plugins: ["react"],
  rules: {
    // your existing rules

    // Add rules to disable unnecessary validations
    "no-console": "off", // Allow console.log statements
    "no-debugger": "off", // Allow debugger statements
    "react/prop-types": "off", // Disable prop-types validation
    "react/react-in-jsx-scope": "off", // Disable the need to import React with the new JSX transform
    "react/no-unknown-property": "off", // Disable validation for unknown properties
    "no-unused-vars": "off", // Disable no-unused-vars rule
    "no-constant-condition": "off", // Disable no-constant-condition rule
    "no-empty": "off", // Disable no-empty rule
    "react/display-name": "off", // Disable display name rule for React components
    "no-useless-escape": "off", // Disable no-useless-escape rule
  },
  globals: {
    $: "readonly",
    jQuery: "readonly",
  },
};
