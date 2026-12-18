const BasePage = require('./basePage')
const produto = require('../fixtures/produtos.json')

class ProductsPage extends BasePage {
    constructor(){
        super()
        this.lblTitle = '[data-test="title"]'
        this.imgProduct = '[data-test="inventory-item-sauce-labs-backpack-img"]'
        this.btnCart = '[data-test="shopping-cart-link"]'
        this.bdgShoppingCart = '.shopping_cart_badge'
        this.lnkBackToProducts = '[data-test="back-to-products"]'
        this.menuOrdenar = '[data-test="product-sort-container"]'
        this.btnAddToCart = '[data-test="add-to-cart"]'
        this.btnRemoveFromCart = '[data-test="remove"]'
        this.lblItemName = '.inventory_item_name'
        this.lblItemPrice = '.inventory_item_price'
    }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Products')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/inventory.html')
    }

    getBtnAddToCart(produto){
        return `[data-test="add-to-cart-${produto}"]`
    }

    getBtnRemoveFromCart(produto){
        return `[data-test="remove-${produto}"]`
    }

    async clickBtnAddToCart(){
        await this.click(this.getBtnAddToCart(produto[0].produto))
    }

    async clickBtnRemoveFromCart(){
        await this.click(this.getBtnRemoveFromCart(produto[0].produto))
    }

    async clickBtnAddToCartFromProductPage(){
        await this.click(this.btnAddToCart)
    }

    async clickBtnRemoveFromCartFromProductPage(){
        await this.click(this.btnRemoveFromCart)
    }
    
    async clickBtnAddToCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnAddToCart(produtos.produto))
        }
    }

    async clickBtnRemoveFromCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnRemoveFromCart(produtos.produto))
        }
    }

    async clickBtnGoToCart(){
        await this.click(this.btnCart)
    }

    async clickLinkBackToProducts(){
        await this.click(this.lnkBackToProducts)
    }

    async clickImgProduct(){
        await this.click(this.imgProduct)
    }

    // Equivalente ao page.select do puppeteer: seleciona a <option> pelo value
    async selectOption(selector, value) {
        const menu = await this.waitForElementVisible(selector)
        await menu.element(by.css(`option[value="${value}"]`)).click()
    }

    async orderByNameZtoA() {
        await this.selectOption(this.menuOrdenar, 'za')
    }
    
    async orderByPriceLowToHigh() {
        await this.selectOption(this.menuOrdenar, 'lohi')
    }
    
    async orderByPriceHighToLow() {
        await this.selectOption(this.menuOrdenar, 'hilo')        
    }

    async validateBdgShoppingCartNumber(number){
        await this.expectText(this.bdgShoppingCart, String(number))
    }

    async validateBdgShoppingCartNotVisible(){
        await this.expectNotVisible(this.bdgShoppingCart)
    }

    async validateBtnAddToCartFromProductPageVisible(){
        await this.expectVisible(this.btnAddToCart)
    }

    async validateBtnRemoveFromCartFromProductPageVisible(){
        await this.expectVisible(this.btnRemoveFromCart)
    }

    async validateBtnAddToCartVisible(){
        await this.expectVisible(this.getBtnAddToCart(produto[0].produto))
    }

    async validateBtnRemoveFromCartVisible(){
        await this.expectVisible(this.getBtnRemoveFromCart(produto[0].produto))
    }

    async validateResponseTime(){    
        const startTime = Date.now()
        // fetch executado dentro da página (contexto do browser), como o page.evaluate do puppeteer
        const response = await browser.executeAsyncScript(function () {
            const done = arguments[arguments.length - 1]
            fetch(
                'https://events.backtrace.io/api/unique-events/submit?universe=UNIVERSE&token=TOKEN',
                {
                    method: 'POST',
                }
            )
                .then(response => done({ status: response.status }))
                .catch(error => done({ error: String(error) }))
        })
        if (response && response.error) {
            throw new Error(response.error)
        }
        const endTime = Date.now()    
        const responseDuration = endTime - startTime
        expect(responseDuration).toBeGreaterThan(400)
    }
    
    async validateWrongImage(){
        const img = await this.waitForElementVisible(this.imgProduct)
        const imgSrc = await img.getAttribute('src')
        // o nome do arquivo tem hash de build, que muda a cada deploy do site
        expect(imgSrc).toContain('sl-404')
    }

    async validateLargeImage(){
        const imgElement = await this.waitForElementVisible(this.imgProduct)
        const boundingBox = await browser.executeScript(
            'const r = arguments[0].getBoundingClientRect(); return { width: r.width, height: r.height }',
            imgElement.getWebElement()
        )
        const width = Math.round(boundingBox.width)
        const height = Math.round(boundingBox.height)
        expect(width).toBe(262)
        expect(height).toBe(238) 
    }

    async getAllTexts(selector) {
        return await element.all(by.css(selector)).map(el => el.getAttribute('textContent'))
    }

    async validateSortedProductsAtoZ() {
        await this.waitForElementVisible(this.lblItemName)
        const items = await this.getAllTexts(this.lblItemName);
        const sortedItems = [...items].sort();
        expect(items).toEqual(sortedItems);
      }
    
      async validateSortedProductsZtoA() {
        await this.waitForElementVisible(this.lblItemName)
        const items = await this.getAllTexts(this.lblItemName);
        const sortedItems = [...items].sort().reverse();
        expect(items).toEqual(sortedItems);
      }
    
      async validateSortedProductsLowToHigh() {
        await this.waitForElementVisible(this.lblItemPrice)
        const items = (await this.getAllTexts(this.lblItemPrice)).map(text => parseFloat(text.replace('$', '')));
        const sortedPrices = [...items].sort((a, b) => a - b);
        expect(items).toEqual(sortedPrices);
      }
    
      async validateSortedProductsHighToLow() {
        await this.waitForElementVisible(this.lblItemPrice)
        const items = (await this.getAllTexts(this.lblItemPrice)).map(text => parseFloat(text.replace('$', '')));
        const sortedPrices = [...items].sort((a, b) => b - a);
        expect(items).toEqual(sortedPrices);
      }
}

module.exports = ProductsPage
