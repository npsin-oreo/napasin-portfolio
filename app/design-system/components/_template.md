---
name: example
title: Example
source: shadcn            # shadcn = taken from ui.shadcn.com and adapted | uid = written for UID
status: spec              # spec = documented only | implemented = code in registry/ and a story in stories/
category: actions         # actions | forms | surfaces | overlays | navigation | data | feedback | ai | brand
description: One sentence: what it is.
use_for: when to pick it
not_for: when not to, and what to use instead (name the component)
files: []                 # [registry/ui/example.tsx]
dependencies: []          # npm packages the code imports (not react)
registryDependencies: []  # other registry items it imports: utils, button ...
exports: []               # [Example, exampleVariants]
row: false                # true when the component is a row (takes its height from row-sm | row-md | row-lg)
---

# Example

## Purpose
What it is for, in one or two sentences, and the one job it does.

## Anatomy
The parts and their `data-slot` names.

## Variants and props
| Prop | Values | Default | Notes |
|---|---|---|---|

## States
Rest, hover, focus-visible, active, disabled, invalid, loading, empty, error: the ones that apply, and how each looks and behaves.

## Interaction
What the user does and what happens: pointer, keyboard, touch. Motion by token: `duration-fast`, `duration-base`, `ease-out`.

## Tokens
The tokens it takes, by name: `row-md`, `space-4`, `radius-md`, `text-sm`, `duration-fast`, `shadow-sm`.

## Accessibility
Role and name, keyboard, focus, contrast pairs, touch target, reduced motion.

## Composition
What it is built with, what is built with it, and the rules for putting it together.

## Do and don't
- Do ...
- Don't ...

## Differences from shadcn
(Only for `source: shadcn`.) What was changed to follow UID's rules, and why.
