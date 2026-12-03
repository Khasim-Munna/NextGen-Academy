import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';
import { MainLayout, AuthLayout, PracticeLayout, LearningLayout } from './layouts/AppLayouts';

// Pages
import { Home } from './pages/Home';
import { Practice } from './pages/Practice';
import { CodingIDE } from './pages/CodingIDE';
import { QuizArena } from './pages/QuizArena';
import { Branches } from './pages/Branches';
import { Resources } from './pages/Resources';
import { Gate } from './pages/Gate';
import { About } from './pages/About';
import { Dashboard } from './pages/Dashboard';
import { Waitlist } from './pages/Waitlist';
import { GetStarted } from './pages/GetStarted';
import { Login, Signup, ForgotPassword } from './pages/AuthPages';
import { NotFound } from './pages/NotFound';
import { Courses } from './pages/Courses';
import { CourseDetail } from './pages/CourseDetail';
import { CourseLearn } from './pages/CourseLearn';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Dedicated Learning Lab — no global website navigation/footer */}
            <Route element={<LearningLayout />}>
              <Route path="/courses/:courseId/learn" element={<CourseLearn />} />
            </Route>

            {/* Main Website Flow */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              
              {/* Practice Hub */}
              <Route path="/practice" element={<Practice />} />

              {/* Dedicated Course Hub */}
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:courseId" element={<CourseDetail />} />

              {/* Engineering Branch Curriculums & Roadmaps */}
              <Route path="/branches" element={<Branches />} />
              <Route path="/branches/:branchId" element={<Branches />} />
              <Route path="/learn" element={<Navigate to="/branches" replace />} />
              <Route path="/learn/:category" element={<Navigate to="/branches" replace />} />

              {/* Resources / Knowledge Vault */}
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/:category" element={<Resources />} />

              {/* Portal pages */}
              <Route path="/gate" element={<Gate />} />
              <Route path="/about" element={<About />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/waitlist" element={<Waitlist />} />
              <Route path="/get-started" element={<GetStarted />} />

              {/* 404 Fallback inside MainLayout */}
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Standalone Distraction-Free Coding IDE & Quiz Arena */}
            <Route element={<PracticeLayout />}>
              <Route path="/practice/coding" element={<CodingIDE />} />
              <Route path="/practice/coding/:problemId" element={<CodingIDE />} />
              <Route path="/practice/quiz" element={<QuizArena />} />
              <Route path="/practice/quiz/:quizId" element={<QuizArena />} />
            </Route>

            {/* Clean Auth Flow */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
