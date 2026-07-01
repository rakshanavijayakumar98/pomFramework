import { SfLoginPage } from "./SF_LoginPage";

export class SfHomepage extends SfLoginPage{

    async ClickLeads(){
        await this.page.locator("//span[text()='Leads']").first().click()
    }
    async ClickAccounts(){
        await this.page.locator("//span[text()='Accounts']").first().click()
    }

}