// Equivalente ao BaseTest do poc_puppeteer.
// O Protractor já inicia um navegador antes dos specs; o setup prepara o navegador atual
// (o site não é Angular e a janela deve ficar maximizada) e o teardown fecha o navegador
// e abre um novo (browser.restart), deixando um navegador limpo para o próximo teste.
// Os globais browser/element/by são substituídos pelo Protractor a cada restart.
class BaseTest {
    async setup() {
        await browser.waitForAngularEnabled(false)
        await browser.manage().window().maximize()
    }

    async teardown() {
        await browser.restart()
    }
}

module.exports = BaseTest
