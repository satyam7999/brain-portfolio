import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
  {
    rules: {
      "react/prop-types": "off",
      "no-unused-vars": "warn",
    },
  },
];

export default eslintConfig;
