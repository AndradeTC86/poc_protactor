const LoginPage = require('../page_objects/loginPage')
const ProductsPage = require('../page_objects/productsPage')
const YourCartPage = require('../page_objects/yourCartPage')
const CheckoutYourInfoPage = require('../page_objects/checkoutYourInfoPage')
const CheckoutOverviewPage = require('../page_objects/checkoutOverviewPage')
const login = require('../fixtures/login.json')
const cliente = require('../fixtures/clientes.json')

async function autoLogin(){
    const loginPage = new LoginPage()
    await loginPage.navigate('/')
    await loginPage.login(login.standard, login.password)
}

async function setCart(){
    await autoLogin()
    const productsPage = new ProductsPage()
    await productsPage.clickBtnAddToCart()
    await productsPage.clickBtnGoToCart()    
}

async function setCheckout(){
    await setCart()
    const yourCartPage = new YourCartPage()
    await yourCartPage.clickBtnCheckout()
}

async function setCheckoutOverview(){
    await setCheckout()
    const checkoutYourInfoPage = new CheckoutYourInfoPage()
    await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    await checkoutYourInfoPage.clickBtnContinue()    
}

async function setCheckoutComplete(){
    await setCheckoutOverview()
    const checkoutOverviewPage = new CheckoutOverviewPage()
    await checkoutOverviewPage.clickBtnContinue()    
}

module.exports = { 
    autoLogin,
    setCart,
    setCheckout,
    setCheckoutOverview,
    setCheckoutComplete
 }
