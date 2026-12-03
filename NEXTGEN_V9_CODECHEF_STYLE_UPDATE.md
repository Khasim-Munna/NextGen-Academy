# NextGen Academy V9 — Learning Lab UX Update

Implemented from the supplied CodeChef Learn workspace reference.

## 1. Clear lesson navigation
- Added a three-line lesson menu to Theory, MCQ and Coding screens.
- Opens a slide-in module drawer with the four lessons in the current module.
- Every lesson is shown with a unique `Mxx · Lxx` label plus the module name to reduce confusion.
- Students can jump directly to another lesson without returning to the roadmap.

## 2. Theory: explain the syntax pieces
- Kept the existing 180-lesson theory catalog (HTML 80, CSS 48, JavaScript 52).
- Added a `Syntax Breakdown` section after the core syntax.
- HTML syntax identifies important tags and attributes such as `audio`, `source`, `src`, `type`, `controls`, etc.
- CSS syntax identifies selectors and properties.
- JavaScript syntax identifies common keywords, APIs and functions used by the example.
- This is generated from each lesson's actual syntax, so it applies across HTML/CSS/JavaScript lessons.

## 3. Coding workspace redesign
- Reworked the Coding Lab into a three-pane learning IDE:
  - Left: worked-example/problem instructions, constraints, sample input/output and hints.
  - Center: NextGen code editor with line numbers, autocomplete and syntax highlighting.
  - Right: live preview.
- Added CodeChef-inspired top navigation with menu, Stop, Prev, progress and Next.
- Added Problem / Solution tabs.
- Added Reset, Stop, Run & Check, Submit and Next Build actions.
- HTML/CSS/JavaScript use the same workspace format.

## 4. Editor syntax highlighting
- HTML tags, attributes and strings are visually distinguished.
- CSS selectors, properties, strings and numbers are visually distinguished.
- JavaScript keywords, functions, strings, comments and numbers are visually distinguished.
- Existing autocomplete and Tab indentation remain available.

## 5. Progress and persistence
- Existing MCQ persistence remains intact.
- Coding completion and typed code remain saved in localStorage per track/module/lesson/build.
- Successful coding runs continue to produce rotating success messages and scroll to the result.

## Verification
- Source-level inspection was completed.
- Full Vite build could not be completed in this environment because `npm install` timed out and the required Vite dependency was not available locally.
- Run locally with `npm install` and `npm run dev`.
