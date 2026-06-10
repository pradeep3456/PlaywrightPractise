import {Page} from '@playwright/test'
export class global {
    constructor(public page:Page)
    {
    }

    //TestData data
    public url: string = 'https://ctcorphyd.com/SureshIT/login.php';
    public username : string = 'sureshit';
    public password : string = 'sureshit';
    public empfirstname:string = 'sureshit';
    public emplastname:string = 'ameerpet';


    //objects /Elements
    public textbox_username = "//input[@name='txtUserName']";
    public textbox_password = "//input[@name='txtPassword']";
    public button_Login = "//input[@name='Submit']";
    public link_logout = "//a[text()='Logout']";
   

    //add employee
public iframe ="//iframe[@id='rightMenu']";
public addButton ="//input[@value='Add']";
public emp_Firstname ="//input[@name='txtEmpFirstName']";
public emp_Lastname ="//input[@name='txtEmpLastName']";
public save ='//input[@id="btnEdit"]'
    
//edit employee
public SelectDropDown ='//select[@id="loc_code"]';



}
