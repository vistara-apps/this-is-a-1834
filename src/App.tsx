import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import CreateEvent from './pages/CreateEvent'
import EventDetails from './pages/EventDetails'
import EventHub from './pages/EventHub'
import Analytics from './pages/Analytics'
import Login from './pages/Login'
import { useAuth } from './hooks/useAuth'

function AppContent() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-bg">
        <AppContent />
        {/* Public Event Hub Route */}
        <Routes>
          <Route path="/hub/:eventId" element={<EventHub />} />
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App