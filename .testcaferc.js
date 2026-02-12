module.exports = {
    // Default browser for `testcafe` without explicit browser argument
    // Override with: testcafe firefox tests/
    browsers: "chrome:headless",

    // Timeouts (milliseconds)
    selectorTimeout:  10000,
    assertionTimeout:  3000,
    pageLoadTimeout:   3000,

    // Screenshot configuration
    screenshots: {
        path:        "./screenshots",
        takeOnFails: true,
        fullPage:    true
    },

    // Stop on first failure for faster feedback during authoring
    stopOnFirstFail: false
};
