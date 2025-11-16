import {test, expect} from '@playwright/test'

test(
    'User adds product to the cart and log out', async({page}) => {
        const weblink = 'https://www.saucedemo.com/'
        await page.goto(weblink);
        await page.fill('#user-name', 'standard_user');
        await page.fill('#password', 'secret_sauce');
        await page.click('#login-button');

        const product_name = await page.textContent('.inventory_item_name');
        await page.click('.inventory_item .btn_inventory');
        await page.click('.shopping_cart_link');
        
        const product_name_inCart = await page.textContent('.inventory_item_name');
        expect(product_name_inCart.trim()).toBe(product_name.trim());

        await page.click('#react-burger-menu-btn');
        await page.click('#logout_sidebar_link');


});
