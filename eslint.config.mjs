import rules from '@shelf/eslint-config/typescript.js';

export default [
  ...rules,
  {
    ignores: [
      '.idea/',
      '.pnpm-store/',
      '.serverless/',
      'coverage/',
      'draft.js',
      'lib/',
      'dist/',
      'node_modules/',
      'packages/**/tsconfig.types.json',
      'packages/**/node_modules/**',
      'packages/**/lib/**',
      'renovate.json',
    ],
  },
];
