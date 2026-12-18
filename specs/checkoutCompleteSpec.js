const BaseTest = require('../utils/baseTest')
const ProductsPage = require('../page_objects/productsPage')
const CheckoutCompletePage = require('../page_objects/checkoutCompletePage')
const { setCheckoutComplete } = require('../utils/helpers')

describe('Testar feature Checkout Complete', () => {
    let baseTest
    let checkoutCompletePage
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        checkoutCompletePage = new CheckoutCompletePage()
        await setCheckoutComplete()        
        await checkoutCompletePage.validatePageTitle()
        await checkoutCompletePage.validatePageUrl()
    })

    // fechar o Chrome e abrir um novo pode passar de 60s em máquinas carregadas
    afterEach(async () => {
        await baseTest.teardown()
    }, 120000)

    //Estudar o motivo desse teste apresentar erro na execução
    it('Clicar no botão voltar para home deve voltar a página de produtos', async () => {
        await checkoutCompletePage.clickBtnBackToHome()
        let productsPage = new ProductsPage()
        await productsPage.validatePageTitle()
        await productsPage.validatePageUrl()        
    })
})
