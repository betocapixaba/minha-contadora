import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import BottomNav from './components/BottomNav'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import History from './pages/History'
import AddManual from './pages/AddManual'
import Goals from './pages/Goals'
import Profile from './pages/Profile'

function PrivateLayout({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-violet-500" />
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  return (
    <>
      {children}
      <BottomNav />
    </>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<PrivateLayout><Dashboard /></PrivateLayout>} />
      <Route path="/historico" element={<PrivateLayout><History /></PrivateLayout>} />
      <Route path="/adicionar" element={<PrivateLayout><AddManual /></PrivateLayout>} />
      <Route path="/metas" element={<PrivateLayout><Goals /></PrivateLayout>} />
      <Route path="/perfil" element={<PrivateLayout><Profile /></PrivateLayout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
