import { expect, Page, Locator } from "@playwright/test";
export class Footer {
    readonly page: Page;
    readonly root: Locator;
    readonly privacyPolicyLink: Locator;
    readonly cookiesLink: Locator;
    readonly termsConditionsLink: Locator;
    readonly termsOfUselink: Locator;
    readonly createEventLink: Locator;
    readonly contactUsLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.root = page.getByRole('contentinfo');
        this.privacyPolicyLink = this.root.getByRole('link', { name: 'Privacy Policy', exact: true });
        this.cookiesLink = this.root.getByRole('link', { name: 'Cookies', exact: true });
        this.termsConditionsLink = this.root.getByRole('link', { name: 'Terms & Conditions', exact: true });
        this.termsOfUselink = this.root.getByRole('link', { name: 'Terms of Use', exact: true });
        this.createEventLink = this.root.getByRole('link', { name: 'Create Event', exact: true });
        // Contact Us теперь кнопка (открывает форму), а не ссылка на /help
        this.contactUsLink = this.root.getByRole('button', { name: 'Contact Us', exact: true });
    }
    async checkPrivacyPolicyLink() {
        await expect(this.privacyPolicyLink).toBeVisible();
        await expect(this.privacyPolicyLink).toHaveAttribute('href', '/legal/privacy');
    }
    async checkCookiesLink() {
        await expect(this.cookiesLink).toBeVisible();
        await expect(this.cookiesLink).toHaveAttribute('href', '/legal/cookies');
    }
    async checkTermsConditionsLink() {
        await expect(this.termsConditionsLink).toBeVisible();
        await expect(this.termsConditionsLink).toHaveAttribute('href', '/legal/terms-participant');
    }
    async checkTermsOfServiceLink() {
        await expect(this.termsOfUselink).toBeVisible();
        await expect(this.termsOfUselink).toHaveAttribute('href', '/legal/terms-of-service');
    }
    async checkCreateEventLink() {
        await expect(this.createEventLink).toBeVisible();
        await expect(this.createEventLink).toHaveAttribute('href', 'https://dash.premieronline.com/');
    }
    async checkContactUsLink() {
        await expect(this.contactUsLink).toBeVisible();
        await expect(this.contactUsLink).toBeEnabled();
    }
}
