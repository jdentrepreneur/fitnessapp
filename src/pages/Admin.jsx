import { useEffect, useState } from 'react';
import PageWrapper from '@/components/layout/PageWrapper';
import MemberTable from '@/components/admin/MemberTable';
import WorkoutEditor from '@/components/admin/WorkoutEditor';
import DietPlanEditor from '@/components/admin/DietPlanEditor';
import { getAllUsers } from '@/services/userService';
import { getWorkouts } from '@/services/workoutService';
import { getAllDietPlans } from '@/services/dietService';
import { Users, Dumbbell, UtensilsCrossed } from 'lucide-react';

const TABS = [
  { key: 'members',  icon: Users,          label: 'Members' },
  { key: 'workouts', icon: Dumbbell,        label: 'Workouts' },
  { key: 'diet',     icon: UtensilsCrossed, label: 'Diet Plans' },
];

export default function Admin() {
  const [tab, setTab] = useState('members');
  const [members, setMembers] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [m, w, p] = await Promise.all([getAllUsers(), getWorkouts(), getAllDietPlans()]);
      setMembers(m); setWorkouts(w); setPlans(p);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white font-display">Admin Panel</h1>
          <p className="text-gray-400 text-sm mt-1">{members.length} members · {workouts.length} workouts · {plans.length} diet plans</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-dark-600 pb-1">
          {TABS.map(({ key, icon: Icon, label }) => (
            <button key={key} onClick={() => setTab(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-t-xl text-sm font-medium transition-all
                ${tab === key ? 'bg-dark-700 text-white border border-b-0 border-dark-500' : 'text-gray-500 hover:text-gray-300'}`}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
          </div>
        ) : (
          <div>
            {tab === 'members'  && <MemberTable  members={members}  onRefresh={load} />}
            {tab === 'workouts' && <WorkoutEditor workouts={workouts} onRefresh={load} />}
            {tab === 'diet'     && <DietPlanEditor plans={plans}   onRefresh={load} />}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
