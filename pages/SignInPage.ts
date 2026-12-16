import { expect, Locator, Page} from "@playwright/test";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { RegistrationPage } from "./RegistrationPage";
export class SignInPage {
readonly page: Page;
readonly header: Header;
readonly footer: Footer;
readonly signInEmailField: Locator;
readonly signInPasswordField: Locator;
readonly signInButton: Locator;
readonly forgotPasswordLink: Locator;
readonly createAccountButton: Locator;
readonly registerAsAGuestbutton: Locator;
readonly registrationPage: RegistrationPage;

constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);
    this.footer = new Footer(page);
    this.signInEmailField = page.getByRole('main').getByPlaceholder('Email address');
    this.signInPasswordField = page.getByRole('main').getByPlaceholder('Password', { exact: true });
    this.signInButton = page.getByRole('main').getByRole('button', { name: 'Sign in', exact: true });
    this.forgotPasswordLink = page.getByRole('main').getByRole('link', { name: 'Forgot your password?' })
    this.createAccountButton = page.getByRole('main').getByRole('link', { name: 'Create Account', exact: true })
    this.registerAsAGuestbutton = page.getByRole('main').getByRole('link', { name: 'Register as a Guest' })
    this.registrationPage = new RegistrationPage(page);
}
async login(email: string, password: string) {
    await this.signInEmailField.fill(email);
    await expect(this.signInEmailField).toHaveValue(email);
    await this.signInPasswordField.fill(password);
    await expect(this.signInPasswordField).toHaveValue(password);
    await this.signInButton.click();
}
async checkSignInEmailField() {
    await expect(this.signInEmailField).toBeVisible();
    await expect(this.signInEmailField).toBeEnabled();
    await this.signInEmailField.fill('pollyh185678@gmail.com');
}
async checkSignInPasswordField() {
    await expect(this.signInPasswordField).toBeVisible();
    await expect(this.signInPasswordField).toBeEnabled();
    await this.signInPasswordField.fill('123qweasD');
    await expect(this.signInPasswordField).toHaveAttribute('type', 'password');
}
async checkSignInButton() {
    await expect(this.signInButton).toBeVisible();
    await expect(this.signInButton).toBeEnabled();
}
async checkForgotPasswordLink() {
    await expect(this.forgotPasswordLink).toBeVisible();
    await expect(this.forgotPasswordLink).toHaveAttribute('href', '/action/forgot-password');
}
async checkCreateAccountButton() {
    await expect(this.createAccountButton).toBeVisible();
    await expect(this.createAccountButton).toHaveAttribute('href', '/action/register');
}
async checkRegisterAsAGuestButton() {
    await expect(this.registerAsAGuestbutton).toBeVisible();
    await expect(this.registerAsAGuestbutton).toHaveAttribute('href', '/guest-add-create');    
}
}