// import { test } from "@playwright/test";
// import { HomePage } from "../pages/homePage";
// import { RegistrationPage } from "../pages/RegistrationPage";

// 1-й вариант!
// const VALID_USER = {
//     email: 'test@example.com',
//     firstName: 'John',
//     lastName: 'Doe',
//     password: 'password123',
//     repeatPassword: 'password123',
// } as const;

// const EXPECTED_ERRORS = [
//     'Please enter your first name.',
//     'Your first name has invalid characters (The first name must contain alphabatic characters only).',
//     'Please enter your last name.',
//     'Your last name has invalid characters (The last name must contain alphabatic characters only).',
//     'Please enter a password.',
//     'Your password must be at least 8 characters long.',
//     'reCAPTCHA verification failed.',
// ];

// const STEP_NAMES = {
//     email: 'Check Email field',
//     firstName: 'Check FirstName field',
//     lastName: 'Check LastName field',
//     password: 'Check Password field',
//     repeatPassword: 'Check RepeatPassword field',
//     fillForm: 'Fill registration form and click Continue button',
// } as const;

// const TEST_NAMES = {
//     url: 'Check registration page URL',
//     positiveFlow: 'Check positive registration flow',
//     emptyFields: 'Check validation when all fields are empty',
// } as const;

// test.describe('Check elements on registration page', () => {
//     let homePage: HomePage;
//     let regPage: RegistrationPage;

//     test.beforeEach(async ({ page }) => {
//         homePage = new HomePage(page);
//         regPage = new RegistrationPage(page);
//         await homePage.openSite();
//         await regPage.clickRegisterButton();
//     });

//     test(TEST_NAMES.url, async () => {
//         await regPage.checkURL();
//     });

//     test(TEST_NAMES.positiveFlow, async () => {
//         await test.step(STEP_NAMES.email, async () => {
//             await regPage.checkEmailField();
//         });
//         await test.step(STEP_NAMES.firstName, async () => {
//             await regPage.checkFirstNameField();
//         });
//         await test.step(STEP_NAMES.lastName, async () => {
//             await regPage.checkLastNameField();
//         });
//         await test.step(STEP_NAMES.password, async () => {
//             await regPage.checkPasswordField();
//         });
//         await test.step(STEP_NAMES.repeatPassword, async () => {
//             await regPage.checkRepeatPasswordField();
//         });
//         await test.step(STEP_NAMES.fillForm, async () => {
//             await regPage.register(
//                 VALID_USER.email,
//                 VALID_USER.firstName,
//                 VALID_USER.lastName,
//                 VALID_USER.password,
//                 VALID_USER.repeatPassword,
//             );
//         });
//     });

//     test(TEST_NAMES.emptyFields, async () => {
//         await regPage.clickContinueButton();
//         await regPage.checkValidationErrors(EXPECTED_ERRORS);
//     });
// });

// export interface UserData {
//     email: string;
//     firstName: string;
//     lastName: string;
//     password: string;
//     repeatPassword: string;
// }

// // Только латинские буквы, без апострофов и дефисов, чтобы пройти валидацию формы
// const FIRST_NAMES = [
//     'James', 'Michael', 'Robert', 'David', 'Daniel', 'Andrew', 'Thomas', 'Oliver',
//     'Henry', 'Samuel', 'Alexander', 'Benjamin', 'Nathan', 'Lucas', 'Adrian',
//     'Emma', 'Olivia', 'Sophia', 'Isabella', 'Charlotte', 'Amelia', 'Grace',
//     'Hannah', 'Natalie', 'Victoria', 'Eleanor', 'Julia', 'Rachel', 'Claire', 'Laura',
// ];

// const LAST_NAMES = [
//     'Smith', 'Johnson', 'Williams', 'Brown', 'Taylor', 'Anderson', 'Thompson',
//     'Walker', 'Harris', 'Clark', 'Lewis', 'Robinson', 'Hall', 'Young', 'Allen',
//     'Wright', 'Scott', 'Turner', 'Parker', 'Collins', 'Murphy', 'Bailey',
//     'Cooper', 'Richardson', 'Foster', 'Hayes', 'Brooks', 'Morgan', 'Bennett', 'Reed',
// ];

// const LETTERS_LOWER = 'abcdefghijklmnopqrstuvwxyz';
// const LETTERS_UPPER = LETTERS_LOWER.toUpperCase();
// const DIGITS = '0123456789';

// const randomInt = (min: number, max: number): number =>
//     Math.floor(Math.random() * (max - min + 1)) + min;

// const randomItem = <T>(items: readonly T[]): T =>
//     items[randomInt(0, items.length - 1)];

// const randomString = (length: number, chars: string): string =>
//     Array.from({ length }, () => chars[randomInt(0, chars.length - 1)]).join('');

// // Пароль с заглавной, строчными и цифрами, минимум 8 символов
// const randomPassword = (length = 12): string =>
//     randomString(1, LETTERS_UPPER) +
//     randomString(length - 3, LETTERS_LOWER) +
//     randomString(2, DIGITS);

// // Email строится из имени: james.smith_k3x9ab@example.com
// const buildEmail = (firstName: string, lastName: string): string =>
//     `${firstName}.${lastName}_${randomString(6, LETTERS_LOWER + DIGITS)}@example.com`.toLowerCase();

// export function generateUser(overrides: Partial<UserData> = {}): UserData {
//     const firstName = randomItem(FIRST_NAMES);
//     const lastName = randomItem(LAST_NAMES);
//     const password = randomPassword();

//     return {
//         email: buildEmail(firstName, lastName),
//         firstName,
//         lastName,
//         password,
//         repeatPassword: password, // всегда совпадает с password
//         ...overrides,
//     };
// }




import { test } from "@playwright/test";

import { HomePage } from "../pages/homePage";

import { RegistrationPage } from "../pages/RegistrationPage";

interface UserData {

    email: string;

    firstName: string;

    lastName: string;

    password: string;

    repeatPassword: string;

}

// Только латинские буквы, без апострофов и дефисов, чтобы пройти валидацию формы

const FIRST_NAMES = [

    'James', 'Michael', 'Robert', 'David', 'Daniel', 'Andrew', 'Thomas', 'Oliver',

    'Henry', 'Samuel', 'Alexander', 'Benjamin', 'Nathan', 'Lucas', 'Adrian',

    'Emma', 'Olivia', 'Sophia', 'Isabella', 'Charlotte', 'Amelia', 'Grace',

    'Hannah', 'Natalie', 'Victoria', 'Eleanor', 'Julia', 'Rachel', 'Claire', 'Laura',

];

const LAST_NAMES = [

    'Smith', 'Johnson', 'Williams', 'Brown', 'Taylor', 'Anderson', 'Thompson',

    'Walker', 'Harris', 'Clark', 'Lewis', 'Robinson', 'Hall', 'Young', 'Allen',

    'Wright', 'Scott', 'Turner', 'Parker', 'Collins', 'Murphy', 'Bailey',

    'Cooper', 'Richardson', 'Foster', 'Hayes', 'Brooks', 'Morgan', 'Bennett', 'Reed',

];

const LETTERS_LOWER = 'abcdefghijklmnopqrstuvwxyz';

const LETTERS_UPPER = LETTERS_LOWER.toUpperCase();

const DIGITS = '0123456789';

const randomInt = (min: number, max: number): number =>

    Math.floor(Math.random() * (max - min + 1)) + min;

const randomItem = <T>(items: readonly T[]): T =>

    items[randomInt(0, items.length - 1)];

const randomString = (length: number, chars: string): string =>

    Array.from({ length }, () => chars[randomInt(0, chars.length - 1)]).join('');

// Пароль с заглавной, строчными и цифрами, минимум 8 символов

const randomPassword = (length = 12): string =>

    randomString(1, LETTERS_UPPER) +

    randomString(length - 3, LETTERS_LOWER) +

    randomString(2, DIGITS);

// Email строится из имени: james.smith_k3x9ab@example.com

const buildEmail = (firstName: string, lastName: string): string =>

    `${firstName}.${lastName}_${randomString(6, LETTERS_LOWER + DIGITS)}@example.com`.toLowerCase();

function generateUser(overrides: Partial<UserData> = {}): UserData {

    const firstName = randomItem(FIRST_NAMES);

    const lastName = randomItem(LAST_NAMES);

    const password = randomPassword();

    return {

        email: buildEmail(firstName, lastName),

        firstName,

        lastName,

        password,

        repeatPassword: password, // всегда совпадает с password

        ...overrides,

    };

}

const EXPECTED_ERRORS = [

    'Please enter your first name.',

    'Your first name has invalid characters (The first name must contain alphabatic characters only).',

    'Please enter your last name.',

    'Your last name has invalid characters (The last name must contain alphabatic characters only).',

    'Please enter a password.',

    'Your password must be at least 8 characters long.',

    'reCAPTCHA verification failed.',

];

const STEP_NAMES = {

    email: 'Check Email field',

    firstName: 'Check FirstName field',

    lastName: 'Check LastName field',

    password: 'Check Password field',

    repeatPassword: 'Check RepeatPassword field',

    fillForm: 'Fill registration form and click Continue button',

} as const;

const TEST_NAMES = {

    url: 'Check registration page URL',

    positiveFlow: 'Check positive registration flow',

    emptyFields: 'Check validation when all fields are empty',

} as const;

