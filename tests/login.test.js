const { remote } = require('webdriverio');
const caps = require('../capabilities/androidCaps');

(async () => {
  const driver = await remote({
    path: '/wd/hub',
    port: 4723,
    capabilities: caps
  });

  const seven = await driver.$('~7');
  const plus = await driver.$('~plus');
  const three = await driver.$('~3');
  const equals = await driver.$('~equals');

  await seven.click();
  await plus.click();
  await three.click();
  await equals.click();

  await driver.pause(3000);
  await driver.deleteSession();
})();
