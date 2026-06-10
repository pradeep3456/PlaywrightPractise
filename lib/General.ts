import {global} from './Global';

export class general extends global{
//user-defind functions
//open application
public async openApplication(){
await this.page.goto(this.url);
console.log("Application oepned");

}

//login to application
public async Login()
{
    await this.page.locator(this.textbox_username).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_Login).click();
        console.log("login completed");


}

//addEmployee to application
public async AddEmployee()
{
    const iframe = await this.page.frameLocator(this.iframe);
        await iframe.locator(this.addButton).click();
        await iframe.locator(this.emp_Firstname).fill(this.empfirstname);
        await iframe.locator(this.emp_Lastname).fill(this.emplastname);
        await iframe.locator(this.save).click();
        console.log("added employee completed");


}

//login to application
public async EditEmployee()
{
 const select = await this.page.locator(this.SelectDropDown);
    select.selectOption({label:'Emp. ID'});
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_Login).click();
        console.log("login completed");


}
}
