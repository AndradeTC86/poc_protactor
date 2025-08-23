exports.config = {
    directConnect: true, 
    framework: 'jasmine',
    specs: ['../specs/*.js'],
    capabilities: {
        browserName: 'chrome'
    },
    jasmineNodeOpts: {
        defaultTimeoutInterval: 30000
    },
    onPrepare: function () {
        browser.waitForAngularEnabled(false); 
        browser.manage().window().maximize();
    }
};
