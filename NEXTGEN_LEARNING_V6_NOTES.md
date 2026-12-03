# NextGen Academy — Frontend Learning V6

## What changed

### 1. Lesson-specific theory
Every bundled frontend lesson now has a dedicated theory record keyed by track + exact lesson title.
Each lesson follows the same learning contract without repeating the same content:
1. What is it?
2. When and why is it used?
3. How do you write it? — exact syntax pattern
4. Practical example — realistic frontend usage
5. Conclusion — transferable mental model

The catalog covers all 180 lessons:
- HTML: 80
- CSS: 48
- JavaScript: 52

### 2. MCQs now test the theory that was just taught
Each lesson's five questions are generated from that lesson's own theory record. The questions test:
- meaning
- correct use/decision
- syntax
- practical application
- transferable understanding

### 3. Permanent MCQ completion on the device
Correct answers are saved in localStorage with a V6 lesson-specific key. When a learner leaves the MCQ screen and comes back, completed questions still show their green check and the correct answer remains marked.

This is device-local persistence for the current prototype. When Firebase/Auth is connected, this can be moved to per-account Firestore progress for cross-device persistence.

### 4. Distraction-free lesson route
The learning route already uses the dedicated LearningLayout without the main website Navbar/Footer. The theory and MCQ screens use the full-width CodeChef-inspired learning workspace.

## Validation
- 180/180 theory records present
- 180/180 lessons covered
- Required theory fields present for every lesson
- CourseLearn.jsx, frontendLearningPack.js and lessonTheoryCatalog.js pass TypeScript parser validation
