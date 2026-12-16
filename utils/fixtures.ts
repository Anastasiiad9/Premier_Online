import { test as base, expect } from "@playwright/test";
import { attachJson, attachText } from "./allure";

type Fixtures = {
    failureDiagnostics: void;
};

/**
 * Базовый test проекта. Авто-фикстура собирает логи браузера во время теста
 * и при падении прикладывает их к отчёту (Allure + HTML) вместе с контекстом страницы.
 * Скриншот, видео и трейс прикладываются самим Playwright (см. playwright.config.ts).
 */
export const test = base.extend<Fixtures>({
    failureDiagnostics: [
        async ({ page }, use, testInfo) => {
            const logs: string[] = [];
            const log = (line: string) => logs.push(`[${new Date().toISOString()}] ${line}`);

            page.on("console", (msg) => log(`[console.${msg.type()}] ${msg.text()}`));
            page.on("pageerror", (err) => log(`[pageerror] ${err.message}`));
            page.on("requestfailed", (req) =>
                log(`[requestfailed] ${req.method()} ${req.url()} - ${req.failure()?.errorText ?? "unknown"}`),
            );

            await use();

            if (testInfo.status !== testInfo.expectedStatus) {
                await attachText("browser-logs.txt", logs.length ? logs.join("\n") : "No browser console messages");
                await attachJson("failure-context.json", {
                    url: page.isClosed() ? null : page.url(),
                    title: page.isClosed() ? null : await page.title().catch(() => null),
                    project: testInfo.project.name,
                    retry: testInfo.retry,
                    durationMs: testInfo.duration,
                    errors: testInfo.errors.map((e) => e.message),
                });
            }
        },
        { auto: true },
    ],
});

export { expect };
