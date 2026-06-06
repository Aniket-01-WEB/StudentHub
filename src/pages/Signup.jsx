import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Building, BookOpen, Calendar } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../api/auth';

const courses = ['B.Tech', 'B.E.', 'BCA', 'B.Sc', 'M.Tech', 'MBA', 'MCA', 'M.Sc', 'BBA', 'B.Com'];
const years = ['2024', '2025', '2026', '2027', '2028', '2029'];

export default function Signup() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', college: '', course: '', graduationYear: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setLoading(true);
    try {
      const { data } = await registerUser(form);
      login(data.user, data.token);
      navigate('/verification');
    } catch { /* handle error */ }
    finally { setLoading(false); }
  };

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-surface-800 dark:text-white mb-2">Create your account</h2>
      <p className="text-surface-500 dark:text-surface-400 mb-8">Join 50,000+ verified students</p>

      <div className="flex gap-2 mb-8">
        {[1, 2].map(s => (
          <div key={s} className={`flex-1 h-1.5 rounded-full transition-colors ${step >= s ? 'bg-primary-500' : 'bg-surface-200 dark:bg-surface-700'}`} />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <>
            <Input label="Full Name" placeholder="John Doe" icon={User} value={form.fullName} onChange={e => update('fullName', e.target.value)} required />
            <Input label="Email" type="email" placeholder="you@college.edu" icon={Mail} value={form.email} onChange={e => update('email', e.target.value)} required />
            <Input label="Password" type="password" placeholder="Min 8 characters" icon={Lock} value={form.password} onChange={e => update('password', e.target.value)} required />
          </>
        ) : (
          <>
            <Input label="College Name" placeholder="IIT Delhi" icon={Building} value={form.college} onChange={e => update('college', e.target.value)} required />
            <Select label="Course" options={courses} value={form.course} onChange={v => update('course', v)} placeholder="Select your course" />
            <Select label="Graduation Year" options={years} value={form.graduationYear} onChange={v => update('graduationYear', v)} placeholder="Select year" />
          </>
        )}

        <div className="flex gap-3 pt-2">
          {step === 2 && <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>}
          <Button type="submit" loading={loading} className="flex-1">{step === 1 ? 'Continue' : 'Create Account'}</Button>
        </div>
      </form>

      <p className="mt-6 text-xs text-center text-surface-400">By signing up, you agree to our <a href="#" className="text-primary-500">Terms of Service</a> and <a href="#" className="text-primary-500">Privacy Policy</a>.</p>
      <p className="mt-4 text-center text-sm text-surface-500">Already have an account? <Link to="/login" className="font-semibold text-primary-500">Log in</Link></p>
    </div>
  );
}
