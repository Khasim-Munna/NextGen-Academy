# NextGen Academy V17 — Authentication and Security Guide

This document explains the authentication changes in the updated V17 prototype.

## 1. What was changed

- Removed the pre-filled demo email and password from the login form.
- Replaced mock frontend login and signup with requests to the Express authentication API.
- Login now succeeds only when the backend finds a registered account and verifies its bcrypt password hash.
- Signup now creates an account through the backend and requires a password of at least 8 characters.
- The backend validates required fields and email format.
- JWT signing now requires a private `JWT_SECRET` of at least 32 characters. The old hardcoded fallback was removed.
- Added a root `.gitignore` to exclude `.env` files, dependencies, build output, logs, and editor files while allowing `.env.example` templates.
- The password-reset screen no longer claims an email was sent. Password recovery is not connected yet.
- The browser stores the login session in session storage by default; choosing “Remember this browser” stores it in local storage.

## 2. How registration works

1. A student enters their name, email, student track, college, and password in the React signup form.
2. `src/services/authService.js` sends a POST request to `/api/auth/register`.
3. `backend/src/routes/auth.js` validates the input and normalizes the email to lowercase.
4. The backend checks whether the email already exists.
5. `backend/src/auth.js` hashes the password using bcrypt with a work factor of 12.
6. The backend stores the user record, including the password hash (never the raw password), in the development JSON database.
7. The backend signs a JWT and returns the public user object plus token. The public user response excludes `passwordHash`.
8. The frontend stores the user and token according to the Remember this browser choice.

## 3. How login works

1. The student enters their email and password.
2. React calls `authService.login()`.
3. The service sends a POST request to `/api/auth/login`.
4. The backend looks up the normalized email in its database.
5. bcrypt compares the entered password with the saved password hash.
6. If they match, the backend creates a signed JWT with a seven-day expiry and returns the user and token.
7. If they do not match, the API returns an authentication error. The frontend does not invent a mock student account.

## 4. What is a password hash?

A password hash is a one-way representation produced by a password-hashing algorithm. The application stores the hash rather than the original password. During login, bcrypt checks whether the entered password matches the stored hash. The application should never log or store plain-text passwords.

## 5. What is a JWT?

A JSON Web Token (JWT) is a signed token that represents an authenticated session. The backend signs it with the private `JWT_SECRET`; protected API routes verify the signature and expiry before accepting it. The secret must remain on the server and must never be placed in frontend code or committed to GitHub.

## 6. Local setup

From the project root:

```bash
npm install
```

Copy `backend/.env.example` to `backend/.env`. Generate a private secret:

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Paste the generated value into `backend/.env` as `JWT_SECRET`. Keep that file private.

Start the backend in one terminal:

```bash
npm run server
```

Start the frontend in another terminal:

```bash
npm run dev
```

The frontend uses `http://localhost:5000/api` by default. If the backend runs elsewhere, set `VITE_API_BASE_URL` in the frontend environment.

## 7. Important limitations still remaining

This is an improved development prototype, not a production-ready authentication system.

- The JSON file database is for local development and is not suitable for concurrent production traffic or reliable multi-instance hosting.
- Rate limiting, email verification, account lockout/abuse controls, password reset delivery, and refresh-token/session revocation are not implemented.
- JWTs are stored in browser storage. A production design should assess XSS risk and consider secure, HttpOnly, SameSite cookies with CSRF protection.
- HTTPS, security headers, stricter CORS policy, database backups, monitoring, and a security review are needed before public deployment.
- Some dashboard profile fields and course progress are still prototype/local data; do not treat them as verified student records.
- Coding evaluation is not a production-grade sandboxed code execution service.

## 8. Files to study

- `src/pages/AuthPages.jsx` — login and signup form UI.
- `src/hooks/useAuth.jsx` — React authentication context and app-wide user state.
- `src/services/authService.js` — frontend API calls and session storage.
- `backend/src/routes/auth.js` — registration, login, and current-user API routes.
- `backend/src/auth.js` — bcrypt password hashing, JWT signing, and token verification.
- `backend/src/db.js` — development JSON database read/write functions.
- `backend/src/server.js` — Express server, middleware, CORS, and API route mounting.
- `backend/.env.example` — names of required local environment variables (not real secrets).
- `.gitignore` — files and folders that should not be committed.
