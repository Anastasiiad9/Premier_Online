import { test } from "../utils/fixtures";
import { allureMeta, Severity } from "../utils/allure";
import { HomePage } from "../pages/HomePage";
import { Header } from "../pages/components/Header";
test.describe('Check elements on home page', allureMeta({
    epic: 'Premier Online Web',
    feature: 'Home page',
    owner: 'Anastasiia',
    tags: ['home', 'ui'],
}), () => {
    let homePage: HomePage;
    let header: Header;
    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        header = new Header(page);
        await homePage.openSite();
    })
    test('Check home page URL and title', allureMeta({
        story: 'Home page loading',
        severity: Severity.BLOCKER,
        description: 'Open the home page and check its URL and title.',
        tags: ['smoke'],
    }), async ({ page }) => {
        await test.step('Check home page URL', async () => {
            await homePage.checkURL();
        })
        await test.step('Check home page title', async () => {
            await homePage.checkTitle();
        })
    })
    test('Check header elements on home page', allureMeta({
        story: 'Header',
        severity: Severity.CRITICAL,
        description: 'Check the header logo, navigation links, Sign In and Create Account buttons, and the search field.',
    }), async ({ page }) => {
        await test.step('Check logo link', async () => {
            await header.checkLogoLink();
        })
        if (header.isDesktopNav()) {
            await test.step('Check event link', async () => {
                await header.checkEventLink();
            })
            await test.step('Check ratings link', async () => {
                await header.checkRatingsLink();
            })
            await test.step('Check help link', async () => {
                await header.checkHelpLink();
            })
            await test.step('Check AR link', async () => {
                await header.checkArLink();
            })
            await test.step('Check button Sign In', async () => {
                await header.checkButtonSignIn();
            })
            await test.step('Check button Create Account', async () => {
                await header.checkButtonCreateAccount();
            })
        }
        if (header.isSearchFieldShown()) {
            await test.step('Check search field', async () => {
                await header.checkSearchField();
            })
            await test.step('Check search icon', async () => {
                await header.checkSearchIcon();
            })
        } else {
            await test.step('Check compact header (Search / Menu buttons)', async () => {
                await header.checkCompactHeader();
            })
        }
    })
})