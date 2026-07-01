import { SfHomepage } from "./SF_HomePage";

export class LeadsPage extends SfHomepage{

    async NewLeads(){
        await this.page.locator("//div[text()='New']").click()
    }
}