export default class TextEntryDialogPage {

    get textEntryBtn() {
        return $('//android.widget.Button[@content-desc="Text Entry dialog"]');
    }

    get nameField() {
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]');
    }

    get passwordField() {
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]');
    }

    get okButton() {
        return $('//android.widget.Button[@resource-id="android:id/button1"]');
    }

    async openTextEntry() {
        await this.textEntryBtn.click();
    }

    async fillName(name) {
        await this.nameField.setValue(name);
    }

    async fillPassword(password) {
        await this.passwordField.setValue(password);
    }

    async clickOK() {
        await this.okButton.click();
    }

}
