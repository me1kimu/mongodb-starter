import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    rules: {
      // Existing components use effect-driven hydration/prop sync patterns
      'react-hooks/set-state-in-effect': 'warn'
    }
  }
];

export default eslintConfig;
