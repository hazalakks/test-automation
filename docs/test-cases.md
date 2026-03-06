# S4E - Login & Registration Module Test Cases

## Module 1: Login (Sign-In) 
### UI Element Presence Tests

| TC-ID | Test Case | Expected Result | Priority |
|-------|-----------|-----------------|----------|
| LGN-001 | Page heading is displayed correctly | "Login" or "Sign In" heading is visible | High |
| LGN-002 | Email field is present | Email input field exists on the page | High |
| LGN-003 | Password field is present | Password input field exists on the page | High |
| LGN-004 | Login button is present | "Login" button is visible and clickable | High |
| LGN-005 | Social login buttons are present | Google, Microsoft, GitHub buttons are visible | Medium |
| LGN-006 | "Forgot Password?" link is present | Link is visible and clickable | Medium |
| LGN-007 | "Sign Up" link is present | Link is visible and clickable | Medium |

### Form Validation - Edge Cases

| TC-ID | Test Case | Input | Expected Result | Priority |
|-------|-----------|-------|-----------------|----------|
| LGN-008 | Submit with both fields empty | Email: empty, Password: empty | Error message is displayed | High |
| LGN-009 | Submit with only email empty | Email: empty, Password: "test123" | Error message for email field | High |
| LGN-010 | Submit with only password empty | Email: "test@test.com", Password: empty | Error message for password field | High |
| LGN-011 | Invalid email format (no @) | Email: "testuser" | Invalid email format error | High |
| LGN-012 | Invalid email format (no domain) | Email: "test@" | Invalid email format error | High |
| LGN-013 | Invalid email format (@ only) | Email: "@test.com" | Invalid email format error | High |

### Security Edge Cases

| TC-ID | Test Case | Input | Expected Result | Priority |
|-------|-----------|-------|-----------------|----------|
| LGN-014 | SQL Injection attempt (email) | Email: `' OR '1'='1` | Injection is prevented, error message shown | Critical |
| LGN-015 | XSS Injection attempt (email) | Email: `<script>alert('xss')</script>` | Script is not executed | Critical |
| LGN-016 | XSS Injection attempt (password) | Password: `<img src=x onerror=alert(1)>` | Script is not executed | Critical |
| LGN-017 | Special characters (email) | Email: `test+special@test.com` | Accepted as valid email | Medium |
| LGN-018 | Special characters (password) | Password: `P@$$w0rd!#%^&*` | Accepted as valid password | Medium |

### Navigation and UX Tests

| TC-ID | Test Case | Expected Result | Priority |
|-------|-----------|-----------------|----------|
| LGN-019 | Click "Forgot Password?" link | Redirected to the relevant page | High |
| LGN-020 | Click "Sign Up" link | Redirected to `/sign-up` page | High |
| LGN-021 | Password visibility toggle button | Password is shown/hidden | Medium |
| LGN-022 | Tab navigation between fields | Focus changes in correct order (email → password → login) | Medium |

---

## Module 2: Registration (Sign-Up)

### UI Element Presence Tests

| TC-ID | Test Case | Expected Result | Priority |
|-------|-----------|-----------------|----------|
| REG-001 | Page heading is displayed correctly | "Register" or "Sign Up" heading is visible | High |
| REG-002 | Email field is present | Email input field exists on the page | High |
| REG-003 | Password field is present | Password input field exists on the page | High |
| REG-004 | Password confirmation field is present | Password Again input field exists on the page | High |
| REG-005 | Phone number field is present | Phone number input field exists on the page | Medium |
| REG-006 | Industry dropdown is present | Industry selection field exists on the page | Medium |
| REG-007 | Position dropdown is present | Position selection field exists on the page | Medium |
| REG-008 | Terms checkbox is present | "I agree..." checkbox is visible | High |
| REG-009 | "Create Account" button is present | Button is visible and clickable | High |
| REG-010 | Social registration buttons are present | Google, Microsoft, GitHub buttons are visible | Medium |

### Form Validation - Edge Cases

| TC-ID | Test Case | Input | Expected Result | Priority |
|-------|-----------|-------|-----------------|----------|
| REG-011 | Submit with all fields empty | All fields empty | Error messages for required fields | High |
| REG-012 | Invalid email format | Email: "invalid-email" | Email format error | High |
| REG-013 | Password mismatch | Password: "Test123!", Again: "Different456!" | Passwords do not match error | High |
| REG-014 | Weak password (too short) | Password: "ab" | Minimum length error | High |
| REG-015 | Submit without checking terms checkbox | Checkbox: unchecked | Terms acceptance required error | High |
| REG-016 | Very long email (>255 characters) | Email: 256+ characters | Error message or limitation | Medium |
| REG-017 | Invalid phone number | Phone: "abc" or "123" | Error message | Medium |
| REG-018 | Special characters in password | Password: `P@$$w0rd!#%^&*` | Accepted as valid | Medium |

### Security Edge Cases

| TC-ID | Test Case | Input | Expected Result | Priority |
|-------|-----------|-------|-----------------|----------|
| REG-019 | SQL Injection (email) | Email: `admin'--` | Injection is prevented | Critical |
| REG-020 | XSS Injection (email) | Email: `<script>alert(1)</script>` | Script is not executed | Critical |
| REG-021 | XSS Injection (password) | Password: `"><img src=x onerror=alert(1)>` | Script is not executed | Critical |

### Navigation and UX Tests

| TC-ID | Test Case | Expected Result | Priority |
|-------|-----------|-----------------|----------|
| REG-022 | Link to return to login page | Redirected to `/sign-in` page | High |
| REG-023 | Password visibility toggle button | Password is shown/hidden | Medium |
