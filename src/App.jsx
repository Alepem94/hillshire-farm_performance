import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard/hillshire/overview" replace />} />
        <Route path="/dashboard/hillshire/*" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/dashboard/hillshire/overview" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
