import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { Layout } from './components/layout/Layout';

import Login from './modules/login/Login';

import StudentDashboard from './modules/student/StudentDashboard';
import StudentProfile from './modules/student/StudentProfile';
import Enrollment from './modules/student/Enrollment';
import Schedule from './modules/student/Schedule';
import Grades from './modules/student/Grades';
import AccountStatement from './modules/student/AccountStatement';
import AcademicHistory from './modules/student/AcademicHistory';

import TeacherDashboard from './modules/teacher/TeacherDashboard';
import CourseManagement from './modules/teacher/CourseManagement';
import Attendance from './modules/teacher/Attendance';
import GradeManager from './modules/teacher/GradeManager';

import AdminDashboard from './modules/admin/AdminDashboard';
import StudentManager from './modules/admin/StudentManager';
import TeacherManager from './modules/admin/TeacherManager';
import CourseManager from './modules/admin/CourseManager';
import AcademicPeriodManager from './modules/admin/AcademicPeriodManager';

import FinanceDashboard from './modules/finance/FinanceDashboard';
import PaymentProcessor from './modules/finance/PaymentProcessor';
import PaymentHistory from './modules/finance/PaymentHistory';

import ExecutiveDashboard from './modules/executive/ExecutiveDashboard';

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Layout allowedRoles={['student']} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/student/dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="enrollment" element={<Enrollment />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="grades" element={<Grades />} />
        <Route path="account" element={<AccountStatement />} />
        <Route path="history" element={<AcademicHistory />} />
      </Route>

      <Route
        path="/teacher"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <Layout allowedRoles={['teacher']} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/teacher/dashboard" replace />} />
        <Route path="dashboard" element={<TeacherDashboard />} />
        <Route path="courses" element={<CourseManagement />} />
        <Route path="course/:courseId/attendance" element={<Attendance />} />
        <Route path="course/:courseId/grades" element={<GradeManager />} />
        <Route path="courses/:courseId/attendance" element={<Attendance />} />
        <Route path="courses/:courseId/grades" element={<GradeManager />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Layout allowedRoles={['admin']} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="students" element={<StudentManager />} />
        <Route path="teachers" element={<TeacherManager />} />
        <Route path="courses" element={<CourseManager />} />
        <Route path="periods" element={<AcademicPeriodManager />} />
      </Route>

      <Route
        path="/finance"
        element={
          <ProtectedRoute allowedRoles={['finance']}>
            <Layout allowedRoles={['finance']} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/finance/dashboard" replace />} />
        <Route path="dashboard" element={<FinanceDashboard />} />
        <Route path="payments" element={<PaymentProcessor />} />
        <Route path="history" element={<PaymentHistory />} />
      </Route>

      <Route
        path="/executive"
        element={
          <ProtectedRoute allowedRoles={['executive']}>
            <Layout allowedRoles={['executive']} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/executive/dashboard" replace />} />
        <Route path="dashboard" element={<ExecutiveDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}
