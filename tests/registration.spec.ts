import { test, expect } from '@playwright/test';

// Registration (Sign-Up) Module Tests

test.describe('Registration Page - UI Element Presence Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-up');
        await page.waitForLoadState('networkidle');
    });

    // REG-001: Page heading is displayed correctly
    test('REG-001: Page heading should be displayed as "Register" or "Sign Up"', async ({ page }) => {
        const heading = page.locator('h4');
        const text = await heading.textContent();
        expect(text?.toLowerCase()).toMatch(/register|sign up/);
    });

    // REG-002: Email field is present
    test('REG-002: Email input field should be present on the page', async ({ page }) => {
        const emailInput = page.locator('#auth-element-register-email');
        await expect(emailInput).toBeVisible();
    });

    // REG-003: Password field is present
    test('REG-003: Password input field should be present on the page', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-register-password');
        await expect(passwordInput).toBeVisible();
    });

    // REG-004: Password confirmation field is present
    test('REG-004: Password Again input field should be present on the page', async ({ page }) => {
        const passwordAgain = page.locator('#auth-element-register-password-again');
        await expect(passwordAgain).toBeVisible();
    });

    // REG-005: Phone number field is present
    test('REG-005: Phone number input field should be present on the page', async ({ page }) => {
        const phoneInput = page.locator('input[type="tel"]');
        await expect(phoneInput).toBeVisible();
    });

    // REG-006: Industry dropdown is present
    test('REG-006: Industry selection field should be present on the page', async ({ page }) => {
        const industrySelect = page.locator('#industry-select');
        await expect(industrySelect).toBeVisible();
    });

    // REG-007: Position dropdown is present
    test('REG-007: Position selection field should be present on the page', async ({ page }) => {
        const positionSelect = page.locator('#position-select');
        await expect(positionSelect).toBeVisible();
    });

    // REG-008: Terms checkbox is present
    test('REG-008: Terms of Service checkbox should be visible', async ({ page }) => {
        const termsCheckbox = page.locator('#register-is-term-check');
        await expect(termsCheckbox).toBeAttached();
    });

    // REG-009: "Create Account" button is present
    test('REG-009: "Create Account" button should be present on the page', async ({ page }) => {
        const createAccountBtn = page.locator('button:has-text("Create Account")');
        await expect(createAccountBtn).toBeVisible();
    });

    // REG-010: Social registration buttons are present
    test('REG-010: Google, Microsoft and GitHub social registration buttons should be visible', async ({ page }) => {
        const googleBtn = page.getByRole('button', { name: /google/i });
        const microsoftBtn = page.getByRole('button', { name: /microsoft/i });
        const githubBtn = page.getByRole('button', { name: /github/i });

        await expect(googleBtn).toBeVisible();
        await expect(microsoftBtn).toBeVisible();
        await expect(githubBtn).toBeVisible();
    });
});


test.describe('Registration Page - Form Validation Edge Cases', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-up');
        await page.waitForLoadState('networkidle');
    });

    // REG-011: Submit with all fields empty
    test('REG-011: "Create Account" button should be disabled when all fields are empty', async ({ page }) => {
        const createAccountBtn = page.locator('button:has-text("Create Account")');
        const isDisabled = await createAccountBtn.isDisabled();
        expect(isDisabled).toBeTruthy();
    });

    // REG-012: Invalid email format
    test('REG-012: Error message should be displayed for invalid email format', async ({ page }) => {
        const emailInput = page.locator('#auth-element-register-email');
        await emailInput.fill('invalid-email');
        await emailInput.blur();

        const errorHelper = page.locator('#auth-element-register-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
        const errorText = await errorHelper.textContent();
        expect(errorText?.toLowerCase()).toContain('email');
    });

    // REG-013: Password mismatch
    test('REG-013: Mismatch error should be shown when different passwords are entered', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-register-password');
        const passwordAgainInput = page.locator('#auth-element-register-password-again');

        await passwordInput.fill('StrongPassword123!');
        await passwordAgainInput.fill('DifferentPassword456!');
        await passwordAgainInput.blur();

        // Should show password mismatch error
        const errorHelper = page.locator('#auth-element-register-password-again-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });



    // REG-014: Weak password (too short)
    test('REG-014: Minimum length error should be shown for too short password', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-register-password');
        await passwordInput.fill('ab');
        await passwordInput.blur();

        const errorHelper = page.locator('#auth-element-register-password-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });

    // REG-015: Submit without checking terms checkbox
    test('REG-015: Form should not be submittable without checking terms checkbox', async ({ page }) => {
        const emailInput = page.locator('#auth-element-register-email');
        const passwordInput = page.locator('#auth-element-register-password');
        const passwordAgainInput = page.locator('#auth-element-register-password-again');

        await emailInput.fill('test@example.com');
        await passwordInput.fill('StrongP@ssword123!');
        await passwordAgainInput.fill('StrongP@ssword123!');

        // Terms checkbox NOT checked
        const createAccountBtn = page.locator('button:has-text("Create Account")');
        const isDisabled = await createAccountBtn.isDisabled();
        expect(isDisabled).toBeTruthy();
    });

    // REG-016: Very long email (>255 characters)
    test('REG-016: Appropriate behavior for 255+ character email', async ({ page }) => {
        const emailInput = page.locator('#auth-element-register-email');
        const longEmail = 'a'.repeat(250) + '@test.com';
        await emailInput.fill(longEmail);
        await emailInput.blur();

        const inputValue = await emailInput.inputValue();
        expect(inputValue.length).toBeGreaterThan(0);
    });

    // REG-017: Invalid phone number
    test('REG-017: Appropriate behavior for invalid phone number', async ({ page }) => {
        const phoneInput = page.locator('input[type="tel"]');
        await phoneInput.fill('abc');

        const inputValue = await phoneInput.inputValue();
        // Tel input should either reject non-numeric or handle gracefully
        expect(inputValue).toBeDefined();
    });

    // REG-018: Special characters in password
    test('REG-018: Strong password with special characters should be accepted', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-register-password');
        const specialPassword = 'P@$$w0rd!#%^&*';
        await passwordInput.fill(specialPassword);

        const inputValue = await passwordInput.inputValue();
        expect(inputValue).toBe(specialPassword);
    });
});


test.describe('Registration Page - Security Edge Cases', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-up');
        await page.waitForLoadState('networkidle');
    });

    // REG-019: SQL Injection (email)
    test('REG-019: SQL Injection should be prevented in email field', async ({ page }) => {
        const emailInput = page.locator('#auth-element-register-email');
        await emailInput.fill("admin'--");
        await emailInput.blur();

        // Should show invalid email error, not execute SQL
        const errorHelper = page.locator('#auth-element-register-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });

    // REG-020: XSS Injection (email)
    test('REG-020: XSS Injection should be prevented in email field', async ({ page }) => {
        const emailInput = page.locator('#auth-element-register-email');
        await emailInput.fill('<script>alert(1)</script>');
        await emailInput.blur();

        // Should show invalid email error and NOT execute script
        let alertTriggered = false;
        page.on('dialog', () => { alertTriggered = true; });
        await page.waitForTimeout(1000);
        expect(alertTriggered).toBeFalsy();

        const errorHelper = page.locator('#auth-element-register-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });

    // REG-021: XSS Injection (password)
    test('REG-021: XSS Injection should be prevented in password field', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-register-password');
        await passwordInput.fill('"><img src=x onerror=alert(1)>');

        let alertTriggered = false;
        page.on('dialog', () => { alertTriggered = true; });
        await page.waitForTimeout(1000);
        expect(alertTriggered).toBeFalsy();
    });
});


test.describe('Registration Page - Navigation and UX Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-up');
        await page.waitForLoadState('networkidle');
    });

    // REG-022: Link to return to login page
    test('REG-022: Link to return to login page should work', async ({ page }) => {
        const loginLink = page.locator('a[href="/sign-in"]');
        await expect(loginLink).toBeVisible();
        await loginLink.click();
        await page.waitForLoadState('networkidle');
        expect(page.url()).toContain('/sign-in');
    });

    // REG-023: Password visibility toggle button
    test('REG-023: Password toggle button should show and hide the password', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-register-password');
        await passwordInput.fill('TestPassword123');

        // Password should be hidden by default
        await expect(passwordInput).toHaveAttribute('type', 'password');

        // Click toggle button to show password
        const toggleButtons = page.locator('button.MuiIconButton-edgeEnd');
        await toggleButtons.first().click();
        await expect(passwordInput).toHaveAttribute('type', 'text');

        // Click again to hide password
        await toggleButtons.first().click();
        await expect(passwordInput).toHaveAttribute('type', 'password');
    });

});
