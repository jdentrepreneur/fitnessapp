import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import PageWrapper from '@/components/layout/PageWrapper';
import ProgressRing from '@/components/ui/ProgressRing';
import ConfettiEffect from '@/components/ui/ConfettiEffect';
import WorkoutCalendar from '@/components/workout/WorkoutCalendar';
import { getLevelConfig } from '@/theme/levelConfig';
import { useWorkouts } from '@/hooks/useWorkouts';
import { useUserStats } from '@/hooks/useUserStats';
import { useDiet } from '@/hooks/useDiet';
import { updateUser } from '@/services/userService';
import { logMeal } from '@/services/dietService';
import { setUser } from '@/store/authSlice';
import { Flame, Droplets, Footprints, Scale, Plus, Check, ChevronDown, ChevronUp } from 'lucide-react';
import toast from 'react-hot-toast';

const STREAK_MILESTONES = [3, 7, 14, 30];
const WEEKLY_GOAL = 5;

// ── Inline editable stat tile ──────────────────────────────────────────
function DailyInputCard({ icon, label, value, unit, onSave, color = '#3b82f6', min = 0, max = 9999, step = 1 }) {
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState(value);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setInput(value); }, [value]);

  const handleSave = async () => {
    if (input === value) { setEditing(false); return; }
    setSaving(true);
    await onSave(Number(input));
    setSaving(false);
    setEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-dark-700 border border-dark-500 rounded-2xl p-4 flex flex-col gap-2"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
            style={{ background: color + '22', border: `1px solid ${color}44` }}>
            {icon}
          </div>
          <span className="text-gray-400 text-xs font-medium uppercase tracking-wide">{label}</span>
        </div>
        <button onClick={() => setEditing((e) => !e)}
          className="text-gray-500 hover:text-white transition-colors">
          {editing ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <div className="flex items-end gap-1">
        <span className="text-white text-2xl font-bold font-display">{value}</span>
        <span className="text-gray-500 text-sm mb-0.5">{unit}</span>
      </div>

      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="flex gap-2 mt-1">
              <input
                type="number" min={min} max={max} step={step}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-dark-600 border border-dark-400 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                style={{ borderColor: input !== value ? color : undefined }}
              />
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-colors"
                style={{ backgroundColor: color }}
              >
                {saving
                  ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <Check size={16} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Quick workout logger ────────────────────────────────────────────────
function QuickWorkoutLog({ onLog, cfg }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [duration, setDuration] = useState(30);
  const [saving, setSaving] = useState(false);

  const handle = async () => {
    if (!name.trim()) return;
    setSaving(true);
    await onLog(name.trim(), Number(duration));
    setName(''); setDuration(30); setOpen(false);
    setSaving(false);
  };

  return (
    <div className={`${cfg.bg} ${cfg.border} border rounded-2xl p-4`}>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">💪</span>
          <p className="text-white font-semibold text-sm">Quick Workout Log</p>
        </div>
        <button onClick={() => setOpen((o) => !o)}
          className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-xl transition-colors ${cfg.button}`}>
          <Plus size={13} /> Log
        </button>
      </div>
      <p className="text-gray-500 text-xs">Log any workout you did today instantly</p>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-2">
              <input
                value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Workout name (e.g. Morning Run)"
                className="w-full bg-dark-600 border border-dark-400 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500"
              />
              <div className="flex gap-2 items-center">
                <input
                  type="number" min="1" max="300"
                  value={duration} onChange={(e) => setDuration(e.target.value)}
                  className="w-24 bg-dark-600 border border-dark-400 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 text-center"
                />
                <span className="text-gray-400 text-sm">minutes</span>
                <button onClick={handle} disabled={saving || !name.trim()}
                  className={`ml-auto flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 ${cfg.button}`}>
                  {saving ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={14} />}
                  Save
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main Dashboard ──────────────────────────────────────────────────────
export default function Dashboard() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const cfg = getLevelConfig(user?.level || 'beginner');

  const { logs, logWorkout } = useWorkouts(user?.uid, user?.level);
  const { plan, totalCaloriesToday, logMeal: logMealHook } = useDiet(user?.uid, user?.level, user?.goal);
  const { weeklySessionsCount, weeklyLogs } = useUserStats(user?.uid);
  const [confetti, setConfetti] = useState(false);

  // Local daily values (persisted to Firestore user doc)
  const [dailyData, setDailyData] = useState({
    water:  user?.todayWater  || 0,   // glasses
    steps:  user?.todaySteps  || 0,
    weight: user?.currentWeight || user?.weight || 0,
    calories: totalCaloriesToday,
  });

  useEffect(() => {
    setDailyData((d) => ({ ...d, calories: totalCaloriesToday }));
  }, [totalCaloriesToday]);

  const streak = user?.streak || 0;
  const isStreakMilestone = STREAK_MILESTONES.includes(streak);
  const weeklyPct = Math.min(100, (weeklySessionsCount / WEEKLY_GOAL) * 100);
  const calTarget = plan?.calories || 2000;
  const calPct = Math.min(100, (dailyData.calories / calTarget) * 100);
  const waterGoal = 8; // glasses
  const waterPct = Math.min(100, (dailyData.water / waterGoal) * 100);
  const stepsGoal = 10000;
  const stepsPct = Math.min(100, (dailyData.steps / stepsGoal) * 100);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Save a daily field to Firestore user doc
  const saveDaily = async (field, value) => {
    const update = { [field]: value };
    await updateUser(user.uid, update);
    dispatch(setUser({ ...user, [field]: value }));
    setDailyData((d) => ({ ...d, [field === 'todayWater' ? 'water' : field === 'todaySteps' ? 'steps' : 'weight']: value }));
    toast.success('Updated!');
  };

  // Save custom calorie entry via meal log
  const saveCalories = async (value) => {
    const diff = value - dailyData.calories;
    if (diff <= 0) return;
    await logMealHook({ meals: [{ name: 'Manual entry', cals: diff }], totalCalories: diff, protein: 0, carbs: 0, fats: 0 });
    toast.success('Calories logged!');
  };

  // Quick workout log from dashboard
  const handleQuickLog = async (name, duration) => {
    // Use first workout in list or create a simple log entry
    const workoutId = logs[0]?.workoutId || 'quick-log';
    const newStreak = await logWorkout(workoutId, [{ name, reps: duration }], duration);
    toast.success(`${name} logged! 💪`);
    if (newStreak && STREAK_MILESTONES.includes(newStreak)) {
      setConfetti(true);
      toast('🎉 Streak milestone! ' + newStreak + ' days!', { icon: '🔥' });
    }
  };

  return (
    <PageWrapper>
      <ConfettiEffect trigger={isStreakMilestone && confetti} onComplete={() => setConfetti(false)} />

      <div className="space-y-5">

        {/* ── Header ── */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-gray-400 text-sm">{getGreeting()},</p>
          <h1 className="text-2xl font-bold text-white font-display">{user?.name || 'Athlete'} {cfg.emoji}</h1>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.badge}`}>{cfg.label} Tier</span>
            <span className="text-gray-500 text-xs">{new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          </div>
        </motion.div>

        {/* ── Streak banner ── */}
        {streak > 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className={`${cfg.bg} ${cfg.border} border rounded-2xl p-4 flex items-center gap-4`}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: cfg.accentHex + '22', boxShadow: `0 0 20px ${cfg.accentHex}44` }}>
              <Flame size={24} className={cfg.text} />
            </div>
            <div className="flex-1">
              <p className="text-white font-bold text-lg">{streak} Day Streak 🔥</p>
              <p className="text-gray-400 text-xs">
                {isStreakMilestone
                  ? '🎉 Milestone reached!'
                  : `Next: ${STREAK_MILESTONES.find((m) => m > streak) || '∞'} days`}
              </p>
            </div>
            {isStreakMilestone && (
              <button onClick={() => setConfetti(true)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${cfg.button}`}>
                🎉 Celebrate!
              </button>
            )}
          </motion.div>
        )}

        {/* ── Quick workout log ── */}
        <QuickWorkoutLog onLog={handleQuickLog} cfg={cfg} />

        {/* ── Daily input cards ── */}
        <div>
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-3">Today's Stats — tap to update</p>
          <div className="grid grid-cols-2 gap-3">
            <DailyInputCard
              icon="🍽️" label="Calories" value={dailyData.calories} unit="kcal"
              color="#f97316" max={6000}
              onSave={saveCalories}
            />
            <DailyInputCard
              icon={<Droplets size={16} className="text-blue-400" />}
              label="Water" value={dailyData.water} unit="glasses"
              color="#3b82f6" max={20}
              onSave={(v) => saveDaily('todayWater', v)}
            />
            <DailyInputCard
              icon={<Footprints size={16} className="text-purple-400" />}
              label="Steps" value={dailyData.steps} unit="steps"
              color="#a855f7" max={50000} step={100}
              onSave={(v) => saveDaily('todaySteps', v)}
            />
            <DailyInputCard
              icon={<Scale size={16} className="text-green-400" />}
              label="Weight" value={dailyData.weight} unit="kg"
              color="#22c55e" max={300} step={0.1}
              onSave={(v) => saveDaily('currentWeight', v)}
            />
          </div>
        </div>

        {/* ── Progress rings ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Calories',  value: calPct,   actual: dailyData.calories, goal: calTarget,    unit: 'kcal', color: '#f97316' },
            { label: 'Water',     value: waterPct,  actual: dailyData.water,   goal: waterGoal,    unit: 'gl',   color: '#3b82f6' },
            { label: 'Steps',     value: stepsPct,  actual: dailyData.steps,   goal: stepsGoal,    unit: '',      color: '#a855f7' },
            { label: 'Workouts',  value: weeklyPct, actual: weeklySessionsCount, goal: WEEKLY_GOAL, unit: 'wk',  color: cfg.accentHex },
          ].map(({ label, value, actual, goal, unit, color }) => (
            <motion.div key={label}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-dark-700 border border-dark-500 rounded-2xl p-4 flex flex-col items-center gap-2">
              <ProgressRing value={value} size={80} stroke={7} color={color}
                label={`${Math.round(value)}%`} />
              <p className="text-gray-400 text-xs text-center">{label}</p>
              <p className="text-white text-xs font-semibold">{actual} / {goal} {unit}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Weekly sessions chart ── */}
        <div className="bg-dark-700 border border-dark-500 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Sessions This Week</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg.badge}`}>
              {weeklySessionsCount}/{WEEKLY_GOAL} goal
            </span>
          </div>
          <ResponsiveContainer width="100%" height={90}>
            <BarChart data={weeklyLogs}>
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: '#1a1a24', border: '1px solid #2e2e3e', borderRadius: 8 }}
                labelStyle={{ color: '#fff' }} itemStyle={{ color: cfg.accentHex }}
              />
              <Bar dataKey="sessions" radius={[4, 4, 0, 0]}>
                {weeklyLogs.map((entry, i) => (
                  <Cell key={i} fill={entry.sessions > 0 ? cfg.accentHex : '#2e2e3e'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ── Calendar ── */}
        <WorkoutCalendar logs={logs} />

      </div>
    </PageWrapper>
  );
}
