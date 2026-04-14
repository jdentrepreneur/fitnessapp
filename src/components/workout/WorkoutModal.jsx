import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { CheckCircle2 } from 'lucide-react';

export default function WorkoutModal({ workout, open, onClose, onLog }) {
  const [sets, setSets] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const exercises = workout?.exercises || [];

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const completedSets = Object.entries(sets).map(([name, reps]) => ({ name, reps }));
      const newStreak = await onLog(workout.id, completedSets, workout.duration);
      setDone(true);
      setTimeout(() => { setDone(false); onClose(); setSets({}); }, 2000);
      return newStreak;
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={workout?.title || 'Log Workout'}>
      {done ? (
        <div className="flex flex-col items-center py-8 gap-4">
          <CheckCircle2 size={56} className="text-green-400" />
          <p className="text-white font-bold text-lg">Workout Logged! 💪</p>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-gray-400 text-sm">Log your completed sets for each exercise:</p>
          {exercises.map((ex) => (
            <div key={ex.name} className="bg-dark-700 rounded-xl p-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-white text-sm font-medium">{ex.name}</p>
                <p className="text-gray-500 text-xs">{ex.sets} sets × {ex.reps} reps</p>
              </div>
              <input
                type="number" min="0" max={ex.sets}
                placeholder={String(ex.sets)}
                value={sets[ex.name] || ''}
                onChange={(e) => setSets((s) => ({ ...s, [ex.name]: Number(e.target.value) }))}
                className="w-16 bg-dark-600 border border-dark-400 rounded-lg px-2 py-1 text-white text-sm text-center focus:outline-none focus:border-blue-500"
              />
            </div>
          ))}
          <Button
            onClick={handleSubmit}
            loading={submitting}
            className="w-full mt-2"
          >
            Complete Workout
          </Button>
        </div>
      )}
    </Modal>
  );
}
