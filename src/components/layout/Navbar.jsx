import { Menu, Bell, Zap } from 'lucide-react';
import { useSelector } from 'react-redux';
import { getLevelConfig } from '@/theme/levelConfig';

export default function Navbar({ onMenuClick }) {
  const user = useSelector((s) => s.auth.user);
  const cfg = getLevelConfig(user?.level || 'beginner');

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 h-16 bg-dark-900/80 backdrop-blur-md border-b border-dark-600 z-20 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-400 hover:text-white transition-colors p-1"
        >
          <Menu size={22} />
        </button>
        <div className="lg:hidden flex items-center gap-2">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${cfg.bg}`}>
            <Zap size={14} className={cfg.text} />
          </div>
          <span className="text-white font-bold font-display">FitForge</span>
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <button className="text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
          {user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
      </div>
    </header>
  );
}
