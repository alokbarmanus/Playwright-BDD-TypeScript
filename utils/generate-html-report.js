const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const jsonReportPath = path.join(__dirname, '../reports/cucumber_report.json');
const htmlReportPath = path.join(__dirname, '../reports/cucumber_report.html');

// Capture execution start and end time
const execStart = new Date();
let execEnd;

function getUserName() {
  try {
    return require('os').userInfo().username;
  } catch {
    return process.env.USER || process.env.USERNAME || 'Unknown';
  }
}

if (fs.existsSync(jsonReportPath)) {
  execEnd = new Date();
  reporter.generate({
    theme: 'bootstrap',
    jsonFile: jsonReportPath,
    output: htmlReportPath,
    reportSuiteAsScenarios: true,
    launchReport: false,
    metadata: {
      "Test Environment": process.env.env || 'dev',
      "Browser": "Playwright - Chromium",
      "Platform": process.platform,
      "Executed": "Local",
      "User Name": getUserName(),
      "Execution Start": execStart.toLocaleString(),
      "Execution End": execEnd.toLocaleString()
    }
  });
  console.log('HTML report generated at:', htmlReportPath);
} else {
  console.warn('Cucumber JSON report not found. Skipping HTML report generation.');
}
