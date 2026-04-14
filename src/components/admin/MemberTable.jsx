import { useState } from 'react';
import { updateUser, getAllUsers } from '@/services/userService';
import { Trash2, Edit2, Search } from 'lucide-react';
import Button from '@/components/ui/Button';
import { getLevelConfig } from '@/theme/levelConfig';
import toast from 'react-hot-toast';

export default function MemberTable({ members, onRefresh }) {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  const filtered = members.filter(
    (m) => m.name?.toLowerCase().includes(search.toLowerCase()) ||
           m.email?.toLowerCase().includes(search.toLowerCase())
  );

  const handleRoleToggle = async (uid, currentRole) => {
    const newRole = currentRole === 'admin' ? 'member' : 'admin';
    await updateUser(uid, { role: newRole });
    toast.success(`Role updated to ${newRole}`);
    onRefresh();
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search members..."
          className="w-full bg-dark-700 border border-dark-500 rounded-xl pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500"
        />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-dark-500">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-dark-700 border-b border-dark-500">
              {['Name', 'Email', 'Level', 'Goal', 'Sessions', 'Role', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-gray-400 font-medium text-xs uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-600">
            {filtered.map((m) => {
              const cfg = getLevelConfig(m.level);
              return (
                <tr key={m.uid} className="bg-dark-800 hover:bg-dark-700 transition-colors">
                  <td className="px-4 py-3 text-white font-medium">{m.name || '—'}</td>
                  <td className="px-4 py-3 text-gray-400">{m.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${cfg.badge}`}>
                      {cfg.emoji} {cfg.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 capitalize">{m.goal || '—'}</td>
                  <td className="px-4 py-3 text-gray-400">{m.totalSessions || 0}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.role === 'admin' ? 'bg-red-500/20 text-red-400' : 'bg-gray-500/20 text-gray-400'}`}>
                      {m.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleRoleToggle(m.uid, m.role)}
                        className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                        title="Toggle admin"
                      >
                        <Edit2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 py-8 text-sm">No members found</p>
        )}
      </div>
    </div>
  );
}
