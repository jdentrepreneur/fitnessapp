import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/hooks/useAuth';
import { getLevelConfig, LEVEL_CONFIG } from '@/theme/levelConfig';
import { Zap, Eye, EyeOff, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const STEPS = ['account', 'profile', 'level'];
const GOALS = [
  { value: 'weight_loss', label: '⚖️ Weight Loss' },
  { value: 'muscle_gain', label: '💪 Muscle Gain' },
  { value: 'maintenance', label: '🎯 Maintenance' },
];

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState('beginner');
  const [showPw, setShowPw] = useState(false);
  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { level: 'beginner', goal: 'maintenance' }
  });

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));

  const onSubmit = async (data) => {
    try {
      await signUp(data.email, data.password, {
        name: data.name, level: selectedLevel, goal: data.goal,
        age: Number(data.age) || null, weight: Number(data.weight) || null, height: Number(data.height) || null,
      });
      navigate('/dashboard');
    } catch (e) {
      toast.error(e.message.replace('Firebase: ', '').replace(/\(.*\)/, '').trim());
    }
  };

  const cfg = getLevelConfig(selectedLevel);

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl transition-colors duration-700 bg-gradient-to-r ${cfg.gradient}`} />
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">
        <div className="bg-dark-800 border border-dark-600 rounded-3xl p-8 shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-2 mb-6">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cfg.bg}`}>
              <Zap size={20} className={cfg.text} />
            </div>
            <span className="text-white font-bold text-xl font-display">FitForge</span>
          </div>

          {/* Steps indicator */}
          <div className="flex gap-2 mb-8">
            {STEPS.map((s, i) => (
              <div key={s} className={`h-1 rounded-full flex-1 transition-colors duration-300 ${i <= step ? cfg.accentHex ? '' : 'bg-blue-500' : 'bg-dark-600'}`}
                style={{ backgroundColor: i <= step ? cfg.accentHex : undefined }} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Step 0: Account */}
              {step === 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white font-display">Create your account</h2>
                  <div>
                    <label className="text-gray-400 text-sm mb-1.5 block">Email</label>
                    <input {...register('email', { required: true, pattern: /\S+@\S+/ })}
                      type="email" placeholder="you@example.com"
                      className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-1.5 block">Password</label>
                    <div className="relative">
                      <input {...register('password', { required: true, minLength: 6 })}
                        type={showPw ? 'text' : 'password'} placeholder="Min 6 characters"
                        className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 pr-11 text-white text-sm outline-none transition-colors" />
                      <button type="button" onClick={() => setShowPw(!showPw)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                        {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <button type="button" onClick={() => {
                    if (!getValues('email') || !getValues('password') || getValues('password').length < 6) return;
                    next();
                  }}
                    className={`w-full ${cfg.button} font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2`}>
                    Continue <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {/* Step 1: Profile */}
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white font-display">Your profile</h2>
                  {[
                    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                    { key: 'age', label: 'Age', type: 'number', placeholder: '25' },
                    { key: 'weight', label: 'Weight (kg)', type: 'number', placeholder: '75' },
                    { key: 'height', label: 'Height (cm)', type: 'number', placeholder: '175' },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="text-gray-400 text-sm mb-1.5 block">{label}</label>
                      <input {...register(key)} type={type} placeholder={placeholder}
                        className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors" />
                    </div>
                  ))}
                  <div>
                    <label className="text-gray-400 text-sm mb-1.5 block">Goal</label>
                    <select {...register('goal')} className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none">
                      {GOALS.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
                    </select>
                  </div>
                  <button type="button" onClick={next}
                    className={`w-full ${cfg.button} font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2`}>
                    Continue <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {/* Step 2: Level */}
              {step === 2 && (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <h2 className="text-xl font-bold text-white font-display">Choose your level</h2>
                  <div className="space-y-3">
                    {Object.entries(LEVEL_CONFIG).map(([lvl, config]) => (
                      <motion.button
                        key={lvl} type="button" whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedLevel(lvl)}
                        className={`w-full p-4 rounded-2xl border text-left transition-all duration-200
                          ${selectedLevel === lvl ? `${config.bg} ${config.border} border-2` : 'bg-dark-700 border-dark-500 border'}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{config.emoji}</span>
                          <div>
                            <p className={`font-bold ${selectedLevel === lvl ? config.text : 'text-white'}`}>{config.label}</p>
                            <p className="text-gray-400 text-xs">{config.description}</p>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                  <motion.button
                    type="submit" disabled={isSubmitting} whileTap={{ scale: 0.98 }}
                    className={`w-full ${cfg.button} font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2`}
                  >
                    {isSubmitting && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                    {isSubmitting ? 'Creating account…' : `Start as ${cfg.label} ${cfg.emoji}`}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">Sign in →</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
