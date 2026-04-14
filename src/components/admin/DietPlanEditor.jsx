import { useState } from 'react';
import { createDietPlan, updateDietPlan, deleteDietPlan } from '@/services/dietService';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const BLANK = {
  level: 'beginner', goal: 'maintenance', calories: 2000,
  macros: { protein: 150, carbs: 200, fats: 65 }, meals: [],
};

export default function DietPlanEditor({ plans, onRefresh }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);

  const open = (p = BLANK) => { setForm(p); setModal(true); };

  const save = async () => {
    setSaving(true);
    try {
      if (form.id) await updateDietPlan(form.id, form);
      else await createDietPlan(form);
      toast.success(form.id ? 'Plan updated!' : 'Plan created!');
      setModal(false);
      onRefresh();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  const del = async (id) => {
    if (!confirm('Delete this plan?')) return;
    await deleteDietPlan(id);
    toast.success('Deleted');
    onRefresh();
  };

  const inp = (key, sub) => ({
    type: 'number',
    value: sub ? form[key]?.[sub] ?? '' : form[key] ?? '',
    onChange: (e) => setForm((f) =>
      sub
        ? { ...f, [key]: { ...f[key], [sub]: Number(e.target.value) } }
        : { ...f, [key]: e.target.value }
    ),
    className: 'w-full bg-dark-700 border border-dark-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-orange-500',
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => open()} size="sm" variant="primary"><Plus size={14} /> Add Plan</Button>
      </div>
      <div className="space-y-2">
        {plans.map((p) => (
          <div key={p.id} className="flex items-center justify-between bg-dark-700 border border-dark-500 rounded-xl px-4 py-3">
            <div>
              <p className="text-white font-medium text-sm capitalize">{p.level} · {p.goal}</p>
              <p className="text-gray-500 text-xs">{p.calories} kcal · P:{p.macros?.protein}g C:{p.macros?.carbs}g F:{p.macros?.fats}g</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => open(p)} className="text-blue-400 hover:text-blue-300"><Pencil size={15} /></button>
              <button onClick={() => del(p.id)} className="text-red-400 hover:text-red-300"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={form.id ? 'Edit Plan' : 'New Diet Plan'}>
        <div className="space-y-3">
          <select value={form.level} onChange={(e) => setForm((f) => ({ ...f, level: e.target.value }))}
            className="w-full bg-dark-700 border border-dark-500 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500">
            {['beginner', 'intermediate', 'advanced'].map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <select value={form.goal} onChange={(e) => setForm((f) => ({ ...f, goal: e.target.value }))}
            className="w-full bg-dark-700 border border-dark-500 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500">
            {['weight_loss', 'muscle_gain', 'maintenance'].map((g) => <option key={g} value={g}>{g.replace('_', ' ')}</option>)}
          </select>
          <input {...inp('calories')} placeholder="Daily calories" />
          <div className="grid grid-cols-3 gap-2">
            <input {...inp('macros', 'protein')} placeholder="Protein (g)" />
            <input {...inp('macros', 'carbs')}   placeholder="Carbs (g)" />
            <input {...inp('macros', 'fats')}    placeholder="Fats (g)" />
          </div>
          <Button onClick={save} loading={saving} className="w-full">Save Plan</Button>
        </div>
      </Modal>
    </div>
  );
}
