import baseConfig from '@shelf/eslint-config/oxfmt.js';

export default {
  ...baseConfig,
  ignorePatterns: ['coverage/**', '.serverless/**', 'lib/**'],
};
