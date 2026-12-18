const config = require('../utils/config')

// Tempo máximo de espera por elementos, textos e URLs (ms)
const DEFAULT_TIMEOUT = 10000

// Os globais do Protractor (browser, element, by) são lidos no momento da chamada,
// pois com restartBrowserBetweenTests o objeto browser é substituído a cada teste.
class BasePage {
    async navigate(path = '/') {
        await browser.get(`${config.baseURL}${path}`)
    }

    async getCurrentUrl(){
        return await browser.getCurrentUrl()
    }

    getElement(selector) {
        return element(by.css(selector))
    }

    async waitForElementVisible(selector) {
        const el = this.getElement(selector)
        await browser.wait(
            protractor.ExpectedConditions.visibilityOf(el),
            DEFAULT_TIMEOUT,
            `Elemento ${selector} não ficou visível em ${DEFAULT_TIMEOUT}ms`
        )
        return el
    }

    async click(selector) {
        const el = await this.waitForElementVisible(selector)
        await el.click()
    }

    async type(selector, text) {
        const el = await this.waitForElementVisible(selector)
        await el.sendKeys(text)
    }

    async getText(selector) {
        const el = await this.waitForElementVisible(selector)
        return await el.getAttribute('textContent')
    }

    async getValue(selector) {
        const el = await this.waitForElementVisible(selector)
        return await el.getAttribute('value')
    }

    // Aguarda o texto do elemento ficar igual ao esperado (útil quando o mesmo
    // seletor existe em várias páginas, como o título) e então faz a asserção.
    async expectText(selector, expected) {
        try {
            await browser.wait(async () => {
                const text = await browser.executeScript(
                    'const el = document.querySelector(arguments[0]); return el ? el.textContent : null',
                    selector
                )
                return text === expected
            }, DEFAULT_TIMEOUT)
        } catch (e) {
            // segue para a asserção, que mostra o valor recebido
        }
        expect(await this.getText(selector)).toBe(expected)
    }

    async expectUrl(expected) {
        try {
            await browser.wait(async () => (await browser.getCurrentUrl()) === expected, DEFAULT_TIMEOUT)
        } catch (e) {
            // segue para a asserção, que mostra o valor recebido
        }
        expect(await this.getCurrentUrl()).toBe(expected)
    }

    async expectVisible(selector) {
        let visible = true
        try {
            await this.waitForElementVisible(selector)
        } catch (e) {
            visible = false
        }
        expect(visible).toBeTruthy()
    }

    async expectNotVisible(selector) {
        let hidden = true
        try {
            await browser.wait(
                protractor.ExpectedConditions.invisibilityOf(this.getElement(selector)),
                DEFAULT_TIMEOUT
            )
        } catch (e) {
            hidden = false
        }
        expect(hidden).toBeTruthy()
    }
}

module.exports = BasePage
