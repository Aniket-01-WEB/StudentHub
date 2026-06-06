import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { forgotPassword } from '../api/auth';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try { await forgotPassword(email); setSent(true); }
    catch { /* handle */ }
    finally { setLoading(false); }
  };

  if (sent) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-accent-50 dark:bg-accent-950/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-accent-500" />
        </div>
        <h2 className="font-heading text-2xl font-bold mb-2">Check your email</h2>
        <p className="text-surface-500 mb-6">We sent a reset link to <strong>{email}</strong></p>
        <Link to="/login"><Button variant="secondary">Back to Login</Button></Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/login" className="inline-flex items-center gap-1 text-sm text-surface-500 hover:text-primary-500 mb-6"><ArrowLeft className="w-4 h-4" /> Back to login</Link>
      <h2 className="font-heading text-2xl font-bold mb-2">Forgot password?</h2>
      <p className="text-surface-500 mb-8">Enter your email and we'll send you a reset link.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" type="email" placeholder="you@college.edu" icon={Mail} value={email} onChange={e => setEmail(e.target.value)} required />
        <Button type="submit" loading={loading} className="w-full">Send Reset Link</Button>
      </form>
    </div>
  );
}
