---
order: 0
title: 'i18n Rot Drift Matrix'
subtitle: 'VS Code Extension for Comparing i18next Locale Files by Key'
image: './images/i18n-rot-drift-matrix.png'
tags: ['TypeScript', 'React', 'VS Code Extension', 'Vitest', 'i18next']
---

# i18n Rot Drift Matrix

A personal project: a VS Code extension for keeping the languages of an app in sync.

Each language is a separate locale file, and editors and Git show one file at a time. When someone adds a key to `en.json` but not to `ja.json`, no tool points it out until someone sees untranslated text in the app. A line-based diff does not show it either.

The extension lines up every language by translation key in one matrix: one row per key, one column per language. Missing keys stand out at a glance, and so do plural forms that a language needs under its CLDR plural rules but does not have. It can also compare a whole locale folder across two commits.

The name comes from two ways locale files decay. **Drift** is when languages stop having the same keys. **Rot** is keys that no code uses any more. This version finds drift.

Two versions, v0.1.0 and v0.2.0, were finished in under three weeks, with over 6,000 lines of TypeScript and about 275 automated tests.

## Decisions and What They Weighed

- **Main feature: everyday value over a technical win.** Five real merge scenarios were set up as git branches to compare a key-based merge, Git, and VS Code's built-in merge. The key-based merge avoided every conflict, but only one of those cases comes up in everyday work. The rest came from team habits such as re-sorting or re-indenting a file. So merging stayed a supporting feature, and the cross-language matrix became the main feature.
- **Tree view: a cost that stays flat as keys grow.** vscode-tree took 3.1 seconds to mount 3,000 keys, and every filter remounted it at the same cost. A custom virtualized tree mounts, filters, and selects in under 0.1 seconds at both 3,000 and 10,000 keys. It also keeps every row aligned across columns, which the diff and merge views need.
- **Diff: fit the data, not the most general tool.** Translation keys are already unique, so the fuzzy row alignment of a table-diff library such as daff (about 826 KB) adds weight without benefit. A custom key-based diff lines up the rows. Inside a value, jsdiff highlights the changed words, and it adds only about 1.3 KB gzipped to the bundle.
- **Writing back: a clean git diff.** Edits replace only the changed text, so key order, indentation, and line breaks stay as they were. Reviewers see only the keys that changed.
- **Platform: publishable over convenient.** Two entry points would have needed proposed VS Code APIs, which block Marketplace publishing. Stable menus took their place.

## Engineering Practices

- Three packages in a pnpm monorepo: the extension host, the webviews, and a shared core with no DOM, Node, or VS Code types. Lint and architecture tests enforce the dependency rules.
- Webview tests run in a real Chromium browser. The tests were checked by breaking the code on purpose and confirming that they fail.
- Every commit passes type checks, lint, tests, and the build on its own.
- User documentation follows the Diataxis framework.

I made the product and technical decisions, designed the experiments, and verified the results. An AI coding assistant wrote part of the implementation.
