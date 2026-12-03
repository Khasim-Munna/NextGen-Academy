# 🚀 NextGen Academy
### Learn. Build. Grow.

**NextGen Academy** is a web-based learning platform designed to help students develop technical skills, practice programming, prepare for competitive examinations, and explore structured engineering learning paths.

The platform brings together interactive courses, coding practice, quizzes, engineering roadmaps, academic resources, and student progress tracking in one place.

---

## 📌 Project Overview

Students often use multiple platforms for learning programming, preparing for examinations, finding academic resources, and tracking their progress.

NextGen Academy aims to bring these learning activities together through a structured and interactive educational platform.

The platform provides learning resources for engineering students, with a focus on practical programming, technical knowledge, assessments, and career-oriented preparation.

## 🎯 Problem Statement

Students frequently face challenges such as:

- Difficulty finding structured learning paths.
- Limited opportunities for practical coding practice.
- Learning resources distributed across multiple platforms.
- Difficulty tracking learning progress.
- Lack of organized engineering subject resources.
- Challenges preparing for competitive examinations.
- Limited access to interactive assessments and coding exercises.

## 💡 Proposed Solution

NextGen Academy provides a centralized learning environment where students can:

- Learn programming through structured courses.
- Practice coding challenges.
- Test their knowledge through interactive quizzes.
- Explore engineering branch roadmaps.
- Access academic learning resources.
- Prepare for GATE-related subjects.
- Monitor learning activities and progress.

---

## ✨ Key Features

### 1. Interactive Learning Platform

- Structured programming lessons.
- HTML, CSS, and JavaScript learning modules.
- Theory and practical examples.
- Multiple-choice questions (MCQs).
- Coding exercises.
- Live code preview.
- Reference solutions.
- Lesson completion indicators.
- Learning progress interface.

### 2. Coding Practice

- Programming challenge catalogue.
- Problem descriptions and examples.
- Difficulty-based filtering.
- Category-based browsing.
- Starter code interface.
- Output console interface.
- Sample feedback and coding exercise workflows.

### 3. Quiz Arena

- Subject-based quizzes.
- Multiple-choice assessments.
- Timed quiz interface.
- Question navigation.
- Question flagging.
- Score reports.
- Answer explanations.

### 4. Engineering Roadmaps

Structured learning resources for different engineering branches:

- Computer Science and Engineering (CSE).
- Electronics and Communication Engineering (ECE).
- Mechanical Engineering.
- Civil Engineering.

Includes subject information, technical skills, career-related learning areas, and project-oriented guidance.

### 5. GATE Preparation

Dedicated preparation sections for:

- GATE Computer Science and Information Technology (CSE).
- GATE Electronics and Communication Engineering (ECE).

Includes subject topics, preparation resources, and a score estimation interface.

### 6. Academic Resources

- Lecture notes.
- Important formulas.
- Practice tests.
- Research paper guides.
- Subject-based resources.
- Search and category browsing.

### 7. Student Dashboard

- Student dashboard interface.
- Course enrolment interface.
- Learning progress indicators.
- Course-related information.
- Student account interface.

### 8. Authentication and Backend Prototype

- Registration and login workflows.
- JWT-based authentication implementation.
- Password hashing using bcrypt.
- Student-related API routes.
- Course and enrolment endpoints.
- Learning progress endpoints.
- Quiz attempt endpoints.
- Waitlist functionality.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 18 |
| Programming Language | JavaScript |
| Markup | HTML5 |
| Styling | CSS3 |
| Build Tool | Vite |
| Routing | React Router DOM |
| Icons | Lucide React |
| UI Effects | Canvas Confetti |
| Backend | Node.js |
| Backend Framework | Express.js |
| API | REST API |
| Authentication | JWT |
| Password Security | bcrypt |
| Development Data | JSON-based storage |
| Browser Storage | Local Storage |
| Development Tools | VS Code, Git, GitHub, npm |

---

## 🏗️ Project Architecture

The project follows a frontend and backend structure.

```text
NextGen-Academy/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── sections/
│   ├── layouts/
│   ├── hooks/
│   ├── services/
│   ├── data/
│   └── styles/
│
├── backend/
│   ├── routes/
│   ├── services/
│   ├── data/
│   ├── auth.js
│   ├── db.js
│   ├── seed.js
│   └── server.js
│
├── docs/
│
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following:

- Node.js
- npm
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### Step 2: Open the Project

```bash
cd NextGen-Academy
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root if required by the application.

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Use the actual environment configuration required by the project.

### Step 5: Start the Frontend

```bash
npm run dev
```

### Step 6: Start the Backend

Open another terminal and run:

```bash
npm run server
```

The frontend and backend can now be tested locally.

---

## 📸 Screenshots

Screenshots of the application can be added here.

### Homepage
<!-- Add homepage screenshot -->

### Student Dashboard
<!-- Add dashboard screenshot -->

### Interactive Learning
<!-- Add learning module screenshot -->

### Coding Practice
<!-- Add coding practice screenshot -->

### Quiz Arena
<!-- Add quiz screenshot -->

---

## 🔒 Security and Development Notes

- Authentication and backend functionality are currently part of a development prototype.
- JSON-based storage is intended for development and demonstration, not production-scale data management.
- Some learning progress is maintained through browser Local Storage.
- Coding exercise feedback is currently prototype-based and should not be considered a production-grade code execution environment.
- Production deployment requires further security testing, persistent database integration, and backend improvements.
- Never commit real credentials, private keys, or sensitive environment files to the repository.

---

## 🚧 Development Status

NextGen Academy is an evolving educational technology project.

The current implementation includes frontend learning interfaces, engineering resources, coding practice, quizzes, student dashboard functionality, and a backend prototype.

Additional development and testing are required before production deployment.

---

## 🔮 Future Enhancements

Planned areas for further development include:

- Firebase integration.
- Improved student authentication.
- Persistent cloud database.
- Advanced student dashboard.
- Improved learning progress analytics.
- Additional programming languages.
- More DSA practice problems.
- Expanded engineering courses.
- Advanced quiz and assessment systems.
- Production-grade coding evaluation.
- Mobile-responsive improvements.
- Performance and security optimization.

---

## 📚 Documentation

Additional project documentation and API information can be maintained in the `docs/` directory.

---

## 📄 License

This project does not currently specify an open-source license. All rights are reserved unless a license is added to the repository.
