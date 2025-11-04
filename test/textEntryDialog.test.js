import { expect } from 'chai';
import HomePage from '../pageobjects/HomePage.js';
import AppPage from '../pageobjects/AppPage.js';
import TextEntryDialogPage from '../pageobjects/TextEntryDialogPage.js';

describe('API Demos - Text Entry Dialog (POM Version)', () => {

  const home = new HomePage();
  const app = new AppPage();
  const dialog = new TextEntryDialogPage();

  beforeEach(async () => {
    await driver.pause(1000);
  });

  it('TC-01: Klik menu App', async () => {
    expect(await home.appMenu.isDisplayed()).to.be.true;
    await home.openAppMenu();
    console.log('Klik menu App');
  });

  it('TC-02: Klik menu Alert Dialogs', async () => {
    expect(await app.alertDialogs.isDisplayed()).to.be.true;
    await app.openAlertDialogs();
    console.log('Klik Alert Dialogs');
  });

  it('TC-03: Klik Text Entry dialog', async () => {
    expect(await dialog.textEntryBtn.isDisplayed()).to.be.true;
    await dialog.openTextEntry();
    console.log('Klik Text Entry dialog');
  });

  it('TC-04: Isi Name', async () => {
    await dialog.fillName('hafiz hamdani');
    const nameValue = await dialog.nameField.getText();
    expect(nameValue).to.equal('hafiz hamdani');
    console.log('Input nama berhasil');
  });

  it('TC-05: Isi Password (hidden) ', async () => {
    await dialog.fillPassword('sayalapar');
    const passValue = await dialog.passwordField.getText();
    expect(passValue.length).to.be.greaterThan(0);
    console.log('Password berhasil terinput (hidden)');
  });

  it('TC-06: Klik OK & validasi dialog tertutup', async () => {
    await dialog.clickOK();

    const isDialogGone = await dialog.okButton.isDisplayed().catch(() => false);
    expect(isDialogGone).to.equal(false);
    console.log('Dialog tertutup setelah klik OK');
  });

});
