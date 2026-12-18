// Reporter simples para listar o nome de cada teste e o resultado no console.
// Com throwOnExpectationFailure o jasminewd2 registra, além da asserção que falhou,
// mensagens derivadas ("Failed: Error" / UnhandledPromiseRejection); aqui é exibida
// apenas a primeira falha, que é a causa real.
class SpecNameReporter {
    suiteStarted(result) {
        console.log(`\n${result.description}`)
    }

    specDone(result) {
        const status = result.status === 'passed' ? 'PASSOU' : result.status === 'failed' ? 'FALHOU' : result.status.toUpperCase()
        console.log(`  [${status}] ${result.description}`)
        if (result.failedExpectations.length > 0) {
            console.log(`      ${result.failedExpectations[0].message}`)
        }
    }
}

module.exports = { SpecNameReporter }
