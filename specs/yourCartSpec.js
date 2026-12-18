const BaseTest = require('../utils/baseTest')
const ProductsPage = require('../page_objects/productsPage')
const YourCartPage = require('../page_objects/yourCartPage')
const CheckoutYourInfoPage = require('../page_objects/checkoutYourInfoPage')
const { setCart } = require('../utils/helpers')

describe('Testar feature Your Cart', () => {
    let baseTest
    let yourCartPage
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        yourCartPage = new YourCartPage()
        await setCart()        
        await yourCartPage.validatePageTitle()
        await yourCartPage.validatePageUrl()
    })

    // fechar o Chrome e abrir um novo pode passar de 60s em máquinas carregadas
    afterEach(async () => {
        await baseTest.teardown()
    }, 120000)

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar botão continuar comprando', async () => {
        await yourCartPage.clickBtnContinueShopping()
        let productsPage = new ProductsPage()
        await productsPage.validatePageTitle()
        
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar botão remover produto', async () => {
        await yourCartPage.clickBtnRemoveFromCart()
        await yourCartPage.validateProductNameNotVisible()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar botão checkout', async () => {
        await yourCartPage.clickBtnCheckout()
        let checkoutYourInfo = new CheckoutYourInfoPage()
        await checkoutYourInfo.validatePageTitle()
    })
})
