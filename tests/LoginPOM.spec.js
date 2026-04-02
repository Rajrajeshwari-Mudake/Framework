const{test,expect}=require('@playwright/test');
const{LoginPage}=require('../pageObjects/LoginPage');


test("Login App",async({page})=>
{
    const email="mudake.raj@gmail.com";
    const pwd="Mudake@12"
    const LoginPageObj=new LoginPage(page);
    LoginPageObj.goToApp();
    LoginPageObj.validLogin(email,pwd);




})