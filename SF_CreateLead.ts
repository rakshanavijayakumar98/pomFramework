import { LeadsPage } from "./SF_LeadsPage";

export class CreateLead extends LeadsPage{
    async FirstName(fsname:string){
        await this.page.getByPlaceholder("First Name").fill(fsname)
    }
    async LastName(lsname:string){
        await this.page.getByPlaceholder("Last Name").fill(lsname)
    }
    async CompanyName(cmname:string){
        await this.page.locator("//input[@name='Company']").fill(cmname)
    }
    async SaveButton(){
        await this.page.locator("//button[@name='SaveEdit']").click()
    }
}