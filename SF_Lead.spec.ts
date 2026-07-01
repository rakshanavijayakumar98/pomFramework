import test from '@playwright/test'
import { VerifyLead } from '../Pages/SF_VerifyLead'

test("Lead creation using POM", async({page})=>{
    const lc=new VerifyLead(page)
    await lc.LoadSFUrl("https://login.salesforce.com/?locale=in") //launch the url
    await lc.UserMail("dilipkumar.rajendran@testleaf.com") //enter Username
    await lc.EnterPassword("TestLeaf@2025") //enter password
    await lc.LoginCta() //click on Login
    await lc.page.waitForTimeout(4000) 
    await lc.ClickLeads() //click leads
    await lc.NewLeads() //click New
    await lc.FirstName("Raks") //Enter firstname
    await lc.LastName("Test") //Enter Lastname
    await lc.CompanyName("Adobe") //enter companyname
    await lc.page.waitForTimeout(2000)
    await lc.SaveButton() //click on Save button
    await lc.ToastMessage() //verify lead is created -after creation toast message is displayed


})