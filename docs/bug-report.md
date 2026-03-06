# Bug Report

**Date:** 05.03.2026  
**Modules:** Login (Sign-In) & Registration (Sign-Up)

---

## BUG-001: Cloudflare Turnstile Widget Displayed in Wrong Language

| Field | Detail |
|-------|--------|
| **Severity** | Medium |
| **Module** | Login & Registration |

**Steps:**
1. Set the browser language to English
2. Navigate to the sign-in or sign-up page

**Expected:** Widget text should be in English — "Verify you are human"  
**Actual:** Widget is displayed in Turkish — "Gerçek kişi olduğunuzu doğrulayın" (despite the page being in English)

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
| BUG-001 | Cloudflare Turnstile displayed in wrong language | Medium |
| BUG-002 | Sign In / Login terminology inconsistency | Low |
