import { useEffect, useMemo, useState, lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { Toaster } from './components/ui/toaster'
import { ToastProvider } from '@/hooks/use-toast'

// A more polished fallback that mimics the page layout
const PageLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-slate-50 dark:bg-slate-950">
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600/20 border-t-emerald-600" />
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 animate-pulse">Initializing Portal...</p>
    </div>
  </div>
)

const DashboardPage = lazy(() => import('./pages/dashboard'))
const UserListPage = lazy(() => import('./pages/users/UserListPage'))
const UserFormPage = lazy(() => import('./pages/users/UserFormPage'))
const UserProfilePage = lazy(() => import('./pages/users/UserProfilePage'))
const CohortsOverviewPage = lazy(() => import('./pages/cohorts/CohortsOverviewPage'))
const CourseListPage = lazy(() => import('./pages/courses/CourseListPage'))
const CourseBuilderPage = lazy(() => import('./pages/courses/CourseBuilderPage'))
const CourseDetailPage = lazy(() => import('./pages/courses/CourseDetailPage'))
const AssignmentManagementPage = lazy(() => import('./pages/courses/AssignmentManagementPage'))
const AssessmentBuilderPage = lazy(() => import('./pages/courses/AssessmentBuilderPage'))
const ReportsDashboardPage = lazy(() => import('./pages/reports/ReportsDashboardPage'))
const LearningReportsPage = lazy(() => import('./pages/reports/LearningReportsPage'))
const IntegrityReportsPage = lazy(() => import('./pages/reports/IntegrityReportsPage'))
const UserActivityReportsPage = lazy(() => import('./pages/reports/UserActivityReportsPage'))
const NotificationsCenterPage = lazy(() => import('./pages/notifications/NotificationsCenterPage'))
const AdminSettingsPage = lazy(() => import('./pages/settings/AdminSettingsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const AuditPage = lazy(() => import('./pages/AuditPage'))
const ProgressOverviewPage = lazy(() => import('./pages/ProgressOverviewPage'))
const StaffProgressDetailPage = lazy(() => import('./pages/users/StaffProgressDetailPage'))
const VerificationPage = lazy(() => import('./pages/VerificationPage'))
const FlaggedSessionsPage = lazy(() => import('./pages/verification/FlaggedSessionsPage'))
const FlaggedSessionDetailPage = lazy(() => import('./pages/verification/FlaggedSessionDetailPage'))
const CertificateManagementPage = lazy(() => import('./pages/certificates/CertificateManagementPage'))
const CertificateDetailPage = lazy(() => import('./pages/certificates/CertificateDetailPage'))
const CohortFormPage = lazy(() => import('./pages/cohorts/CohortFormPage'))
const CohortDetailPage = lazy(() => import('./pages/cohorts/CohortDetailPage'))
const AssignCoursePage = lazy(() => import('./pages/cohorts/AssignCoursePage'))

// Enterprise Module Pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const MfaSetupPage = lazy(() => import('./pages/auth/MfaSetupPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'))
const RolesPermissionsPage = lazy(() => import('./pages/admin/RolesPermissionsPage'))
const DepartmentManagementPage = lazy(() => import('./pages/organization/DepartmentManagementPage'))
const UserImportPage = lazy(() => import('./pages/users/UserImportPage'))
const MediaVaultPage = lazy(() => import('./pages/courses/MediaVaultPage'))
const BroadcastManagerPage = lazy(() => import('./pages/comms/BroadcastManagerPage'))
const TicketDashboardPage = lazy(() => import('./pages/support/TicketDashboardPage'))
const CustomReportBuilderPage = lazy(() => import('./pages/reports/CustomReportBuilderPage'))
const IntegrationsPage = lazy(() => import('./pages/settings/IntegrationsPage'))

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const stored = window.localStorage.getItem('nysc-theme') as 'light' | 'dark' | null
    if (stored) {
      setTheme(stored)
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      setTheme('dark')
    }
  }, [])

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('nysc-theme', theme)
  }, [theme])

  const notifications = useMemo(() => 4, [])

  return (
    <BrowserRouter>
      <ToastProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public & Authentication Routes (Standalone) */}
          <Route path='auth'>
            <Route path='login' element={<LoginPage />} />
            <Route path='mfa-setup' element={<MfaSetupPage />} />
            <Route path='forgot-password' element={<ForgotPasswordPage />} />
            <Route path='reset-password' element={<ResetPasswordPage />} />
          </Route>

          <Route
            path='/'
            element={<Shell theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} notifications={notifications} />}
          >
            <Route index element={<Navigate to='/dashboard' replace />} />
            <Route path='dashboard' element={<DashboardPage />} />
            <Route path='users' element={<UserListPage />} />
            <Route path='users/import' element={<UserImportPage />} />
            <Route path='users/new' element={<UserFormPage />} />
            <Route path='users/:id' element={<UserProfilePage />} />
            <Route path='admin/roles' element={<RolesPermissionsPage />} />
            <Route path='organization/departments' element={<DepartmentManagementPage />} />
            <Route path='cohorts' element={<CohortsOverviewPage />} />
            <Route path='cohorts/new' element={<CohortFormPage />} />
            <Route path='cohorts/:cohortId' element={<CohortDetailPage />} />
            <Route path='cohorts/:cohortId/assign' element={<AssignCoursePage />} />
            <Route path='courses' element={<CourseListPage />} />
            <Route path='courses/media-vault' element={<MediaVaultPage />} />
            <Route path='courses/new' element={<CourseBuilderPage />} />
            <Route path='courses/:courseId' element={<CourseDetailPage />} />
            <Route path='courses/:courseId/assignments' element={<AssignmentManagementPage />} />
            <Route path='courses/:courseId/assessments' element={<AssessmentBuilderPage />} />
            <Route path='comms/broadcast' element={<BroadcastManagerPage />} />
            <Route path='support/tickets' element={<TicketDashboardPage />} />
            <Route path='progress' element={<ProgressOverviewPage />} />
            <Route path='progress/:staffId' element={<StaffProgressDetailPage />} />
            <Route path='verification' element={<VerificationPage />} />
            <Route path='verification/flagged' element={<FlaggedSessionsPage />} />
            <Route path='verification/flagged/:id' element={<FlaggedSessionDetailPage />} />
            <Route path='certificates' element={<CertificateManagementPage />} />
            <Route path='certificates/:certificateId' element={<CertificateDetailPage />} />
            <Route path='reports' element={<ReportsDashboardPage />} />
            <Route path='reports/builder' element={<CustomReportBuilderPage />} />
            <Route path='reports/learning' element={<LearningReportsPage />} />
            <Route path='reports/integrity' element={<IntegrityReportsPage />} />
            <Route path='reports/activity' element={<UserActivityReportsPage />} />
            <Route path='audit' element={<AuditPage />} />
            <Route path='notifications' element={<NotificationsCenterPage />} />
            <Route path='settings' element={<AdminSettingsPage />} />
            <Route path='settings/integrations' element={<IntegrationsPage />} />
            <Route path='*' element={<NotFoundPage />} />
          </Route>
        </Routes>
        <Toaster />
      </Suspense>
    </ToastProvider>
    </BrowserRouter>
  )
}

export default App
