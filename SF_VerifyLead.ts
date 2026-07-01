import { CreateLead } from "./SF_CreateLead";
import { expect } from '@playwright/test';

export class VerifyLead extends CreateLead {
    async ToastMessage() {
        const Toast = this.page.locator("//span[@class='toastMessage slds-text-heading--small forceActionsText']")
        await expect(Toast).toBeVisible()
    }

}