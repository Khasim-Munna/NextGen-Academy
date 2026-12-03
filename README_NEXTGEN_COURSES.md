# NextGen Academy — Professional Frontend v3.1

This build fixes a JSX parser error in `src/pages/CourseLearn.jsx` inside the topic-specific MCQ renderer.

## Run on Windows

Open this folder in VS Code (the folder containing `package.json`) and run:

```powershell
npm install
npm run dev
```

The previous `Unexpected token, expected ","` error at `CourseLearn.jsx:150` was caused by malformed nested JSX in the MCQ option renderer. It has been rewritten with explicit braces and proper element closures.

## Frontend learning flow

Each HTML/CSS/JavaScript lesson has its own topic-aware theory, 5-question MCQ set, focused coding challenge, and review stage. HTML/CSS/JS tracks can be started independently.
