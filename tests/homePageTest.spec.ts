import { expect, test } from "../utils/fixtures";
import { allureMeta } from "../utils/allure";
test.describe('Check elements home page', allureMeta({
    epic: 'Premier Online Web',
    feature: 'Home page',
    owner: 'Anastasiia',
    tags: ['home', 'ui', 'legacy'],
}), () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/')
    })
    test('Opening home page and title check', async ({ page }) => {
        await test.step('Check current URL', async () => {
            await expect(page).toHaveURL('/')
        })
        await test.step('Check title', async () => {
            await expect(page).toHaveTitle('Premier Online - leading provider of online event registration for sports events')
        })
    })
    test('Check logo', async ({ page }) => {
        await test.step('Check logo', async () => {
            const logo = page.getByRole('banner').getByRole('link', { name: 'Premier Online' })
            await expect(logo).toBeVisible()
            await expect(logo).toHaveAttribute('href', '/')
        })
    })
    test('Ckeck links', async ({ page, isMobile }) => {
        test.skip(isMobile, 'Navigation menu is hidden on mobile viewport')
        const nav = page.getByRole('banner').getByRole('listitem')
        await test.step('Check Events', async () => {
            const linkEvents = nav.getByRole('link', { name: 'Events' })
            await expect(linkEvents).toBeVisible()
            await expect(linkEvents).toHaveAttribute('href', '/calendar')
        })
        await test.step('Check Ratings', async () => {
            const linkRatings = nav.getByRole('link', { name: 'Ratings' })
            await expect(linkRatings).toBeVisible()
            await expect(linkRatings).toHaveAttribute('href', '/event-ratings')
        })
        await test.step('Check Help', async () => {
            const itemHelp = nav.filter({ hasText: /^Help$/ })
            await expect(itemHelp).toBeVisible()
        })
        await test.step('Check Ar', async () => {
            const itemAr = nav.filter({ hasText: 'عربى' })
            await expect(itemAr).toBeVisible()
        })
    })
    test('Check buttons', async ({ page, isMobile }) => {
        test.skip(isMobile, 'Header buttons are hidden on mobile viewport')
        const header = page.getByRole('banner')
        await test.step('Check button SignIn', async () => {
            const buttonSignIn = header.getByRole('button', { name: 'Sign in' })
            await expect(buttonSignIn).toBeVisible()
            await expect(buttonSignIn).toBeEnabled()
            const signInLink = header.getByRole('link', { name: 'Sign in' })
            await expect(signInLink).toHaveAttribute('href', '/action/dologin')
        })
        await test.step('Check button Create Account', async () => {
            const buttonCreateAccount = header.getByRole('button', { name: 'Create Account' })
            await expect(buttonCreateAccount).toBeVisible()
            await expect(buttonCreateAccount).toBeEnabled()
            const createAccountLink = header.getByRole('link', { name: 'Create Account' })
            await expect(createAccountLink).toHaveAttribute('href', '/action/register')
        })
    })
    test('Check field Search', async ({ page, isMobile }) => {
        test.skip(isMobile, 'Search field is hidden on mobile viewport')
        await test.step('Check Search field', async () => {
            const searchField = page.getByPlaceholder('Search by Event Name or Organiser')
            await expect(searchField).toBeVisible()
            await expect(searchField).toBeEnabled()
            await searchField.fill('test')
            await expect(searchField).toHaveValue('test')
            const searchIcon = page.getByRole('banner').locator('form i.fa-search')
            await expect(searchIcon).toBeVisible()
        })
    })
})
