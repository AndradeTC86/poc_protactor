const BaseTest = require('../utils/baseTest')
const LoginPage = require('../page_objects/loginPage')
const ProductsPage = require('../page_objects/productsPage')
const login = require('../fixtures/login.json')

describe('Testar feature login', () => {
    let baseTest
    let loginPage
    let productsPage

    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        loginPage = new LoginPage()
        productsPage = new ProductsPage()
        await loginPage.navigate('/')
    })

    // fechar o Chrome e abrir um novo pode passar de 60s em máquinas carregadas
    afterEach(async () => {
        await baseTest.teardown()
    }, 120000)

    it('Realizar login com usuário standard', async () => {
        await loginPage.login(login.standard, login.password)        
        await productsPage.validatePageTitle()
        await productsPage.validatePageUrl()
    })

    it('Realizar login com usuário bloqueado', async () => {
        await loginPage.login(login.locked, login.password)
        await loginPage.validateLockedUserMessage()
    })    

    it('Realizar login com usuário com problema', async () => {        
        await loginPage.login(login.problem, login.password)
        await productsPage.validateWrongImage()
    })

    it('Realizar login com usuário com erros de performance', async () => {
        await loginPage.login(login.performance, login.password)
        await productsPage.validateResponseTime()    
    }, 10000)

    it('Realizar login com usuário com erro de layout', async () => {        
        await loginPage.login(login.visual, login.password)
        await productsPage.validateLargeImage()
    })
})
