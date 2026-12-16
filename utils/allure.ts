import { test } from "@playwright/test";
import { ContentType, Severity } from "allure-js-commons";

export { Severity };

// Метаданные Allure, которые можно задать на уровне describe или отдельного теста
export interface AllureMeta {
    epic?: string;
    feature?: string;
    story?: string;
    severity?: Severity;
    owner?: string;
    description?: string;
    tags?: string[];
}

type TestDetails = {
    tag?: string[];
    annotation?: { type: string; description: string }[];
};

/**
 * Превращает метаданные Allure в нативные details Playwright (tag + annotation).
 * allure-playwright читает эти аннотации и показывает их как Epic/Feature/Story/Severity/Owner/Description/Tags.
 * Теги также работают с фильтром: npx playwright test --grep @smoke
 *
 * test.describe('Suite', allureMeta({ epic: 'Web', feature: 'Registration' }), () => { ... })
 * test('Case', allureMeta({ story: 'Validation', severity: Severity.CRITICAL }), async ({ page }) => { ... })
 */
export function allureMeta(meta: AllureMeta): TestDetails {
    const { tags, description, ...labels } = meta;
    // allure-playwright распознаёт метки по типу аннотации "allure.label.<name>"
    const annotation = Object.entries(labels)
        .filter(([, value]) => value !== undefined && value !== "")
        .map(([name, value]) => ({ type: `allure.label.${name}`, description: String(value) }));
    if (description) {
        annotation.push({ type: "description", description });
    }
    return {
        tag: tags?.map((t) => (t.startsWith("@") ? t : `@${t}`)),
        annotation,
    };
}

// ---------- Вложения ----------
// testInfo.attach попадает и в Allure, и в HTML-отчёт Playwright

export async function attachJson(name: string, data: unknown): Promise<void> {
    await test.info().attach(name, {
        body: JSON.stringify(data, null, 2),
        contentType: ContentType.JSON,
    });
}

export async function attachText(name: string, text: string): Promise<void> {
    await test.info().attach(name, { body: text, contentType: ContentType.TEXT });
}

export async function attachFile(name: string, path: string, contentType?: string): Promise<void> {
    await test.info().attach(name, { path, contentType });
}
