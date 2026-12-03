# NextGen Academy Backend

A Firebase-ready Node.js + Express API for the NextGen Academy prototype.

## What is included
- Course catalog and full frontend curriculum dataset
- Frontend HTML/CSS/JavaScript MCQ dataset
- Coding/project dataset
- Existing DSA/ECE/Python/GATE/Math course metadata and practice data
- Student registration/login with bcrypt password hashing + JWT
- Course enrollment
- Lesson progress
- Quiz attempts
- Coding/project submissions metadata
- Portfolio project saving
- Waitlist
- Health endpoint

## Configure environment
Copy `backend/.env.example` to `backend/.env` and set `JWT_SECRET` to a private random value of at least 32 characters. Do not commit `backend/.env`. The server intentionally refuses to start without a valid secret.

Example generation (Node.js):

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

## Run
From the project root:

```bash
npm install
npm run server
```

Backend: http://localhost:5000
Health: http://localhost:5000/api/health

Frontend remains:

```bash
npm run dev
```

## Authentication notes
- Registration and login use the Express API; frontend mock authentication has been removed.
- Passwords are hashed with bcrypt before persistence.
- JWT signing requires a private environment secret; there is no hardcoded fallback.
- Password reset is not implemented and the UI clearly reports that it is unavailable.

## Important production note
The included JSON database is a development/demo persistence layer. Before production, replace `db.js` with a PostgreSQL or Firebase repository. Passwords are hashed; never store raw passwords.

## Firebase migration
All persistence is routed through a small set of repository-style operations in the API layer. When Firoz connects Firebase, the recommended migration is to replace the JSON persistence functions with Firestore/Auth/Storage adapters while keeping the API contracts stable.
