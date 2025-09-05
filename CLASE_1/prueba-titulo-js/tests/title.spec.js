const{test,expect} = require('@playwright/test');

test('valida el titulo exacto', async ({page}) => {
    //abre la pagina
    await page.goto('https://example.com/');

    //verificacion del titulo
    await expect(page).toHaveTitle('Example Domain');
});

test('valida el titulo con regesx (contiene palabra)', async({page}) =>{
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example/);
})