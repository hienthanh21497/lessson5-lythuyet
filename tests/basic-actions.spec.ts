import { test } from '@playwright/test'; // Dùng để import test vào file test của mình

test('Basic actions', async ({ page }) => {
    await test.step('Navigate to material website', async () => {
        //code test
        await page.goto('https://material.playwrightvn.com/')
    });

    await test.step('Click bài học 1', async () => {
        await page.locator('//a[@href="01-xpath-register-page.html"]').click();

    });

    await test.step('Input', async () => {
        await page.locator('//input[@name="username"]').fill('Hien Pham');
        await page.locator('//input[@name="email"]').pressSequentially('hienpham@gmail.com', { delay: 50 }); // tính theo đơn vị milisecond
    });

    await test.step('Radio button / Checkbox', async () => {
        let isCheckedMale = await page.locator('//input[@id="male"]').isChecked(); // Kiểm tra xem radio button đã được chọn chưa
        console.log(isCheckedMale);

        await page.locator('//input[@id="male"]').check(); // Check hoặc UnCheck button
        isCheckedMale = await page.locator('//input[@id="male"]').isChecked(); // Kiểm tra lại status của radio button
        console.log(isCheckedMale);
    });

    await test.step('Select', async () => {
        await page.locator('//select[@id="country"]').selectOption("canada");
    });

    await test.step('Upload file', async () => {
        await page.locator('//input[@type="file"]').setInputFiles("tests/data-test/data-test.txt");
    });

});