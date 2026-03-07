# Test Automation - Login & Registration Module

This project contains test automation suite for the **Login** and **Registration** modules. The tests cover edge cases, security scenarios, and UX validations.

## Technologies

- **Playwright** - E2E test automation framework
- **TypeScript** - Type-safe test development
- **Node.js** - Runtime environment

## Project Structure

```
test-automation/
├── tests/
│   ├── login.spec.ts          # Login module tests (22 test cases)
│   └── registration.spec.ts   # Registration module tests (23 test cases)
├── docs/
│   ├── test-cases.md          # Test case documentation (edge cases)
│   └── bug-report.md          # Bug reports
├── playwright.config.ts       # Playwright configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               
└── README.md                  
```

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

## Running Tests

```bash
# Run all tests
npx playwright test

# Run with HTML report
npx playwright test --reporter=html

# Run a specific test file
npx playwright test tests/login.spec.ts
npx playwright test tests/registration.spec.ts

# Run in headed mode (browser visible)
npx playwright test --headed

# Run in debug mode
npx playwright test --debug
```

## Test Report

After running, test results are generated in HTML format under the `playwright-report/` directory:

```bash
npx playwright show-report
```

## Test Coverage

### Login Module (22 Tests)
| Category | Test Count |
|----------|------------|
| UI Element Presence | 7 |
| Form Validation (Edge Cases) | 6 |
| Security (SQL Injection, XSS) | 5 |
| Navigation and UX | 4 |

### Registration Module (23 Tests)
| Category | Test Count |
|----------|------------|
| UI Element Presence | 10 |
| Form Validation (Edge Cases) | 8 |
| Security (SQL Injection, XSS) | 3 |
| Navigation and UX | 2 |

## Bug Report

Bugs found during exploratory testing are documented in detail in `docs/bug-report.md`.

## AI-Assisted Development

This project was developed in collaboration with an AI coding assistant. Below is a transparent breakdown of how AI was used at each stage — and where human judgment was essential.

**1. Application Exploration**
AI tools were used to inspect the live application pages, extracting DOM structure and real element selectors (e.g., `#auth-element-sign-in-email`) directly from the target platform.

**2. Test Scenario Design**
AI generated an initial set of 50 edge case test scenarios across form validation, security, and UX categories. These were reviewed and kept as the base test plan.

**3. Playwright Test Code Generation**
AI produced the Playwright automation code using the real selectors extracted from the live app. Tests were then executed and validated against the actual platform.

**4. Quality Review & Cleanup**
After reviewing the generated tests, I identified **5 tests with weak or meaningless assertions** (e.g., `expect(true).toBeTruthy()`, `expect(url).toBeTruthy()`). These were removed rather than shipped, reducing the suite from 50 to 45 solid tests.

**5. Bug Report Verification**
AI initially reported 4 bugs. Through manual verification:
- **BUG-001** (Turnstile language issue) was evaluated and determined to be a **false positive** — Cloudflare sets language based on IP/Browser dynamically, making it expected behavior. Removed from the report.
- **BUG-004** (missing autocomplete attribute) was evaluated and determined to be a **best practice suggestion**, not a real bug. Also removed.
- **BUG-00X** (weak email validation) was tested by hand and found to be a false positive — the validation was working correctly. Removed.
- The remaining **1 bug** (Terminology inconsistency, BUG-002) was confirmed as valid through hands-on testing.

**6. Documentation & Refinement**
All documentation (README, test cases, bug reports) was drafted with AI, then iteratively refined — restructured, translated from Turkish to English, and adjusted based on manual review.
