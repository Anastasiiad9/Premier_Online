import { expect, Locator, Page } from "@playwright/test";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Actions } from "../utils/actions";
export class RegistrationPage {
    readonly page: Page;
    readonly header: Header;
    readonly footer: Footer;
    private readonly actions: Actions;
    readonly emailField: Locator;
    readonly firstNameField: Locator;
    readonly lastNameField: Locator;
    readonly passwordField: Locator;
    readonly repeatPasswordField: Locator;
    readonly continueButton: Locator;
    readonly validationErrors: Locator;
    readonly validationErrorFirstName: Locator;


    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);
        this.footer = new Footer(page);
        this.actions = new Actions(page, 'RegistrationPage');
        this.emailField = page.getByRole('main').locator('input[name="email"]');
        this.firstNameField = page.getByRole('main').getByPlaceholder('First Name', { exact: true });
        this.lastNameField = page.getByRole('main').getByPlaceholder('Last Name', { exact: true });
        this.passwordField = page.getByRole('main').locator('input[name="password"]');
        this.repeatPasswordField = page.getByRole('main').getByPlaceholder('Repeat Password', { exact: true });
        this.continueButton = page.getByRole('main').getByRole('button', { name: 'Continue', exact: true });
        // Ошибки валидации — <p> сразу под каждым полем формы (клиентская валидация)
        this.validationErrors = page.getByRole('main').locator('form input + p');
        this.validationErrorFirstName = this.validationErrors;
    }
    async clickRegisterButton() {
        await this.header.buttonCreateAccount.click();

    }
    async checkURL() {
        await expect(this.page).toHaveURL('/action/register');
    }
    async checkEmailField() {
        await expect(this.emailField).toBeVisible();
        await expect(this.emailField).toBeEnabled();
    }
    async checkFirstNameField() {
        await expect(this.firstNameField).toBeVisible();
        await expect(this.firstNameField).toBeEnabled();
    }
    async checkLastNameField() {
        await expect(this.lastNameField).toBeVisible();
        await expect(this.lastNameField).toBeEnabled();
    }
    async checkPasswordField() {
        await expect(this.passwordField).toBeVisible();
        await expect(this.passwordField).toBeEnabled();
        await expect(this.passwordField).toHaveAttribute('type', 'password');
    }
    async checkRepeatPasswordField() {
        await expect(this.repeatPasswordField).toBeVisible();
        await expect(this.repeatPasswordField).toBeEnabled();
        await expect(this.repeatPasswordField).toHaveAttribute('type', 'password');
    }
    async register(email: string, firstName: string, lastName: string, password: string, repeatPassword: string) {
        // await this.emailField.fill(email);
        // await expect(this.emailField).toHaveValue(email);
        // await this.firstNameField.fill(firstName);
        // await expect(this.firstNameField).toHaveValue(firstName);
        // await this.lastNameField.fill(lastName);
        // await expect(this.lastNameField).toHaveValue(lastName);
        // await this.passwordField.fill(password);
        // await expect(this.passwordField).toHaveValue(password);
        // await this.repeatPasswordField.fill(repeatPassword);
        // await expect(this.repeatPasswordField).toHaveValue(repeatPassword);
        // await this.continueButton.click()
        await this.actions.fill(this.emailField, email, 'Email');
        await this.actions.fill(this.firstNameField, firstName, 'First Name');
        await this.actions.fill(this.lastNameField, lastName, 'Last Name');
        await this.actions.fill(this.passwordField, password, 'Password', true);
        await this.actions.fill(this.repeatPasswordField, repeatPassword, 'Repeat Password', true);
        await this.actions.click(this.continueButton, 'Continue button');
    }
    async clickContinueButton(): Promise<void> {
        await this.actions.click(this.continueButton,'Continue button');
        // await this.continueButton.click();
    }
    async fillEmail(email: string): Promise<void> {
        await this.actions.fill(this.emailField, email, 'Email');
    }
    async fillFirstName(firstName: string): Promise<void> {
        await this.actions.fill(this.firstNameField, firstName, 'First Name');
    }
    async fillLastName(lastName: string): Promise<void> {
        await this.actions.fill(this.lastNameField, lastName, 'Last Name');
    }
    async fillPassword(password: string): Promise<void> {
        await this.actions.fill(this.passwordField, password, 'Password', true);
    }
    async fillRepeatPassword(repeatPassword: string): Promise<void> {
        await this.actions.fill(
            this.repeatPasswordField,
            repeatPassword,
            'Repeat Password',
            true
        );
    }
    /** Ошибка под конкретным полем */
    errorFor(field: Locator): Locator {
        return field.locator('xpath=following-sibling::p');
    }
    /** Проверяет, что показаны ровно эти ошибки и в этом порядке (сверху вниз по форме) */
    async checkValidationErrors(expectedErrors: string[]): Promise<void> {
        await expect(this.validationErrors).toHaveText(expectedErrors);
    }
    async checkValidationErrorFirstName(expectedErrorFirstName: string[]): Promise<void> {
        await this.checkValidationErrors(expectedErrorFirstName);
    }
    async checkValidationErrorLastName(expectedErrorLastName: string[]): Promise<void> {
        await this.checkValidationErrors(expectedErrorLastName);
    }
    async checkValidationErrorPassword(expectedErrorPassword: string[]): Promise<void> {
        await this.checkValidationErrors(expectedErrorPassword);
    }
    async checkValidationErrorRepeatPassword(expectedErrorRepeatPassword: string[]): Promise<void> {
        await this.checkValidationErrors(expectedErrorRepeatPassword);
    }
}