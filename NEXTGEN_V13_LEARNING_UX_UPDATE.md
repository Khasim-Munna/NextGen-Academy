# NextGen Academy V13 Learning UX Update

Implemented on top of V12.

## Learning theme
- Theory, MCQ and Coding Lab now default to dark mode through a dedicated learning-theme preference.
- Main website theme is restored when leaving the Learning Lab.
- Students can switch the Learning Lab to light mode; preference persists separately from the main site theme.

## Navigation
- Theory and MCQ toolbar left arrow now returns to the Frontend course landing/roadmap.
- Coding Lab now has the same back arrow plus the existing three-line lesson menu.
- Coding Lab no longer shows the extra Theory/MCQ/Coding/Review stage strip or the lesson selector strip above the workspace.
- The three-line menu continues to provide lesson/build navigation.

## Coding editor
- Added a dedicated visible blinking caret overlay for reliable cursor positioning over the syntax-highlight layer.
- Native caret is hidden to avoid duplicate cursors.
- Caret position tracks click, selection, keyboard input and editor scrolling.

## Preview
- Added preview-only zoom controls: minus, percentage/reset, plus.
- Zoom is scoped to the Live Preview viewport and does not zoom the editor or rest of the page.

## Lesson visuals
- Replaced the generic arrow-only visual with richer, lesson-specific teaching visuals.
- Visuals are shown selectively (not on every lesson) and cover major concepts across HTML, CSS and JavaScript.
- HTML includes browser, media, forms, responsive images, semantic layout and table visuals.
- CSS includes box model, flexbox, grid, responsive layout, motion and selectors.
- JavaScript includes functions, arrays, objects, DOM/events, async flow and storage/error concepts.
- At least half of the HTML modules receive visual treatment through the module-selection rule, with topic keyword matching adding visuals where especially useful.

## Verification note
The environment could not complete `npm install` within the available execution window, so a full Vite production build was not possible here. Source changes were inspected directly; run `npm install` and `npm run dev` in the project folder to test in the browser.
