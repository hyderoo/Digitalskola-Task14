export default class HomePage {
    get appMenu() {
        return $('//android.widget.TextView[@content-desc="App"]');
    }

    async openAppMenu() {
        await this.appMenu.click();
    }
}
