import fs from 'fs';
import path from 'path';
import allure from '@wdio/allure-reporter';

export const config = {
  runner: 'local',
  specs: ['./test/*.js'],
  maxInstances: 1,

  capabilities: [{
    'platformName': 'Android',
    'appium:deviceName': 'RRCT602K2PD',
    'appium:platformVersion': '14',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'io.appium.android.apis',
    'appium:appActivity': '.ApiDemos',
    'appium:noReset': false
  }],

  logLevel: 'info',
  framework: 'mocha',

  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false
    }]
  ],

  hostname: 'localhost',
  port: 4723,
  path: '/',

  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },

  beforeTest: async function () {
    await driver.startRecordingScreen();
  },

  afterTest: async function (test, context, { passed }) {
    const video = await driver.stopRecordingScreen();
    const videoFile = `VID_${Date.now()}.mp4`;
    const filePath = path.join('allure-results', videoFile);

    fs.writeFileSync(filePath, Buffer.from(video, 'base64'));

    await allure.addAttachment('Screen Recording', Buffer.from(video, 'base64'), 'video/mp4');

    if (!passed) {
      await browser.takeScreenshot();
    }
  },
};
