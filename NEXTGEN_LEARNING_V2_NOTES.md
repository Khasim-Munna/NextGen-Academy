# NextGen Frontend Course — Learning UX v2

## What changed
- MCQs now show one question at a time with Prev/Next navigation, progress, answered dots, and a final score/review screen.
- Course outline is now an accordion so only the active module needs to expand.
- Theory now has: Why it matters, How it works, Real-world use, Common mistakes, learning outcomes, and worked example.
- Every lesson has two coding builds:
  1. Guided Build — complete working solution is prefilled and visible in Live Preview.
  2. Independent Challenge — common setup/page shell is provided with TODO areas for the learner.
- Coding UI keeps the existing editor, autocomplete, Run/Check, Submit, Reset, Live Preview, and test-result behavior.
- Quiz answer positions are shuffled deterministically so the correct answer is not always option A.
- The learning pack now generates topic-specific, scenario-based questions instead of repeating the same question template.
- Course metadata now describes the updated learning flow.

## Coverage
- HTML: 80 lessons × 5 MCQs × 2 coding builds
- CSS: 48 lessons × 5 MCQs × 2 coding builds
- JavaScript: 52 lessons × 5 MCQs × 2 coding builds
- Total: 180 lessons, 900 MCQs, 360 coding builds

## Validation performed
- TypeScript parser reports 0 parse diagnostics for the modified JSX/JS files.
- All 180 lessons generated 5 MCQs.
- All 180 lessons generated a guided code example and an independent challenge starter.
- All 180 challenge starters contain a TODO area.

## Important
The project dependencies were not installed in the review container because `npm install` timed out, so a full Vite production build/browser click-through could not be completed here. The source files were syntax-parsed and the lesson-generation logic was exercised across all 180 lessons.
