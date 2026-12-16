import { expect, Page, Locator } from "@playwright/test";

/**
 * Хедер сайта (<header> → role="banner").
 * Адаптивность (Tailwind):
 *  - < 1024px (lg): меню и кнопки Sign in / Create Account скрыты, вместо них бургер "Menu"
 *  - < 1280px (xl): поле поиска скрыто, вместо него кнопка "Search" с лупой
 */
export class Header {
    static readonly LG = 1024;
    static readonly XL = 1280;

    readonly page: Page;
    readonly root: Locator;
    readonly logoLink: Locator;
    readonly navItems: Locator;
    readonly eventlink: Locator;
    readonly ratingskink: Locator;
    readonly helplink: Locator;
    readonly arlink: Locator;
    readonly buttonSignIn: Locator;
    readonly buttonCreateAccount: Locator;
    readonly sighnLink: Locator;
    readonly createAccountlink: Locator;
    readonly searchField: Locator;
    readonly searchIcon: Locator;
    readonly searchButton: Locator;
    readonly menuButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.root = page.getByRole('banner');
        this.logoLink = this.root.getByRole('link', { name: 'Premier Online' });
        this.navItems = this.root.getByRole('listitem');
        this.eventlink = this.navItems.getByRole('link', { name: 'Events', exact: true });
        this.ratingskink = this.navItems.getByRole('link', { name: 'Ratings', exact: true });
        // Help и عربى теперь <li> без ссылки (обрабатываются по клику)
        this.helplink = this.navItems.filter({ hasText: /^Help$/ });
        this.arlink = this.navItems.filter({ hasText: 'عربى' });
        this.buttonSignIn = this.root.getByRole('button', { name: 'Sign in', exact: true });
        this.buttonCreateAccount = this.root.getByRole('button', { name: 'Create Account', exact: true });
        // кнопка лежит внутри <a>, href проверяем у ссылки-обёртки
        this.sighnLink = this.root.getByRole('link', { name: 'Sign in', exact: true });
        this.createAccountlink = this.root.getByRole('link', { name: 'Create Account', exact: true });
        this.searchField = this.root.getByPlaceholder('Search by Event Name or Organiser');
        // иконка без роли и текста: ищем форму, в которой лежит поле поиска
        this.searchIcon = this.root.locator('form')
            .filter({ has: page.getByPlaceholder('Search by Event Name or Organiser') })
            .locator('.fa-search');
        this.searchButton = this.root.getByRole('button', { name: 'Search', exact: true });
        this.menuButton = this.root.getByRole('button', { name: 'Menu', exact: true });
    }

    private width(): number {
        return this.page.viewportSize()?.width ?? 0;
    }
    /** Видны ли меню и кнопки входа/регистрации (>= 1024px) */
    isDesktopNav(): boolean {
        return this.width() >= Header.LG;
    }
    /** Видно ли поле поиска в хедере (>= 1280px) */
    isSearchFieldShown(): boolean {
        return this.width() >= Header.XL;
    }

    async checkLogoLink() {
        await expect(this.logoLink).toBeVisible();
        await expect(this.logoLink).toHaveAttribute('href', '/');
    }
    async checkEventLink() {
        await expect(this.eventlink).toBeVisible();
        await expect(this.eventlink).toHaveAttribute('href', '/calendar');
    }
    async checkRatingsLink() {
        await expect(this.ratingskink).toBeVisible();
        await expect(this.ratingskink).toHaveAttribute('href', '/event-ratings');
    }
    async checkHelpLink() {
        await expect(this.helplink).toBeVisible();
    }
    async checkArLink() {
        await expect(this.arlink).toBeVisible();
    }
    async checkButtonSignIn() {
        await expect(this.buttonSignIn).toBeVisible();
        await expect(this.buttonSignIn).toBeEnabled();
        await expect(this.sighnLink).toHaveAttribute('href', '/action/dologin');
    }
    async checkButtonCreateAccount() {
        await expect(this.buttonCreateAccount).toBeVisible();
        await expect(this.buttonCreateAccount).toBeEnabled();
        await expect(this.createAccountlink).toHaveAttribute('href', '/action/register');
    }
    async checkSearchField() {
        await expect(this.searchField).toBeVisible();
        await expect(this.searchField).toBeEnabled();
        await this.searchField.fill('test');
        await expect(this.searchField).toHaveValue('test');
    }
    async checkSearchIcon() {
        await expect(this.searchIcon).toBeVisible();
    }
    /** Для узких экранов: вместо меню и поиска — кнопки "Menu" и "Search" */
    async checkCompactHeader() {
        await expect(this.searchButton).toBeVisible();
        if (!this.isDesktopNav()) {
            await expect(this.menuButton).toBeVisible();
        }
    }
}
