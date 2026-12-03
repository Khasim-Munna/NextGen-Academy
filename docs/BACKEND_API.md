# NextGen Academy API (v1)

Base URL: `http://localhost:5000`

## Public
- `GET /api/health`
- `GET /api/courses`
- `GET /api/courses/:id`
- `GET /api/learning/quizzes/frontend/:track` (`html`, `css`, `javascript`)
- `GET /api/learning/projects/frontend?track=html|css|javascript`
- `GET /api/learning/quizzes`
- `GET /api/learning/problems?q=search`
- `POST /api/public/waitlist`

## Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` with `Authorization: Bearer <token>`

## Student (Bearer token required)
- `GET /api/student/dashboard`
- `POST /api/student/enrollments`
- `PUT /api/student/progress`
- `POST /api/student/quiz-attempts`
- `POST /api/student/submissions`
- `POST /api/student/projects`

The API intentionally keeps a stable REST contract so the JSON development repository can later be replaced with Firebase/Firestore without rewriting the React pages.
