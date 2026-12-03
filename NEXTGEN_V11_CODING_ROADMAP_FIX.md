# NextGen Academy V11 — Roadmap + Coding Lab Fix

## Fixed from the student screenshot
- Roadmap lesson rows no longer overlap. The previous CSS applied the same 20px flex sizing to every `<span>` in a lesson row; lesson title/progress spans now have independent sizing.
- Roadmap lesson labels are shorter and unambiguous: `L01 — Lesson Name`. The module heading already identifies the module.

## Coding Lab improvements
- The three-line coding menu now contains both:
  - the 4 lessons in the current module
  - the 2 coding builds in the current lesson
- Selecting Build 1 or Build 2 from the drawer opens that exact build in the same lesson.
- The editor file icon is now clickable and opens the complete reference solution view.
- Added a step-by-step `How to solve this` section explaining what to do first, where to write, how to use the starter code, and how to interpret Sample Input/Output for frontend tasks.
- Test results now auto-scroll after Run & Check using a result-length effect, so the results are present before scrolling.
- Test result rows are readable in the dark coding workspace and failure messages explain where to inspect the code.
- HTML, CSS and JavaScript use the same coding-workspace behavior.
- Existing code persistence and completion persistence remain enabled.

## Validation
- TypeScript parser validation was run over all JS/JSX source files.
- Result: `parse errors: 0`.
- Full `npm install` / Vite production build could not be completed in this environment because dependency installation timed out.
