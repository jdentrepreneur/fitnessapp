import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Plus } from 'lucide-react';

const PRESETS = [
  { name: 'Oatmeal + Eggs', cals: 380, protein: 28, carbs: 45, fats: 10 },
  { name: 'Chicken & Rice',  cals: 520, protein: 45, carbs: 55, fats: 8  },
  { name: 'Protein Shake',   cals: 160, protein: 30, carbs: 8,  fats: 3  },
  { name: 'Salmon & Veggies',cals: 420, protein: 38, carbs: 20, fats: 18 },
  { name: 'Greek Yogurt',    cals: 180, protein: 17, carbs: 20, fats: 4  },
];

export default function MealLogger({ onLog }) {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState({ name: '', cals: '', protein: '', carbs: '', fats: '' });
  const [submitting, setSubmitting] = useState(false);

  const logPreset = async (preset) => {
    setSubmitting(true);
    try {
      await onLog({ meals: [preset], totalCalories: preset.cals, protein: preset.protein, carbs: preset.carbs, fats: preset.fats });
      setOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  const logCustom = async () => {
    if (!custom.name || !custom.cals) return;
    setSubmitting(true);
    try {
      const entry = {
        meals: [{ name: custom.name, cals: Number(custom.cals) }],
        totalCalories: Number(custom.cals),
        protein: Number(custom.protein) || 0,
        carbs: Number(custom.carbs) || 0,
        fats: Number(custom.fats) || 0,
      };
      await onLog(entry);
      setCustom({ name: '', cals: '', protein: '', carbs: '', fats: '' });
      setOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)} className="gap-2">
        <Plus size={16} /> Log Meal
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Log a Meal">
        <div className="space-y-4">
          <p className="text-gray-400 text-sm">Quick add:</p>
          <div className="space-y-2">
            {PRESETS.map((p) => (
              <button key={p.name} onClick={() => logPreset(p)}
                className="w-full flex justify-between items-center bg-dark-700 hover:bg-dark-600 border border-dark-500 rounded-xl px-4 py-3 text-sm text-left transition-colors">
                <span className="text-white font-medium">{p.name}</span>
                <span className="text-orange-400 font-bold">{p.cals} kcal</span>
              </button>
            ))}
          </div>
          <hr className="border-dark-600" />
          <p className="text-gray-400 text-sm">Custom entry:</p>
          {['name', 'cals', 'protein', 'carbs', 'fats'].map((field) => (
            <input
              key={field}
              type={field === 'name' ? 'text' : 'number'}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1) + (field !== 'name' ? ' (g or kcal)' : '')}
              value={custom[field]}
              onChange={(e) => setCustom((c) => ({ ...c, [field]: e.target.value }))}
              className="w-full bg-dark-700 border border-dark-500 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500"
            />
          ))}
          <Button onClick={logCustom} loading={submitting} className="w-full">Add Custom Meal</Button>
        </div>
      </Modal>
    </>
  );
}
