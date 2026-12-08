import { expect, Locator, Page } from "@playwright/test";
import { Logger } from "./logger";
export class Actions {
    private readonly logger: Logger;
    constructor(private readonly page: Page, context: string) {
        this.logger = new Logger(context);
    }
    // ---------- Действия ----------
    async click(locator: Locator, name: string) {
        await this.logger.step(`Click "${name}"`, async () => {
            await this.expectVisible(locator, name)
            await this.expectEnabled(locator, name)
            await locator.click();
        });
    }
    async fill(locator: Locator, value: string, name: string, sensitive = false) {
        const shown = sensitive ? '***' : value;
        await this.logger.step(`Fill "${name}" with "${shown}"`, async () => {
            await this.expectVisible(locator, name);
            await this.expectEnabled(locator, name);
            await locator.fill(value);
            await expect(locator).toHaveValue(value);
        });
    }
    async goto(url: string) {
        await this.logger.step(`Open ${url}`, async () => {
            await this.page.goto(url);
        });
    }

    // ---------- Проверки ----------
    async expectVisible(locator: Locator, name: string) {
        await this.logger.step(`Check "${name}" is visible`, async () => {
            await expect(locator).toBeVisible();
        });
    }
    async expectEnabled(locator: Locator, name: string) {
        await this.logger.step(`Check "${name}" is enabled`, async () => {
            await expect(locator).toBeEnabled();
        });
    }
    async expectAttribute(locator: Locator, attr: string, value: string, name: string) {
        await this.logger.step(`Check "${name}" has ${attr}="${value}"`, async () => {
            await expect(locator).toHaveAttribute(attr, value);
        });
    }
    async expectText(locator: Locator, text: string | RegExp, name: string) {
        await this.logger.step(`Check "${name}" has text "${text}"`, async () => {
            await expect(locator).toHaveText(text);
        });
    }
    async expectUrl(url: string | RegExp) {
        await this.logger.step(`Check URL is ${url}`, async () => {
            await expect(this.page).toHaveURL(url);
        });
    }
    // Проверка, что в списке элементов видны все ожидаемые сообщения
    async expectMessagesVisible(locator: Locator, messages: string[]) {
        for (const message of messages) {
            await this.logger.step(`Check message "${message}" is visible`, async () => {
                await expect(locator.filter({ hasText: message })).toBeVisible();
            });
        }
    }
    // Комбо: поле видно и доступно (+ опционально type)
    async expectFieldReady(locator: Locator, name: string, type?: string) {
        await this.expectVisible(locator, name);
        await this.expectEnabled(locator, name);
        if (type) {
            await this.expectAttribute(locator, 'type', type, name);
        }
    }
}