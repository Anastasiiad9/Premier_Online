import { test } from "@playwright/test";
import { HomePage } from "../pages/homePage";
import { RegistrationPage } from "../pages/RegistrationPage";
// const expectedErrors = [
//     'Please enter your first name.',
//     'Your first name has invalid characters (The first name must contain alphabatic characters only).',
//     'Please enter your last name.',
//     'Your last name has invalid characters (The last name must contain alphabatic characters only).',
//     'Please enter a password.',
//     'Your password must be at least 8 characters long.',
// ];
// const expectedErrorFirstName = [
//     'Please enter your email address.',
//     'Please enter your last name.',
//     'Your last name has invalid characters (The last name must contain alphabatic characters only).',
//     'Please enter a password.',
//     'Your password must be at least 8 characters long.',
//     'reCAPTCHA verification failed.'
// ];
// const expectedErrorLastName = [
//     'Please enter your email address.',
//     'Please enter your first name.',
//     'Your first name has invalid characters (The first name must contain alphabatic characters only).',
//     'A minimum of 2 characters is required for your last name.',
//     'Please enter a password.',
//     'Your password must be at least 8 characters long.'
// ];
// const expectedErrorPassword = [
//     'Please enter your email address.',
//     'Please enter your first name.',
//     'Your first name has invalid characters (The first name must contain alphabatic characters only).',
//     'Please enter your last name.',
//     'Your last name has invalid characters (The last name must contain alphabatic characters only).',
//     'Please repeat the password.',
//     'reCAPTCHA verification failed.'
// ];
// test.describe('Check elements on registration page', () => {
//     let homePage: HomePage;
//     let regPage: RegistrationPage;
//     test.beforeEach(async ({ page }) => {
//         homePage = new HomePage(page);
//         regPage = new RegistrationPage(page);
//         await homePage.openSite();
//         await regPage.clickRegisterButton();
//     })
//     test('Check registration page URL', async ({ page }) => {
//         await regPage.checkURL();
//     })
//     test('Check positive registration flow', async ({ page }) => {
//         await test.step('Check Email field', async () => {
//             await regPage.checkEmailField();
//         })
//         await test.step('Check FirstName field', async () => {
//             await regPage.checkFirstNameField();
//         })
//         await test.step('Check LastName field', async () => {
//             await regPage.checkLastNameField();
//         })
//         await test.step('Check Password field', async () => {
//             await regPage.checkPasswordField();
//         })
//         await test.step('Check RepeatPassword field', async () => {
//             await regPage.checkRepeatPasswordField();
//         })
//         await test.step('Fill registration form and click Continue button', async () => {
//             await regPage.register('test@example.com', 'John', 'Doe', 'password123', 'password123');
//         })
//     });
//     test('Check validation when all fields are empty', async () => {
//         await regPage.clickContinueButton();
//         await regPage.checkValidationErrors(expectedErrors);
//     });
//     test('Check validation when filled only Email field', async () => {
//         await regPage.emailField.fill('test@example.com');
//         await regPage.clickContinueButton();
//         await regPage.checkValidationErrors(expectedErrors);
//     });
//     test('Check validation when filled only FirstName field', async () => {
//         await regPage.firstNameField.fill('John');
//         await regPage.clickContinueButton();
//         await regPage.checkValidationErrorFirstName(expectedErrorFirstName);
//     });
//     test ('Check validation when filled only LastName field', async () => {
//         await regPage.lastNameField.fill('Doe');
//         await regPage.clickContinueButton();
//         await regPage.checkValidationErrors(expectedErrorLastName);
//     });
//     test('Check validation when filled only Password field', async () => {
//         await regPage.passwordField.fill('password123');
//         await regPage.clickContinueButton();
//         await regPage.checkValidationErrors(expectedErrorPassword);
//     });
// })

interface UserData {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    repeatPassword: string;
}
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
    'Your password must be at least 8 characters long.'
    //'reCAPTCHA verification failed.',
];
const EXPECTED_ERRORS_FN = [
    'Please enter your email address.',
    'Please enter your last name.',
    'Your last name has invalid characters (The last name must contain alphabatic characters only).',
    'Please enter a password.',
    'Your password must be at least 8 characters long.'
    //'reCAPTCHA verification failed.'
];
const EXPECTED_ERRORS_LN = [
    'Please enter your email address.',
    'Please enter your first name.',
    'Your first name has invalid characters (The first name must contain alphabatic characters only).',
    'A minimum of 2 characters is required for your last name.',
    'Please enter a password.',
    'Your password must be at least 8 characters long.',
    //'Your passwords don\'t match.',
    'reCAPTCHA verification failed.'
];
const EXPECTED_ERRORS_PW = [
    'Please enter your email address.',
    'Please enter your first name.',
    'Your first name has invalid characters (The first name must contain alphabatic characters only).',
    'Please enter your last name.',
    'Your last name has invalid characters (The last name must contain alphabatic characters only).',
    'Please repeat the password.'
    //'Your password must be at least 8 characters long.',
    //'reCAPTCHA verification failed.'
]
const EXPECTED_ERRORS_RPW = [
    'Please enter your email address.',
    'Please enter your first name.',
    'Your first name has invalid characters (The first name must contain alphabatic characters only).',
    'Please enter your last name.',
    'Your last name has invalid characters (The last name must contain alphabatic characters only).',
    'Please enter a password.',
    'Your password must be at least 8 characters long.',
    'Your passwords don\'t match.',
    'reCAPTCHA verification failed.'
]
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
    onlyFirstNameFilled: 'Check for an error when only the First Name field is filled',
    onlyLastNameField: 'Check for an error when only the Last Name field is filled',
    onlyPasswordField: 'Check for an error when only the Password field is filled',
    onlyRepeatPasswordField: 'Check for an error when only the RepeatPassword field is filled'
} as const;

test.describe('Check elements on registration page', () => {
    let homePage: HomePage;
    let regPage: RegistrationPage;
    let user: UserData;
    test.beforeEach(async ({ page }) => {
        user = generateUser(); // новые данные для каждого теста
        homePage = new HomePage(page);
        regPage = new RegistrationPage(page);
        await homePage.openSite();
        await regPage.clickRegisterButton();
    });
    test(TEST_NAMES.url, async () => {
        await regPage.checkURL();
    });
    test(TEST_NAMES.positiveFlow, async ({ }, testInfo) => {
        await test.step(STEP_NAMES.email, async () => {
            await regPage.checkEmailField();
        });

        await test.step(STEP_NAMES.firstName, async () => {
            await regPage.checkFirstNameField();
        });
        await test.step(STEP_NAMES.lastName, async () => {
            await regPage.checkLastNameField();
        });
        await test.step(STEP_NAMES.password, async () => {
            await regPage.checkPasswordField();
        });
        await test.step(STEP_NAMES.repeatPassword, async () => {
            await regPage.checkRepeatPasswordField();
        });
        await test.step(STEP_NAMES.fillForm, async () => {

            // Данные пользователя попадут в HTML-отчёт Playwright

            await testInfo.attach('user-data', {
                body: JSON.stringify(user, null, 2),
                contentType: 'application/json',
            });
            await test.step(STEP_NAMES.fillForm, async () => {
                console.log(
                    `Registering user: email=${user.email}, firstName=${user.firstName}, lastName=${user.lastName}, password=${user.password}, repeatPassword=${user.repeatPassword}`,
                );
                await regPage.register(
                    user.email,
                    user.firstName,
                    user.lastName,
                    user.password,
                    user.repeatPassword,
                );
                console.log('Registration form submitted');
            });
        });
    });
    test(TEST_NAMES.emptyFields, async () => {
        await regPage.clickContinueButton();
        await regPage.checkValidationErrors(EXPECTED_ERRORS);
    });
    test(TEST_NAMES.onlyFirstNameFilled, async () => {
        await regPage.checkFirstNameField();
        await regPage.fillFirstName(user.firstName);
        await regPage.clickContinueButton();
        await regPage.checkValidationErrorFirstName(EXPECTED_ERRORS_FN);
    });
    test(TEST_NAMES.onlyLastNameField, async () => {
        await regPage.checkLastNameField();
        await regPage.fillLastName(user.lastName);
        await regPage.clickContinueButton();
        await regPage.checkValidationErrorLastName(EXPECTED_ERRORS_LN);
    });
    test(TEST_NAMES.onlyPasswordField, async () => {
        await regPage.checkPasswordField();
        await regPage.fillPassword(user.password);
        await regPage.clickContinueButton();
        await regPage.checkValidationErrorPassword(EXPECTED_ERRORS_PW);
    });
    test(TEST_NAMES.onlyRepeatPasswordField, async () => {
        await regPage.checkRepeatPasswordField();
        await regPage.fillRepeatPassword(user.repeatPassword);
        await regPage.clickContinueButton();
        await regPage.checkValidationErrorRepeatPassword(EXPECTED_ERRORS_RPW);
    });
});
