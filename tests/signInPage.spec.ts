import { expect, test } from "../utils/fixtures";
import { allureMeta } from "../utils/allure";
test.describe('Check elements sign in page', allureMeta({
    epic: 'Premier Online Web',
    feature: 'Sign in',
    owner: 'Anastasiia',
    tags: ['sign-in', 'ui', 'legacy'],
}), () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.premieronline.com/action/dologin')
    })
    test('Opening sign in page and title check', async ({ page }) => {
        await test.step('Check current URL', async () => {
            await expect(page).toHaveURL('https://www.premieronline.com/action/dologin')
        })
    })
    test('Check present on sign in form', async ({ page }) => {
        await test.step('Check sign in form', async () => {
            const signInForm = page.getByRole('main').locator('form').filter({ has: page.getByRole('button', { name: 'Sign in', exact: true }) })
            await expect(signInForm).toBeVisible()
        })
    })
    test('Check field Email on sign page', async ({ page }) => {
        await test.step('Check Email field on sign in page', async () => {
            const emailFieldSignIn = page.getByRole('main').getByPlaceholder('Email address')
            await expect(emailFieldSignIn).toBeVisible()
            await expect(emailFieldSignIn).toBeEnabled()
            await emailFieldSignIn.fill('pollyh1856@gmail.com')
    })
})
    test('Check field Password on sign page', async ({ page }) => {
        await test.step('Check Password field on sign in page', async () => {
            const passwordFieldSignIn = page.getByRole('main').getByPlaceholder('Password', { exact: true })
            await expect(passwordFieldSignIn).toBeVisible()
            await expect(passwordFieldSignIn).toBeEnabled()
            await passwordFieldSignIn.fill('123qweasD')
            await expect(passwordFieldSignIn).toHaveAttribute('type', 'password');
        })
    })
    test('Check button SignIn on sign page', async ({ page }) => {
        await test.step('Check button SignIn on sign in page', async () => {
            const buttonSignIn = page.getByRole('main').getByRole('button', { name: 'Sign in', exact: true })
            await expect(buttonSignIn).toBeVisible()
            await expect(buttonSignIn).toBeEnabled()
            await expect(buttonSignIn).toHaveText('Sign in')
        })
    })
})