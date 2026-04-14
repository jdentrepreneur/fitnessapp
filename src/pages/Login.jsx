import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/hooks/useAuth';
import { Zap, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [showPw, setShowPw] = useState(false);

  const onSubmit = async ({ email, password }) => {
    try {
      await signIn(email, password);
      navigate('/dashboard');
    } catch (e) {
      toast.error(e.message.replace('Firebase: ', '').replace(/\(.*\)/, '').trim());
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-dark-800 border border-dark-600 rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Zap size={20} className="text-blue-400" />
            </div>
            <span className="text-white font-bold text-xl font-display">FitForge</span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1 font-display">Welcome back</h1>
          <p className="text-gray-400 mb-8">Sign in to continue your journey</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm mb-1.5 block">Email</label>
              <input
                {...register('email', { required: 'Email required', pattern: { value: /\S+@\S+/, message: 'Invalid email' } })}
                type="email" placeholder="you@example.com" autoComplete="email"
                className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  {...register('password', { required: 'Password required', minLength: { value: 6, message: 'Min 6 chars' } })}
                  type={showPw ? 'text' : 'password'} placeholder="••••••••" autoComplete="current-password"
                  className="w-full bg-dark-700 border border-dark-500 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors pr-11"
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <motion.button
              type="submit" disabled={isSubmitting} whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {isSubmitting ? 'Signing in…' : 'Sign In'}
            </motion.button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            No account?{' '}
            <Link to="/register" className="text-blue-400 hover:text-blue-300 font-medium">Create one →</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
