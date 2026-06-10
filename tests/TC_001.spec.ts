import {test} from '@playwright/test'
import {general} from '../lib/General';


// test('TC_001_Open App',async({page})=>{
//     //test steps
//     const gen = new general(page);
//     await gen.openApplication();
//     await gen.Login();
    

// })


test('TC_002_Add Emp',async({page})=>{
    //test steps data login
    const gen = new general(page);
    await gen.openApplication();
    await gen.Login();
    await gen.AddEmployee();
    

})