---
name: otp-input
title: OTP input
source: uid
status: implemented
category: forms
description: One box per character for a verification code, with typing, backspace, arrow keys and paste handled.
use_for: entering an SMS, email or authenticator code of a known length (MFA, sign-in, confirming a phone number)
not_for: ordinary text or numbers, passwords, a code of unknown length (use input)
files: [registry/ui/otp-input.tsx]
dependencies: [@astryxdesign/core]
registryDependencies: []
exports: [OtpInput]
row: false
---

# OTP input

## Purpose
Collects a short code of fixed length. It replaces `input-otp` (shadcn) for products built on Astryx, which has no OTP component of its own.

## Anatomy
Root `div` (`data-slot="otp-input"`), a `role="group"` named by `label`, one Astryx `TextInput` per character (label hidden, named "Digit n of N"), and an optional error message (`role="alert"`).

## Variants and props
| Prop | Values | Default | Notes |
|---|---|---|---|
| `length` | number | `6` | boxes |
| `value` / `onChange` | string / `(value) => void` | | controlled; the value is always a prefix of the code |
| `onComplete` | `(value) => void` | | fires once when the last box is filled, by typing or by paste |
| `label` | string | required | names the group |
| `getBoxLabel` | `(i, n) => string` | "Digit i of n" | name each box in the product's language |
| `kind` | `numeric`, `alphanumeric` | `numeric` | `numeric` also asks a phone for the number keyboard |
| `error` | string | | marks every box invalid and prints the message |
| `isDisabled` | boolean | `false` | |
| `autoFocus` | boolean | `false` | focus the first box on mount |
| `groupSize` | number | half the length | boxes per group; groups wrap as units, so a 6-box code is 3 + 3 and a 390px screen never scrolls sideways |

## States
Rest, focus (the box's own focus ring), filled, error (every box shows the error status and the message appears below), disabled.

## Interaction
Typing a character fills the box and moves to the next. Backspace on an empty box moves back and clears the previous box. Left and Right move between boxes, Home and End go to the first and last. Pasting a code (spaces and dashes are dropped) fills every box and moves to the end. Only digits are accepted unless `kind="alphanumeric"`.

## Tokens
Gap `spacing-2`, box width 52px, text and focus from the Astryx `TextInput`.

## Accessibility
The group has an accessible name; every box has its own name and `autocomplete="one-time-code"` is on the first box so a phone can offer the SMS code. The error is announced (`role="alert"`) and linked to the group with `aria-describedby`. Each box is a 44px-or-larger target at the theme's `lg` density; check this on the touch size.

## Composition
Built on Astryx `TextInput`. Put it in a form with a `Button`; call the verify action in `onComplete` or on submit.

## Do and don't
- Do give the group a `label` and name the boxes in the user's language.
- Do show what went wrong in `error` and allow a resend.
- Don't use it for a code whose length varies.
- Don't clear the boxes on a wrong code without saying so.
