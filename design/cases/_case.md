# C-nn <name>

| | |
|---|---|
| Does | <one sentence: who gets what done> |
| Role | <roles that can do it> |
| Covers | <AC-01, AC-03> |
| Priority | must / should / later |
| Size | S / M / L |

## Flow

1. <user action> → <system answer> · <screen> / <state>
2. ...

Ends: <where the user is after success, and what they see that tells them it worked>
Fails: <what can go wrong, and what the user sees and can do>

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| <name> | `#/...` | populated | <what is on it, most important first> |
| | `#/.../empty` | empty | |

Fill a state only where it applies, but decide each one: populated, loading, empty or first run, no results, error, validation, no permission, at its limit (very many, very long), after success. A state you cannot describe is a gap: write it under `## Assumptions`.

## Rules

Business rules of this case, stated apart from the screens, one per line. They hold whichever screen is open, and the developers build from them.

- R1 <for example: a campaign can be withdrawn only by its creator and only while Pending>

## Copy

| Key | Text | Where |
|---|---|---|

## Smoke

Steps the prototype must run from first to last. `text` matches visible text or an accessible name.

```json smoke
[
  { "goto": "#/..." },
  { "click": "<button text>" },
  { "fill": ["<field label>", "<value>"] },
  { "see": "<text that proves it worked>" }
]
```

## Assumptions

- <a decision made without the owner, written so they can say yes or no>

## Review notes

Each checker writes only under its own heading and never touches another's lines.

### flow-checker

### uax (synthetic)

### ui-critic

## Feedback
