const BaseTest = require('../utils/baseTest')
const CheckoutOverviewPage = require('../page_objects/checkoutOverviewPage')
const ProductsPage = require('../page_objects/productsPage')
const CheckoutCompletePage = require('../page_objects/checkoutCompletePage')
const { setCheckoutOverview } = require('../utils/helpers')

describe('Testar feature Checkout Overview', () => {
    let baseTest
    let checkoutOverviewPage
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        checkoutOverviewPage = new CheckoutOverviewPage()
        await setCheckoutOverview()        
        await checkoutOverviewPage.validatePageTitle()
        await checkoutOverviewPage.validatePageUrl()
    })

    // fechar o Chrome e abrir um novo pode passar de 60s em máquinas carregadas
    afterEach(async () => {
        await baseTest.teardown()
    }, 120000)

    //Estudar o motivo desse teste apresentar erro na execução
    it('Botão cancelar deve voltar para a página de produtos', async () => {
        await checkoutOverviewPage.clickBtnCancel()
        let productsPage = new ProductsPage()
        await productsPage.validatePageTitle()
        await productsPage.validatePageUrl()        
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Botão continuar deve finalizar o pedido', async () => {        
        await checkoutOverviewPage.clickBtnContinue()
        let checkoutCompletePage = new CheckoutCompletePage()
        await checkoutCompletePage.validatePageTitle()
        await checkoutCompletePage.validatePageUrl()
        await checkoutCompletePage.validateHeaderMessage()
        await checkoutCompletePage.validateOrderMessage()
    })
})
