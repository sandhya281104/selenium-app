const { Builder, By, until } = require('selenium-webdriver');

async function testApp() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        // Open your HTML file (IMPORTANT: check your path)
        await driver.get('file:///C:/Users/HP/OneDrive/Desktop/selenium-app/index.html');

        // Wait until username field is visible
        let username = await driver.wait(
            until.elementLocated(By.id('username')), 5000
        );

        let password = await driver.findElement(By.id('password'));

        // Enter data
        await username.sendKeys('admin');
        await password.sendKeys('1234');

        // Click login
        await driver.findElement(By.tagName('button')).click();

        // Wait for result
        let result = await driver.wait(
            until.elementLocated(By.id('result')), 5000
        );

        let text = await result.getText();

        if (text === "Login Successful") {
            console.log("✅ Test Passed");
        } else {
            console.log("❌ Test Failed");
        }

        // ⭐ IMPORTANT: This line keeps browser open for 8 seconds
        await driver.sleep(8000);

    } catch (err) {
        console.log(err);
    }

    // ❌ COMMENT THIS so browser doesn't close immediately
    // await driver.quit();
}

testApp();