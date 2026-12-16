import { expect, test } from "../utils/fixtures";
import { allureMeta } from "../utils/allure";
test.describe('Check elements register page', allureMeta({
    epic: 'Premier Online Web',
    feature: 'Registration',
    owner: 'Anastasiia',
    tags: ['registration', 'ui', 'legacy'],
}), () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.premieronline.com/action/register')
    })
    test('Opening register page and title check', async ({ page }) => {
        await test.step('Check current URL', async () => {
            await expect(page).toHaveURL('https://www.premieronline.com/action/register')
        })
    })
    // test('Check present on registration form', async ({ page }) => {
    //     await test.step('Check registration form', async () => {
    //         const registrationForm = page.locator('#create_profile_form')
    //         await expect(registrationForm).toBeVisible()
    //         await expect(registrationForm).toBeEnabled()
    //     })
    // })
    test('Check links on registration form', async ({ page }) => {
            await test.step('Check links on registration form', async () => {
                const regLinkTerms = page.getByRole('main').getByRole('link', { name: 'Terms of Service' })
                await expect(regLinkTerms).toBeVisible()
                await expect(regLinkTerms).toHaveAttribute('href', '/legal/terms-of-service')
                const regLinkPrivacy = page.getByRole('main').getByRole('link', { name: 'Privacy Policy' })
                await expect(regLinkPrivacy).toBeVisible()
                await expect(regLinkPrivacy).toHaveAttribute('href', '/legal/privacy')
            })
        })
    test('Check field Email', async ({ page }) => {
        await test.step('Check Email field', async () => {
            const emailField = page.getByRole('main').locator('input[name="email"]')
            await expect(emailField).toBeVisible()
            await expect(emailField).toBeEnabled()
            await emailField.fill('test@example.com')
            await expect(emailField).toHaveValue('test@example.com')
        })
    })
    test('Check field FirstName', async ({ page }) => {
        await test.step('Check FirstName field', async () => {
            const firstNameField = page.getByRole('main').getByPlaceholder('First Name', { exact: true })
            await expect(firstNameField).toBeVisible()
            await expect(firstNameField).toBeEnabled()
            await firstNameField.fill('John')
            await expect(firstNameField).toHaveValue('John')
        })
    })
    test('Check field LastName', async ({ page }) => {
        await test.step('Check LastName field', async () => {
            const lastNameField = page.getByRole('main').getByPlaceholder('Last Name', { exact: true })
            await expect(lastNameField).toBeVisible()
            await expect(lastNameField).toBeEnabled()
            await lastNameField.fill('Doe')
            await expect(lastNameField).toHaveValue('Doe')
        })
    })
    test('Check field Password', async ({ page }) => {
        await test.step('Check Password field', async () => {
            const passwordField = page.getByRole('main').locator('input[name="password"]')
            await expect(passwordField).toBeVisible()
            await expect(passwordField).toBeEnabled()
            await passwordField.fill('Password123!')
            await expect(passwordField).toHaveValue('Password123!')
            await expect(passwordField).toHaveAttribute('type', 'password');
        })
    })
    test('Check field Repeat Password', async ({ page }) => {
        await test.step('Check Repeat Password field', async () => {
            const repeatPasswordField = page.getByRole('main').getByPlaceholder('Repeat Password', { exact: true })
            await expect(repeatPasswordField).toBeVisible()
            await expect(repeatPasswordField).toBeEnabled()
            await repeatPasswordField.fill('Password123!')
            await expect(repeatPasswordField).toHaveValue('Password123!')
            // const showPasswordButton = page.locator('#fas fa-eye');
            // await showPasswordButton.click();
            await expect(repeatPasswordField).toHaveAttribute('type', 'password');
        })
    })
    test('Check Continue button', async ({ page }) => {
        await test.step('Check Continue button', async () => {
            const continueButton = page.getByRole('main').getByRole('button', { name: 'Continue', exact: true })
            await expect(continueButton).toBeEnabled()
        })
})
})