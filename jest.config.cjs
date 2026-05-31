module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: [
    '<rootDir>/tests/setupAfterEnv.cjs'
  ],
  moduleFileExtensions: ['js', 'jsx', 'json'],
  testMatch: ['**/tests/**/*.test.jsx', '**/tests/**/*.test.js'],
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest'
  },
  moduleNameMapper: {
    '\\.(css|scss)$': '<rootDir>/tests/styleStub.cjs'
  },
  testEnvironmentOptions: {
    customExportConditions: ['']
  }
}
