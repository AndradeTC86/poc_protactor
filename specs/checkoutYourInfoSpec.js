const BaseTest = require('../utils/baseTest')
const YourCartPage = require('../page_objects/yourCartPage')
const CheckoutYourInfoPage = require('../page_objects/checkoutYourInfoPage')
const CheckoutOverviewPage = require('../page_objects/checkoutOverviewPage')
const { setCheckout } = require('../utils/helpers')
const cliente = require('../fixtures/clientes.json')

describe('Testar feature Checkout Your Information', () => {
    let baseTest
    let checkoutYourInfoPage
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        checkoutYourInfoPage = new CheckoutYourInfoPage()
        await setCheckout()        
        await checkoutYourInfoPage.validatePageTitle()
        await checkoutYourInfoPage.validatePageUrl()
    })

    // fechar o Chrome e abrir um novo pode passar de 60s em máquinas carregadas
    afterEach(async () => {
        await baseTest.teardown()
    }, 120000)

    //Estudar o motivo desse teste apresentar erro na execução
    it('Clicar botão cancelar deve retornar ao carrinho e não salva as informações', async () => {        
        await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
        await checkoutYourInfoPage.clickBtnCancel()
        let yourCartPage = new YourCartPage()
        await yourCartPage.validatePageTitle()
        await yourCartPage.validatePageUrl()
        await yourCartPage.clickBtnCheckout()
        await checkoutYourInfoPage.validateTxtFirstNameEmpty()
        await checkoutYourInfoPage.validateTxtLastNameEmpty()
        await checkoutYourInfoPage.validateTxtZipCodeEmpty()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar preencher os campos de texto e clicar em continuar', async () => {        
        await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
        await checkoutYourInfoPage.clickBtnContinue()
        let checkoutOverviewPage = new CheckoutOverviewPage()
        await checkoutOverviewPage.validatePageTitle()
        await checkoutOverviewPage.validatePageUrl()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar obrigatoriedade dos campos de texto', async () => {        
        await checkoutYourInfoPage.clickBtnContinue()
        await checkoutYourInfoPage.validateFirstNameRequiredMessage()
        await checkoutYourInfoPage.fillTxtFirstName(cliente.firstName)
        await checkoutYourInfoPage.clickBtnContinue()
        await checkoutYourInfoPage.validateLastNameRequiredMessage()
        await checkoutYourInfoPage.fillTxtLastName(cliente.lastName)
        await checkoutYourInfoPage.clickBtnContinue()
        await checkoutYourInfoPage.validateZipCodeRequiredMessage()
    })
})
