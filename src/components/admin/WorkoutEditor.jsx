import { useState } from 'react';
import { createWorkout, updateWorkout, deleteWorkout } from '@/services/workoutService';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const BLANK = { title: '', level: 'beginner', category: 'strength', difficulty: 'medium', duration: 30, exercises: [] };

export default function WorkoutEditor({ workouts, onRefresh }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);

  const open = (w = BLANK) => { setForm(w); setModal(true); };

  const save = async () => {
    setSaving(true);
    try {
      if (form.id) await updateWorkout(form.id, form);
      else await createWorkout(form);
      toast.success(form.id ? 'Workout updated!' : 'Workout created!');
      setModal(false);
      onRefresh();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  const del = async (id) => {
    if (!confirm('Delete this workout?')) return;
    await deleteWorkout(id);
    toast.success('Deleted');
    onRefresh();
  };

  const field = (key) => ({
    value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })),
    className: 'w-full bg-dark-700 border border-dark-500 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500',
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => open()} size="sm"><Plus size={14} /> Add Workout</Button>
      </div>
      <div className="space-y-2">
        {workouts.map((w) => (
          <div key={w.id} className="flex items-center justify-between bg-dark-700 border border-dark-500 rounded-xl px-4 py-3">
            <div>
              <p className="text-white font-medium text-sm">{w.title}</p>
              <p className="text-gray-500 text-xs capitalize">{w.level} · {w.category} · {w.duration}min</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => open(w)} className="text-blue-400 hover:text-blue-300"><Pencil size={15} /></button>
              <button onClick={() => del(w.id)} className="text-red-400 hover:text-red-300"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={form.id ? 'Edit Workout' : 'New Workout'}>
        <div className="space-y-3">
          <input {...field('title')} placeholder="Workout title" />
          <select {...field('level')} className={field('level').className}>
            {['beginner', 'intermediate', 'advanced'].map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <select {...field('category')} className={field('category').className}>
            {['strength', 'cardio', 'flexibility'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select {...field('difficulty')} className={field('difficulty').className}>
            {['easy', 'medium', 'hard'].map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <input {...field('duration')} type="number" placeholder="Duration (minutes)" />
          <Button onClick={save} loading={saving} className="w-full">Save Workout</Button>
        </div>
      </Modal>
    </div>
  );
}
