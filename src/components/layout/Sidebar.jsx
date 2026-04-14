import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useAuth } from '@/hooks/useAuth';
import { getLevelConfig } from '@/theme/levelConfig';
import {
  LayoutDashboard, Dumbbell, UtensilsCrossed, User,
  Shield, LogOut, X, Zap,
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/workouts',  icon: Dumbbell,         label: 'Workouts' },
  { to: '/diet',      icon: UtensilsCrossed,  label: 'Nutrition' },
  { to: '/profile',   icon: User,             label: 'Profile' },
];

export default function Sidebar({ open, onClose }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const level = user?.level || 'beginner';
  const cfg = getLevelConfig(level);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    onClose?.();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 z-30 lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed top-0 left-0 h-full w-72 bg-dark-800 border-r border-dark-600 z-40 flex flex-col"
            initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            <SidebarContent user={user} cfg={cfg} navItems={navItems} onClose={onClose} onSignOut={handleSignOut} />
          </motion.aside>
        </>
      )}
      {/* Desktop always-visible */}
      <aside className="hidden lg:flex fixed top-0 left-0 h-full w-64 bg-dark-800 border-r border-dark-600 z-40 flex-col">
        <SidebarContent user={user} cfg={cfg} navItems={navItems} onSignOut={handleSignOut} />
      </aside>
    </AnimatePresence>
  );
}

function SidebarContent({ user, cfg, navItems, onClose, onSignOut }) {
  return (
    <>
      {/* Logo */}
      <div className="p-5 border-b border-dark-600 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${cfg.bg}`}>
            <Zap size={18} className={cfg.text} />
          </div>
          <span className="text-white font-bold text-lg font-display">FitForge</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-gray-400 hover:text-white lg:hidden">
            <X size={20} />
          </button>
        )}
      </div>

      {/* User info */}
      {user && (
        <div className={`mx-4 mt-4 p-3 rounded-xl ${cfg.bg} ${cfg.border} border`}>
          <p className="text-white font-semibold text-sm truncate">{user.name || user.email}</p>
          <span className={`text-xs ${cfg.text} font-medium`}>{cfg.emoji} {cfg.label}</span>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 mt-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
               ${isActive
                ? `${cfg.bg} ${cfg.text} ${cfg.border} border`
                : 'text-gray-400 hover:text-white hover:bg-dark-700'}`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 w-1 h-6 rounded-r-full"
                    style={{ backgroundColor: cfg.accentHex }}
                  />
                )}
                <Icon size={18} />
                {label}
              </>
            )}
          </NavLink>
        ))}
        {user?.role === 'admin' && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
               ${isActive ? 'bg-red-500/10 text-red-400 border border-red-500/30' : 'text-gray-400 hover:text-white hover:bg-dark-700'}`
            }
          >
            <Shield size={18} /> Admin
          </NavLink>
        )}
      </nav>

      {/* Sign out */}
      <div className="p-4 border-t border-dark-600">
        <button
          onClick={onSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </>
  );
}
