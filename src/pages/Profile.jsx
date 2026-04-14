import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import PageWrapper from '@/components/layout/PageWrapper';
import { getLevelConfig, LEVEL_CONFIG } from '@/theme/levelConfig';
import { updateUser } from '@/services/userService';
import { setUser } from '@/store/authSlice';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { useWorkouts } from '@/hooks/useWorkouts';

const GOALS = [
  { value: 'weight_loss', label: '⚖️ Weight Loss' },
  { value: 'muscle_gain', label: '💪 Muscle Gain' },
  { value: 'maintenance', label: '🎯 Maintenance' },
];

export default function Profile() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const cfg = getLevelConfig(user?.level);
  const { logs } = useWorkouts(user?.uid, user?.level);
  const [saving, setSaving] = useState(false);
  const [editLevel, setEditLevel] = useState(user?.level || 'beginner');

  const { register, handleSubmit, formState: { isDirty } } = useForm({
    defaultValues: {
      name: user?.name || '',
      age: user?.age || '',
      weight: user?.weight || '',
      height: user?.height || '',
      goal: user?.goal || 'maintenance',
    },
  });

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const updates = { ...data, level: editLevel, age: Number(data.age) || null, weight: Number(data.weight) || null, height: Number(data.height) || null };
      await updateUser(user.uid, updates);
      dispatch(setUser({ ...user, ...updates }));
      toast.success('Profile updated!');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageWrapper>
      <div className="space-y-6 max-w-xl">
        <h1 className="text-2xl font-bold text-white font-display">Profile</h1>

        {/* Avatar card */}
        <div className={`${cfg.bg} ${cfg.border} border rounded-2xl p-6 flex items-center gap-5`}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg"
            style={{ boxShadow: `0 0 30px ${cfg.accentHex}44` }}
          >
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </motion.div>
          <div>
            <h2 className="text-white font-bold text-xl font-display">{user?.name}</h2>
            <p className="text-gray-400 text-sm">{user?.email}</p>
            <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.badge}`}>
              {cfg.emoji} {cfg.label}
            </span>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Streak', value: `${user?.streak || 0}d`, icon: '🔥' },
            { label: 'Sessions', value: user?.totalSessions || 0, icon: '💪' },
            { label: 'This Week', value: logs.filter((l) => {
              const d = l.date?.toDate ? l.date.toDate() : new Date(l.date);
              return (Date.now() - d.getTime()) < 7 * 86400000;
            }).length, icon: '📅' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="bg-dark-700 border border-dark-500 rounded-xl p-3 text-center">
              <p className="text-2xl mb-1">{icon}</p>
              <p className="text-white font-bold">{value}</p>
              <p className="text-gray-500 text-xs">{label}</p>
            </div>
          ))}
        </div>

        {/* Edit form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-white font-semibold">Personal Info</h2>
          {[
            { key: 'name',   label: 'Full Name',    type: 'text'   },
            { key: 'age',    label: 'Age',          type: 'number' },
            { key: 'weight', label: 'Weight (kg)',  type: 'number' },
            { key: 'height', label: 'Height (cm)',  type: 'number' },
          ].map(({ key, label, type }) => (
            <div key={key}>
              <label className="text-gray-400 text-sm mb-1.5 block">{label}</label>
              <input {...register(key)} type={type}
                className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors" />
            </div>
          ))}
          <div>
            <label className="text-gray-400 text-sm mb-1.5 block">Goal</label>
            <select {...register('goal')} className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none">
              {GOALS.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
            </select>
          </div>

          {/* Level selector */}
          <div>
            <label className="text-gray-400 text-sm mb-3 block">Fitness Level</label>
            <div className="space-y-2">
              {Object.entries(LEVEL_CONFIG).map(([lvl, lCfg]) => (
                <button key={lvl} type="button"
                  onClick={() => setEditLevel(lvl)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                    editLevel === lvl ? `${lCfg.bg} ${lCfg.border} border-2` : 'bg-dark-700 border-dark-500 border'
                  }`}
                >
                  <span>{lCfg.emoji}</span>
                  <span className={`font-medium text-sm ${editLevel === lvl ? lCfg.text : 'text-gray-300'}`}>{lCfg.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" loading={saving} className={`w-full ${cfg.button}`}>
            Save Changes
          </Button>
        </form>
      </div>
    </PageWrapper>
  );
}
