# Bug Report

**Date:** 05.03.2026  
**Modules:** Login (Sign-In) & Registration (Sign-Up)

---

## BUG-001: Cloudflare Turnstile Widget Displayed in Wrong Language (INVALID / EXPECTED BEHAVIOR)

| Field | Detail |
|-------|--------|
| **Severity** | N/A (Closed) |
| **Module** | Login & Registration |

**Explanation:**
Upon further investigation, this is not a bug. The Cloudflare Turnstile widget dynamically determines its display language based on the user's IP address or browser language settings (depending on its configuration), rather than the `lang` attribute of the website. Therefore, viewing the widget in Turkish while the site is in English (from a Turkish IP or browser) is the expected behavior dictated by Cloudflare.

**Steps to reproduce initial symptom:**
1. Set the website language to English
2. Navigate to the sign-in or sign-up page
3. **Actual:** Widget is displayed in Turkish — "Gerçek kişi olduğunuzu doğrulayın" (depending on the testing environment).

---

## BUG-002: Terminology Inconsistency on Sign-In Page

| Field | Detail |
|-------|--------|
| **Severity** | Low |
| **Module** | Login (Sign-In) |

**Steps:**
1. Navigate to the sign-in page
2. Compare the page heading and the submit button text

**Expected:** Same terminology should be used (either "Sign In" or "Login")  
**Actual:** Heading says "Sign In", button says "Login"

---

## Summary

| Bug ID | Title | Severity |
|--------|-------|----------|
| BUG-001 | Cloudflare Turnstile displayed in wrong language | N/A (Expected Behavior) |
| BUG-002 | Sign In / Login terminology inconsistency | Low |
