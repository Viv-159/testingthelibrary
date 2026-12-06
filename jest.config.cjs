module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['./jest.setup.cjs'],
  transform: {},
    coveragePathIgnorePatterns: [
    '/node_modules/',
    '<rootDir>/src/\\.internal/'
  ]
};