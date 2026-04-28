module.exports = {
  default: {
    require: [
      './src/tests/step-definitions/**/*.ts',
      './src/utils/hooks.ts'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress',
      'json:reports/cucumber_report.json'
    ],
    tags: '@regression' // Change this to @login or @smoke or @regression as needed
  }
};
