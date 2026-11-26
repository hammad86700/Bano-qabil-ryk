import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ChatbotWidget } from './components/chatbot/ChatbotWidget';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { AdminLayout } from './components/layout/AdminLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { CoursesPage } from './pages/public/CoursesPage';
import { CourseDetailPage } from './pages/public/CourseDetailPage';
import { AdmissionsPage } from './pages/public/AdmissionsPage';
import { AdmissionProcessPage } from './pages/public/AdmissionProcessPage';
import { AnnouncementsPage } from './pages/public/AnnouncementsPage';
import { ContactPage } from './pages/public/ContactPage';
import { FAQPage } from './pages/public/FAQPage';
import { TrackApplicationPage } from './pages/public/TrackApplicationPage';
import { VerifyCertificatePage } from './pages/public/VerifyCertificatePage';
import { ApplyPage } from './pages/public/ApplyPage';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

// Admin & Staff Dashboard Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { ApplicationsQueuePage } from './pages/admin/ApplicationsQueuePage';
import { CourseManagementPage } from './pages/admin/CourseManagementPage';
import { BatchesManagementPage } from './pages/admin/BatchesManagementPage';
import { AttendanceManagementPage } from './pages/admin/AttendanceManagementPage';
import { FinancialManagementPage } from './pages/admin/FinancialManagementPage';
import { CertificatesRegistryPage } from './pages/admin/CertificatesRegistryPage';
import { StudentDirectoryPage } from './pages/admin/StudentDirectoryPage';
import { WebsiteCMSPage } from './pages/admin/WebsiteCMSPage';
import { ReportsPage } from './pages/admin/ReportsPage';

// Teacher & Student Portals
import { TeacherDashboardPage } from './pages/teacher/TeacherDashboardPage';
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* 1. PUBLIC WEBSITE ENVIRONMENT */}
            <Route
              path="/*"
              element={
                <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
                  <Navbar />
                  <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/courses" element={<CoursesPage />} />
                    <Route path="/courses/:slug" element={<CourseDetailPage />} />
                    <Route path="/admissions" element={<AdmissionsPage />} />
                    <Route path="/admission-process" element={<AdmissionProcessPage />} />
                    <Route path="/announcements" element={<AnnouncementsPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/faqs" element={<FAQPage />} />
                    <Route path="/track" element={<TrackApplicationPage />} />
                    <Route path="/verify-certificate" element={<VerifyCertificatePage />} />
                    <Route path="/apply" element={<ApplyPage />} />
                    <Route path="/auth/login" element={<LoginPage />} />
                    <Route path="/auth/register" element={<RegisterPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
                <Footer />
                <ChatbotWidget />
              </div>
            }
          />

          {/* 2. ADMIN & STAFF MANAGEMENT PORTAL */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['super_admin', 'institute_admin', 'admission_officer', 'accountant']}>
                <AdminLayout>
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboardPage />} />
                    <Route path="applications" element={<ApplicationsQueuePage />} />
                    <Route path="courses" element={<CourseManagementPage />} />
                    <Route path="batches" element={<BatchesManagementPage />} />
                    <Route path="attendance" element={<AttendanceManagementPage />} />
                    <Route path="payments" element={<FinancialManagementPage />} />
                    <Route path="certificates" element={<CertificatesRegistryPage />} />
                    <Route path="students" element={<StudentDirectoryPage />} />
                    <Route path="staff" element={<StudentDirectoryPage />} />
                    <Route path="examinations" element={<ReportsPage />} />
                    <Route path="announcements" element={<AnnouncementsPage />} />
                    <Route path="cms" element={<WebsiteCMSPage />} />
                    <Route path="reports" element={<ReportsPage />} />
                    <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                  </Routes>
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          {/* 3. TEACHER DASHBOARD PORTAL */}
          <Route
            path="/teacher/*"
            element={
              <ProtectedRoute allowedRoles={['teacher', 'super_admin', 'institute_admin']}>
                <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors">
                  <Navbar />
                  <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                    <Routes>
                      <Route path="dashboard" element={<TeacherDashboardPage />} />
                      <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              </ProtectedRoute>
            }
          />

          {/* 4. STUDENT DASHBOARD PORTAL */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute allowedRoles={['student', 'super_admin']}>
                <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors">
                  <Navbar />
                  <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                    <Routes>
                      <Route path="dashboard" element={<StudentDashboardPage />} />
                      <Route path="*" element={<Navigate to="/student/dashboard" replace />} />
                    </Routes>
                  </main>
                  <Footer />
                  <ChatbotWidget />
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
  );
}

export default App;
