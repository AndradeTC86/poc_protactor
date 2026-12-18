const config = require('../utils/config')
const { SpecNameReporter } = require('../utils/reporter')

const headless = process.env.HEADLESS === 'true'

// Argumentos equivalentes aos usados no poc_puppeteer (utils/baseTest.js)
const chromeArgs = [
    '--start-maximized',
    '--disable-features=PasswordLeakDetection,PasswordManagerOnboarding',
    '--password-store=basic',
]
if (headless) {
    chromeArgs.push('--headless=new')
}

exports.config = {
    directConnect: true,
    // O webdriver-manager do Protractor 7 não baixa drivers para o Chrome atual,
    // então usamos o binário do pacote npm "chromedriver" (mesma major do Chrome instalado).
    chromeDriver: require('chromedriver').path,
    framework: 'jasmine',
    specs: ['../specs/*.js'],
    baseUrl: config.baseURL,
    SELENIUM_PROMISE_MANAGER: false,
    // Um navegador novo para cada teste: o afterEach de cada spec chama utils/baseTest.js#teardown,
    // que fecha o navegador e abre outro (browser.restart). A opção nativa restartBrowserBetweenTests
    // não aguarda o reinício quando o control flow está desligado e causa "invalid session id".
    restartBrowserBetweenTests: false,
    // Execução serial (1 worker)
    maxSessions: 1,
    capabilities: {
        browserName: 'chrome',
        shardTestFiles: false,
        'goog:chromeOptions': {
            args: chromeArgs,
            // Desativa o gerenciador de senhas do Chrome: o pop-up dele toma o foco após o login
            // e faz cliques/digitação se perderem (badge "1" em vez de "6", campos vazios etc.)
            prefs: {
                credentials_enable_service: false,
                'profile.password_manager_enabled': false,
                'profile.password_manager_leak_detection': false,
            },
        },
    },
    jasmineNodeOpts: {
        defaultTimeoutInterval: 60000,
        random: false,
        showColors: true,
    },
    onPrepare: async function () {
        jasmine.getEnv().addReporter(new SpecNameReporter())
        // Interrompe o teste na primeira falha de asserção (como o expect do Jest no poc_puppeteer)
        jasmine.getEnv().throwOnExpectationFailure(true)
        // waitForAngularEnabled(false) e maximize são aplicados a cada navegador novo em utils/baseTest.js
        await browser.waitForAngularEnabled(false);
    }
};
