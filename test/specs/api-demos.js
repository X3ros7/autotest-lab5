const { expect } = require('chai');

const PKG = 'io.appium.android.apis';

const openMainMenuItem = async (name) => {
  const item = await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("${name}"))`);
  await item.click();
};

describe('API Demos: Views -> Auto Complete -> Screen Top', () => {
  beforeEach(async () => {
    await driver.terminateApp(PKG);
    await driver.activateApp(PKG);
  });

  it('finds the text field with several locator strategies', async () => {
    await openMainMenuItem('Views');
    await openMainMenuItem('Auto Complete');
    await $('~1. Screen Top').click();

    const byId = await $(`id=${PKG}:id/edit`);
    const byClass = await $('android.widget.AutoCompleteTextView');
    const byXpath = await $('//android.widget.AutoCompleteTextView');
    const byUiSelector = await $(`android=new UiSelector().resourceId("${PKG}:id/edit")`);

    expect(await byId.isDisplayed()).to.equal(true);
    const elementIds = [byId, byClass, byXpath, byUiSelector].map((el) => el.elementId);
    expect(new Set(elementIds).size).to.equal(1);
  });

  it('types a country name and checks the entered text', async () => {
    await openMainMenuItem('Views');
    await openMainMenuItem('Auto Complete');
    await $('~1. Screen Top').click();

    const field = await $(`id=${PKG}:id/edit`);
    await field.setValue('Ukraine');

    expect(await field.getText()).to.equal('Ukraine');
  });
});

describe('API Demos: main menu', () => {
  beforeEach(async () => {
    await driver.terminateApp(PKG);
    await driver.activateApp(PKG);
  });

  it('Animation lists the animation demos', async () => {
    await openMainMenuItem('Animation');

    const title = await $('android=new UiSelector().text("API Demos").className("android.widget.TextView")');
    expect(await title.isDisplayed()).to.equal(true);
    for (const name of ['Bouncing Balls', 'Cloning', 'Default Layout Animations']) {
      const entry = await $(`~${name}`);
      expect(await entry.isDisplayed()).to.equal(true);
    }
  });

  it('Preference dependencies enables WiFi settings after ticking the checkbox', async () => {
    await openMainMenuItem('Preference');
    await $('~3. Preference dependencies').click();

    const wifiSettings = await $('android=new UiSelector().text("WiFi settings")');
    expect(await wifiSettings.getAttribute('enabled')).to.equal('false');

    await $('android=new UiSelector().text("WiFi")').click();

    expect(await wifiSettings.getAttribute('enabled')).to.equal('true');
  });
});
