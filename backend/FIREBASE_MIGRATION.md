# Firebase migration plan

Keep the frontend calling `/api/*` rather than coupling it directly to Firebase. This makes the product easier to change later.

Suggested mapping:

| Current API data | Firebase service |
|---|---|
| users | Firebase Authentication + `users` Firestore collection |
| courses | Firestore `courses` |
| modules/lessons | Firestore subcollections or embedded course documents |
| progress | Firestore `users/{uid}/progress` |
| quizAttempts | Firestore `users/{uid}/quizAttempts` |
| projects | Firestore `users/{uid}/projects` + Firebase Storage for larger assets |
| submissions | Firestore `users/{uid}/submissions` |
| waitlist | Firestore `waitlist` |

Do not put Firebase Admin credentials in the React frontend. Keep privileged credentials on the backend/server or use Firebase client SDK only for client-safe authentication flows.
