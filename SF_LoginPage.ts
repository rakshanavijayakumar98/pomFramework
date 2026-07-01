import { Page } from "@playwright/test";

export class SfLoginPage{
    page: Page

    constructor(page:Page){
        this.page=page
    }
    async LoadSFUrl(sr_url:string){
        await this.page.goto(sr_url)
    }
    async UserMail(email:string){
        await this.page.locator("#username").fill(email)
    }
    async EnterPassword(sfpassword:string){
        await this.page.locator("#password").fill(sfpassword)
    }
    async LoginCta(){
        await this.page.locator("//input[@class='button r4 wide primary']").click()
    }

}
