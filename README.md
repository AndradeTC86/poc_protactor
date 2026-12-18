# POC Protractor

# Automação E2E Utilizando o framework Protractor

Esse é um repositório de automação de testes, desenvolvido para trabalhar com o framework Protractor.

## Table of Contents

1. [Objetivo](#objetivo)
2. [Estrutura do projeto](#estrutura-do-projeto)
5. [Setup inicial](#setup-inicial)
6. [Executando Automação](#executando-automação)

## Objetivo

O objetivo desse projeto é criar uma automação do site https://www.saucedemo.com/, utilizando [Protractor](https://www.protractortest.org/) (com Jasmine) como framework de testes em combinação com a linguagem de programação Javascript, com a finalidade de comparar com os frameworks de teste Playwright, Cypress e Selenium como complemento do que foi analisado no Trabalho de Conclusão de Curso da Especialização em Testes Ágeis da faculdade CESAR School.

Observação: o Protractor está descontinuado (end of life). O `webdriver-manager` dele não baixa drivers para as versões atuais do Chrome, por isso o projeto usa o binário do pacote npm `chromedriver` (configurado em `chromeDriver` no `conf/protractor.conf.js`). A major do pacote `chromedriver` deve ser a mesma do Chrome instalado.

## Estrutura do projeto

```
|--- conf
|    |--- protractor.conf.js
|--- fixtures
|--- page_objects
|--- specs
|--- utils
|    |--- baseTest.js
|    |--- config.js
|    |--- helpers.js
|    |--- reporter.js
|--- package-lock.json
|--- package.json
```

## Executando os testes

### Setup inicial

1. Esse projeto necessita do node.js. Para instalar, execute `npm install node` ou faça o download pelo site [Node](https://nodejs.org/en/download/)
2. Execute o comando `npm install` para instalar as dependências
3. Caso a versão do Google Chrome instalada seja diferente da major do pacote `chromedriver`, instale a versão correspondente, ex.: `npm install chromedriver@<major do Chrome>`

### Executando Automação

- Execute um dos comandos abaixo para executar os testes.
  Exemplos:
- Para executar todos os testes em formato headed, execute `npm test`
- Para executar todos os testes em formato headless, defina a variável de ambiente `HEADLESS=true` (ex.: `HEADLESS=true npm test` no Git Bash, ou `$env:HEADLESS='true'; npm test` no PowerShell)
- Para executar apenas uma suíte, execute `npx protractor conf/protractor.conf.js --specs specs/loginSpec.js`
<p>
