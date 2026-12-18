const { autoLogin } = require( "../utils/helpers")
const BaseTest = require('../utils/baseTest')
const ProductsPage = require('../page_objects/productsPage')
const YourCartPage = require('../page_objects/yourCartPage')

describe('Testar feature lista de produtos', () => {
    let baseTest
    let productsPage
    
    beforeEach(async () => {
        baseTest = new BaseTest()
        await baseTest.setup()
        productsPage = new ProductsPage()
        await autoLogin()        
        await productsPage.validatePageTitle()
        await productsPage.validatePageUrl()
    })

    // fechar o Chrome e abrir um novo pode passar de 60s em máquinas carregadas
    afterEach(async () => {
        await baseTest.teardown()
    }, 120000)

    //Estudar o motivo desse teste apresentar erro na execução
    it('Inserir produto no carrinho e validar que foi gravado corretamente no carrinho', async () => {
        await productsPage.clickBtnAddToCart()
        await productsPage.validateBdgShoppingCartNumber('1')
        await productsPage.clickBtnGoToCart()
        let yourCartPage = new YourCartPage()
        await yourCartPage.validateProductName()
    })

    //Esse teste está passando na maior parte das vezes, mas é importante entender o que faz ele retornar erro
    it('Remover produto do carrinho pela página de produtos', async () => {
        await productsPage.clickBtnAddToCart()
        await productsPage.validateBdgShoppingCartNumber('1')
        await productsPage.validateBtnRemoveFromCartVisible()
        await productsPage.clickBtnRemoveFromCart()
        await productsPage.validateBdgShoppingCartNotVisible()
        await productsPage.validateBtnAddToCartVisible()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Adicionar produto no carrinho pela página do produto e verificar que gravou corretamente no carrinho', async () => {
        await productsPage.clickImgProduct()
        await productsPage.clickBtnAddToCartFromProductPage()
        await productsPage.validateBdgShoppingCartNumber('1')
        await productsPage.clickBtnGoToCart()
        let yourCartPage = new YourCartPage()
        await yourCartPage.validateProductName()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Remover produto do carrinho pela página do produto e voltar a página de produtos', async () => {
        await productsPage.clickBtnAddToCart()
        await productsPage.validateBdgShoppingCartNumber('1')
        await productsPage.clickImgProduct()
        await productsPage.validateBtnRemoveFromCartFromProductPageVisible()
        await productsPage.clickBtnRemoveFromCartFromProductPage()
        await productsPage.validateBdgShoppingCartNotVisible()
        await productsPage.validateBtnAddToCartFromProductPageVisible()
        await productsPage.clickLinkBackToProducts()
        await productsPage.validatePageTitle()
    })

    //Estudar o motivo desse teste apresentar erro na execução
    it('Validar adicionar e remover todos os produtos no carrinho', async () => {
        await productsPage.clickBtnAddToCartAllProducts()
        await productsPage.validateBdgShoppingCartNumber('6')
        await productsPage.clickBtnRemoveFromCartAllProducts()
        await productsPage.validateBdgShoppingCartNotVisible()
    })

    it('Validar ordenação padrão em ordem alfabética crescente', async () => {
        await productsPage.validateSortedProductsAtoZ()
    })

    it('Ordenar produtos em ordem alfabética decrescente', async () => {
        await productsPage.orderByNameZtoA()
        await productsPage.validateSortedProductsZtoA()
    })

    it('Ordenar produtos em preço do menor para o maior', async () => {
        await productsPage.orderByPriceLowToHigh()
        await productsPage.validateSortedProductsLowToHigh()
    })

    it('Ordenar produtos em preço do maior para o menor', async () => {
        await productsPage.orderByPriceHighToLow()
        await productsPage.validateSortedProductsHighToLow()
    })

})
