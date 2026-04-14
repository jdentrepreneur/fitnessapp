import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { ProtectedRoute, AdminRoute, GuestRoute } from '@/components/layout/ProtectedRoute';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import Landing from '@/pages/Landing';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import Workouts from '@/pages/Workouts';
import Diet from '@/pages/Diet';
import Profile from '@/pages/Profile';
import Admin from '@/pages/Admin';

const AUTH_ROUTES = ['/', '/login', '/register'];

export default function App() {
  useAuth(); // subscribes to Firebase auth state
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isAuthRoute = AUTH_ROUTES.includes(location.pathname);

  return (
    <div className="dark bg-dark-900 min-h-screen font-sans">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1a1a24', color: '#fff', border: '1px solid #2e2e3e', borderRadius: 12 },
        }}
      />

      {!isAuthRoute && (
        <>
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
        </>
      )}

      <main className={`${!isAuthRoute ? 'lg:pl-64 pt-16' : ''} ${!isAuthRoute ? 'p-4 lg:p-6' : ''}`}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            {/* Public */}
            <Route path="/" element={<GuestRoute><Landing /></GuestRoute>} />
            <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
            <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

            {/* Protected */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/workouts"  element={<ProtectedRoute><Workouts /></ProtectedRoute>} />
            <Route path="/diet"      element={<ProtectedRoute><Diet /></ProtectedRoute>} />
            <Route path="/profile"   element={<ProtectedRoute><Profile /></ProtectedRoute>} />

            {/* Admin */}
            <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}
