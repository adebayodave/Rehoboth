import { Navigate, Route, Routes } from 'react-router-dom'
import { LayoutPublic } from './layouts/LayoutPublic'
import { LayoutStudent } from './layouts/LayoutStudent'
import { LayoutAdmin } from './layouts/LayoutAdmin'
import { HomePage } from './pages/public/HomePage'
import { AboutPage } from './pages/public/AboutPage'
import { GalleryPage } from './pages/public/GalleryPage'
import { NewsPage } from './pages/public/NewsPage'
import { ContactPage } from './pages/public/ContactPage'
import { AdmissionPage } from './pages/public/AdmissionPage'
import { StudentLoginPage } from './pages/student/StudentLoginPage'
import { StudentDashboardPage } from './pages/student/StudentDashboardPage'
import { ResultPrintPage } from './pages/student/ResultPrintPage'
import { AdminLoginPage } from './pages/admin/AdminLoginPage'
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { StudentProtectedRoute } from './routes/StudentProtectedRoute'
import { AdminProtectedRoute } from './routes/AdminProtectedRoute'

export default function App() {
  return (
    <Routes>
      <Route element={<LayoutPublic />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admission" element={<AdmissionPage />} />
        <Route path="/login" element={<StudentLoginPage />} />
      </Route>

      <Route element={<StudentProtectedRoute />}>
        <Route path="/dashboard/student" element={<LayoutStudent />}>
          <Route index element={<StudentDashboardPage />} />
        </Route>
      </Route>

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route element={<AdminProtectedRoute />}>
        <Route path="/admin/dashboard" element={<LayoutAdmin />}>
          <Route index element={<AdminDashboardPage />} />
        </Route>
      </Route>

      <Route path="/result-print" element={<ResultPrintPage />} />

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}
