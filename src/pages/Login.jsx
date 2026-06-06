import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../api/auth';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await loginUser(form);
      login(data.user, data.token);
      navigate('/dashboard');
    } catch {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-surface-800 dark:text-white mb-2">Welcome back</h2>
      <p className="text-surface-500 dark:text-surface-400 mb-8">Log in to your StudentHub account</p>

      {error && <div className="p-3 mb-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-sm text-red-600 dark:text-red-400">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" type="email" placeholder="you@college.edu" icon={Mail} value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <Input label="Password" type="password" placeholder="Enter your password" icon={Lock} value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-surface-600 dark:text-surface-400">
            <input type="checkbox" className="rounded border-surface-300 text-primary-500 focus:ring-primary-500" /> Remember me
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-primary-500 hover:text-primary-600">Forgot password?</Link>
        </div>
        <Button type="submit" loading={loading} className="w-full">Log In</Button>
      </form>

      <div className="mt-6 relative">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-surface-200 dark:border-surface-700" /></div>
        <div className="relative flex justify-center text-sm"><span className="bg-white dark:bg-surface-950 px-2 text-surface-500">or continue with</span></div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button variant="outline" size="sm" className="text-sm">Google</Button>
        <Button variant="outline" size="sm" className="text-sm">GitHub</Button>
      </div>

      <p className="mt-8 text-center text-sm text-surface-500">
        Don't have an account? <Link to="/signup" className="font-semibold text-primary-500 hover:text-primary-600">Sign up free</Link>
      </p>
    </div>
  );
}
