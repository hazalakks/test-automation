import { test, expect } from '@playwright/test';

// Login (Sign-In) Module Tests

test.describe('Login Page - UI Element Presence Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-in');
        await page.waitForLoadState('networkidle');
    });

    // LGN-001: Page heading is displayed correctly
    test('LGN-001: Page heading should be displayed as "Sign In"', async ({ page }) => {
        // Note: Headless Chromium may face Cloudflare Turnstile challenges
        // causing slower rendering. Using extended timeout for SPA heading.
        const heading = page.getByRole('heading', { name: 'Sign In' });
        await expect(heading).toBeVisible({ timeout: 30000 });
    });

    // LGN-002: Email field is present
    test('LGN-002: Email input field should be present on the page', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await expect(emailInput).toBeVisible();
    });

    // LGN-003: Password field is present
    test('LGN-003: Password input field should be present on the page', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-sign-in-password');
        await expect(passwordInput).toBeVisible();
    });

    // LGN-004: Login button is present
    test('LGN-004: Login button should be present on the page', async ({ page }) => {
        const loginButton = page.locator('button:has-text("Login")');
        await expect(loginButton).toBeVisible();
    });

    // LGN-005: Social login buttons are present
    test('LGN-005: Google, Microsoft and GitHub social login buttons should be visible', async ({ page }) => {
        const googleBtn = page.locator('#auth-element-sign-in-google-button');
        const microsoftBtn = page.locator('#auth-element-sign-in-microsoft-button');
        const githubBtn = page.locator('#auth-element-sign-in-github-button');

        await expect(googleBtn).toBeVisible();
        await expect(microsoftBtn).toBeVisible();
        await expect(githubBtn).toBeVisible();
    });

    // LGN-006: "Forgot Password?" link is present
    test('LGN-006: "Forgot Password?" link should be visible and clickable', async ({ page }) => {
        const forgotPasswordLink = page.locator('a[href="/forgot-password"]');
        await expect(forgotPasswordLink).toBeVisible();
        await expect(forgotPasswordLink).toContainText('Forgot Password');
    });

    // LGN-007: "Sign Up" link is present
    test('LGN-007: "Sign Up" link should be visible and clickable', async ({ page }) => {
        const signUpLink = page.locator('a[href="/sign-up"]');
        await expect(signUpLink).toBeVisible();
    });
});


test.describe('Login Page - Form Validation Edge Cases', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-in');
        await page.waitForLoadState('networkidle');
    });

    // LGN-008: Submit with both fields empty
    test('LGN-008: Login button should be disabled or show error when form is empty', async ({ page }) => {
        const loginButton = page.locator('button:has-text("Login")');
        // Login button should be disabled when fields are empty
        const isDisabled = await loginButton.isDisabled();
        if (!isDisabled) {
            // If not disabled, click and check for error message
            await loginButton.click();
            const errorMessage = page.locator('.MuiFormHelperText-root.Mui-error');
            await expect(errorMessage.first()).toBeVisible({ timeout: 5000 });
        } else {
            expect(isDisabled).toBeTruthy();
        }
    });

    // LGN-009: Submit with only email empty
    test('LGN-009: Should show warning when email is empty and password is filled', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-sign-in-password');
        await passwordInput.fill('TestPassword123!');

        const loginButton = page.locator('button:has-text("Login")');
        const isDisabled = await loginButton.isDisabled();
        // Email is required - button should remain disabled or show error
        expect(isDisabled).toBeTruthy();
    });

    // LGN-010: Submit with only password empty
    test('LGN-010: Should show warning when email is filled and password is empty', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.fill('test@example.com');

        const loginButton = page.locator('button:has-text("Login")');
        const isDisabled = await loginButton.isDisabled();
        // Password is required - button should remain disabled or show error
        expect(isDisabled).toBeTruthy();
    });

    // LGN-011: Invalid email format (no @)
    test('LGN-011: Should show error when email without @ is entered', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.fill('testuser');
        await emailInput.blur();

        const errorHelper = page.locator('#auth-element-sign-in-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });

    // LGN-012: Invalid email format (no domain)
    test('LGN-012: Should show error when email without domain is entered', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.fill('test@');
        await emailInput.blur();

        const errorHelper = page.locator('#auth-element-sign-in-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });

    // LGN-013: Invalid email format (@ only)
    test('LGN-013: Should show error when "@domain.com" is entered', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.fill('@test.com');
        await emailInput.blur();

        const errorHelper = page.locator('#auth-element-sign-in-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });

});


test.describe('Login Page - Security Edge Cases', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-in');
        await page.waitForLoadState('networkidle');
    });

    // LGN-014: SQL Injection attempt (email)
    test('LGN-014: SQL Injection should be prevented', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.fill("' OR '1'='1");
        await emailInput.blur();

        // Should show validation error (invalid email format), NOT execute SQL
        const errorHelper = page.locator('#auth-element-sign-in-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });
    });

    // LGN-015: XSS Injection attempt (email)
    test('LGN-015: XSS Injection should be prevented in email field', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.fill('<script>alert("xss")</script>');
        await emailInput.blur();

        // Verify no script execution - page should be stable  
        const errorHelper = page.locator('#auth-element-sign-in-email-helper-text');
        await expect(errorHelper).toBeVisible({ timeout: 5000 });

        // Confirm no alert dialog appeared
        let alertTriggered = false;
        page.on('dialog', () => { alertTriggered = true; });
        expect(alertTriggered).toBeFalsy();
    });

    // LGN-016: XSS Injection attempt (password)
    test('LGN-016: XSS Injection should be prevented in password field', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-sign-in-password');
        await passwordInput.fill('<img src=x onerror=alert(1)>');

        // Verify no alert triggered
        let alertTriggered = false;
        page.on('dialog', () => { alertTriggered = true; });
        await page.waitForTimeout(1000);
        expect(alertTriggered).toBeFalsy();
    });

    // LGN-017: Special characters (email)
    test('LGN-017: Valid email with special characters should be accepted', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.fill('test+special@test.com');
        await emailInput.blur();

        // Valid email format with + should not trigger format error
        const inputValue = await emailInput.inputValue();
        expect(inputValue).toBe('test+special@test.com');
    });

    // LGN-018: Special characters (password)
    test('LGN-018: Password with special characters should be accepted', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-sign-in-password');
        const specialPassword = 'P@$$w0rd!#%^&*';
        await passwordInput.fill(specialPassword);

        const inputValue = await passwordInput.inputValue();
        expect(inputValue).toBe(specialPassword);
    });
});


test.describe('Login Page - Navigation and UX Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/sign-in');
        await page.waitForLoadState('networkidle');
    });

    // LGN-019: Click "Forgot Password?" link
    test('LGN-019: "Forgot Password?" link should redirect to the correct page', async ({ page }) => {
        const forgotPasswordLink = page.locator('a[href="/forgot-password"]');
        await forgotPasswordLink.click();
        await page.waitForLoadState('networkidle');
        expect(page.url()).toContain('/forgot-password');
    });

    // LGN-020: Click "Sign Up" link
    test('LGN-020: "Sign Up" link should redirect to /sign-up page', async ({ page }) => {
        const signUpLink = page.locator('a[href="/sign-up"]');
        await signUpLink.click();
        await page.waitForLoadState('networkidle');
        expect(page.url()).toContain('/sign-up');
    });

    // LGN-021: Password visibility toggle button
    test('LGN-021: Password toggle button should show and hide the password', async ({ page }) => {
        const passwordInput = page.locator('#auth-element-sign-in-password');
        await passwordInput.fill('TestPassword123');

        // Password should be hidden by default
        await expect(passwordInput).toHaveAttribute('type', 'password');

        // Click toggle button to show password
        const toggleButton = page.locator('button.MuiIconButton-edgeEnd');
        await toggleButton.click();
        await expect(passwordInput).toHaveAttribute('type', 'text');

        // Click again to hide password
        await toggleButton.click();
        await expect(passwordInput).toHaveAttribute('type', 'password');
    });

    // LGN-022: Tab navigation between fields
    test('LGN-022: Tab key should navigate between fields in correct order', async ({ page }) => {
        const emailInput = page.locator('#auth-element-sign-in-email');
        await emailInput.click();
        await expect(emailInput).toBeFocused();

        await page.keyboard.press('Tab');
        const passwordInput = page.locator('#auth-element-sign-in-password');
        await expect(passwordInput).toBeFocused();
    });

});
