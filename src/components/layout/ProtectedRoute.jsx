import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Shows spinner while checking auth, then redirects if not logged in
export function ProtectedRoute({ children }) {
  const { user, loading } = useSelector((s) => s.auth);
  if (loading) return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );
  return user ? children : <Navigate to="/login" replace />;
}

export function AdminRoute({ children }) {
  const { user, loading } = useSelector((s) => s.auth);
  if (loading) return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

// Public routes — render immediately, redirect ONLY after auth confirms user is logged in
// Never block with a spinner — this causes the register/login hang
export function GuestRoute({ children }) {
  const { user, loading } = useSelector((s) => s.auth);
  // If still loading, render children anyway (public pages are safe to show)
  // If done loading and user exists, redirect to dashboard
  if (!loading && user) return <Navigate to="/dashboard" replace />;
  return children;
}
