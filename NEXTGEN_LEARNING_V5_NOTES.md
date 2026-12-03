# NextGen Frontend Learning V5

## Learning Lab
- `/courses/:courseId/learn` now uses a dedicated `LearningLayout` with no global Navbar/Footer.
- Lesson pages occupy the full viewport and keep the student focused on the current lesson.
- Theory and MCQ screens use a dark, two-pane/statement-first learning layout inspired by modern coding-learning platforms.

## Theory
Every lesson receives:
- a meaningful lesson-specific core idea
- how-it-works workflow
- realistic NextGen scenario
- 4-point learner checklist
- common mistakes
- worked example
- NextGen Note
- developer/interview thinking prompt
- module objective

Additional precise explanations were added for important HTML, CSS and JavaScript concepts including paths, headings, iframes, native validation, dialogs, accessibility, SEO, performance, CSS specificity/typography, JavaScript conversion, templates, control flow, destructuring, spread/rest, optional chaining, nullish coalescing, DOM rendering, async errors, API states, Vite workflow and production builds.

## MCQ
- 5 questions per lesson
- one question at a time
- submit immediately for feedback
- wrong selection is red; correct selection is green
- retry is allowed after a wrong submission
- correct questions receive a green completion tick
- progress rail and previous/next navigation
- MCQs are generated from the current lesson's learning facts rather than a single fixed quiz reused across the course

## Coding
Each lesson has:
1. Guided Build — complete solution prefilled
2. Independent Challenge — common starter/setup + TODO

Challenge briefs now show:
- Problem
- Constraints
- Sample Input
- Sample Output / Expected Result

The existing live preview, line numbers and autocomplete remain available.

## Validation
- 180 lessons checked
- 5 MCQs generated for every lesson
- guided code present for every lesson
- challenge starter + TODO present for every lesson
- structured coding problem present for every lesson
- TypeScript/JSX parsing checks passed for modified source files
- Full Vite build/browser click-through still needs to be run on a local machine because package installation is not available in this build environment.
