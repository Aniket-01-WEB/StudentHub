import { User, Bell, Shield, Moon, Sun, CreditCard } from 'lucide-react';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { darkMode, toggleTheme } = useTheme();
  const { user } = useAuth();

  const sections = [
    { id: 'profile', label: 'Profile Settings', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing & Premium', icon: CreditCard },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-heading text-3xl font-bold mb-8">Settings</h1>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 shrink-0 space-y-1">
          {sections.map(s => (
            <button key={s.id} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors text-surface-600 dark:text-surface-300 focus:bg-primary-50 focus:text-primary-600">
              <s.icon className="w-5 h-5" />
              {s.label}
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-surface-200 dark:border-surface-700">
            <div className="flex items-center justify-between px-4 py-2 text-sm text-surface-600 dark:text-surface-300">
              <span className="font-medium">Dark Mode</span>
              <button onClick={toggleTheme} className={`w-11 h-6 rounded-full transition-colors relative ${darkMode ? 'bg-primary-500' : 'bg-surface-300'}`}>
                <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-6">
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-6">Personal Information</h3>
            <div className="space-y-4">
              <Input label="Full Name" defaultValue={user?.fullName} />
              <Input label="Email Address" defaultValue={user?.email} disabled />
              <Input label="College" defaultValue={user?.college} disabled />
              <div className="pt-4 flex justify-end">
                <Button>Save Changes</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
