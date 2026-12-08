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
        this.emailField = page.locator('#email').first();
        this.firstNameField = page.locator('#first_name').first();
        this.lastNameField = page.locator('#last_name').first();
        this.passwordField = page.locator('#password');
        this.repeatPasswordField = page.locator('#password_repeat');
        this.continueButton = page.locator('button.uk-button-large.uk-width-1-1');
        this.validationErrors = page.locator('[uk-alert]');
        this.validationErrorFirstName = page.locator('.uk-alert-danger.uk-width-1-1.uk-alert');
    }
    async clickRegisterButton() {
        await this.header.buttonCreateAccount.click();

    }
    async checkURL() {
        await expect(this.page).toHaveURL('https://www.premieronline.com/action/register');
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
    async checkValidationErrors(expectedErrors: string[]): Promise<void> {
        for (const message of expectedErrors) {
            await expect(this.validationErrors.filter({ hasText: message })).toBeVisible();
        }
    }
    async checkValidationErrorFirstName(expectedErrorFirstName: string[]): Promise<void> {
        for (const message of expectedErrorFirstName) {
            await expect(this.validationErrorFirstName.filter({ hasText: message })).toBeVisible();
        }
    }
    async checkValidationErrorLastName(expectedErrorLastName: string[]): Promise<void> {
        for (const message of expectedErrorLastName) {
            await expect(this.validationErrorFirstName.filter({ hasText: message })).toBeVisible();
        }
    }
    async checkValidationErrorPassword(expectedErrorPassword: string[]): Promise<void> {
        for (const message of expectedErrorPassword) {
            await expect(this.validationErrorFirstName.filter({ hasText: message })).toBeVisible();
        }
    }
    async checkValidationErrorRepeatPassword(expectedErrorRepeatPassword: string[]): Promise<void> {
        for (const message of expectedErrorRepeatPassword) {
            await expect(this.validationErrorFirstName.filter({ hasText: message })).toBeVisible();
        }
    }
}