import { Check, Crown, ShieldCheck } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const features = [
  'Professional Profile',
  'Recruiter Visibility',
  'Project Marketplace Access',
  'Verified Portfolio Badge',
  'Priority Job Applications',
  'Advanced Analytics Dashboard'
];

export default function Premium() {
  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium text-sm mb-4">
          <Crown className="w-4 h-4" /> Go Pro
        </div>
        <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">Upgrade your career</h1>
        <p className="text-surface-500 max-w-xl mx-auto">Get exclusive access to premium projects, stand out to recruiters, and supercharge your student portfolio.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Features */}
        <div className="space-y-6">
          <Card className="border-2 border-primary-500 bg-primary-50 dark:bg-primary-950/20">
            <h3 className="font-heading font-bold text-2xl mb-2">StudentHub Premium</h3>
            <p className="text-4xl font-heading font-bold text-primary-600 dark:text-primary-400 mb-6">₹99<span className="text-lg font-normal text-surface-500">/month</span></p>
            
            <ul className="space-y-4">
              {features.map(f => (
                <li key={f} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  </div>
                  <span className="text-surface-700 dark:text-surface-300 font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Payment Form UI (Mock) */}
        <Card className="p-8">
          <h3 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
            Secure Payment <ShieldCheck className="w-5 h-5 text-emerald-500" />
          </h3>
          
          <form className="space-y-4">
            <div className="flex gap-4 mb-6">
              <button type="button" className="flex-1 py-3 border-2 border-primary-500 rounded-xl font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/20">UPI / QR</button>
              <button type="button" className="flex-1 py-3 border border-surface-200 dark:border-surface-700 rounded-xl font-medium text-surface-500 hover:bg-surface-50 dark:hover:bg-surface-800">Card</button>
            </div>

            <Input label="UPI ID" placeholder="username@upi" />
            
            <div className="pt-4 border-t border-surface-200 dark:border-surface-700 mt-6">
              <div className="flex justify-between text-surface-600 dark:text-surface-400 mb-2">
                <span>Subtotal</span>
                <span>₹83.90</span>
              </div>
              <div className="flex justify-between text-surface-600 dark:text-surface-400 mb-4">
                <span>GST (18%)</span>
                <span>₹15.10</span>
              </div>
              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span>₹99.00</span>
              </div>
              <Button className="w-full" size="lg">Pay ₹99 securely</Button>
            </div>
          </form>
          <p className="text-center text-xs text-surface-400 mt-4">Secured by Razorpay. Cancel anytime.</p>
        </Card>
      </div>
    </div>
  );
}
