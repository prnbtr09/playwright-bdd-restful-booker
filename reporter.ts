import * as report from 'multiple-cucumber-html-reporter'

(report as any).generate({
  jsonDir: 'reports',
  reportPath: 'reports/html-report.html',
  reportName: 'API Test Report',
  pagetitle: 'API Test Report',
    metadata: {
      device: 'Local test machine',
      platform: {
        name: process.platform,
        version: process.version
      },
      Date: new Date().toLocaleString(),
      'Project Name': 'Restful Booker API Testing'
    },
    displayDuration: true,
    openReportInBrowser: true
});