import { Wallet, ArrowDownRight, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { mockEarnings, mockTransactions } from '../data/mockData';

export default function Earnings() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold mb-2">Earnings & Wallet</h1>
        <p className="text-surface-500">Track your revenue from content, projects, and mentoring.</p>
      </div>

      {/* Wallet Cards */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
          <div className="gradient-bg rounded-3xl p-6 text-white shadow-glow">
            <div className="flex items-center gap-2 text-white/80 mb-4">
              <Wallet className="w-5 h-5" /> Available Balance
            </div>
            <h2 className="text-4xl font-heading font-bold mb-6">₹{mockEarnings.available.toLocaleString('en-IN')}</h2>
            <div className="flex gap-3">
              <Button variant="secondary" className="bg-white hover:bg-surface-50 text-primary-600 border-none w-full">Withdraw</Button>
            </div>
          </div>
          <div className="space-y-6">
            <StatCard title="Lifetime Earnings" value={mockEarnings.lifetime} prefix="₹" icon={ArrowUpRight} />
            <StatCard title="Pending Clearance" value={mockEarnings.pending} prefix="₹" icon={Clock} changeType="neutral" />
          </div>
        </div>

        <Card className="flex flex-col justify-center">
          <h3 className="font-semibold mb-4 text-center">Next Payout</h3>
          <div className="text-center mb-6">
            <p className="text-3xl font-heading font-bold text-surface-800 dark:text-white">₹{mockEarnings.pending}</p>
            <p className="text-sm text-surface-500">Expected on 1st of next month</p>
          </div>
          <div className="w-full bg-surface-100 dark:bg-surface-800 rounded-full h-2 mb-2">
            <div className="bg-primary-500 h-2 rounded-full w-3/4" />
          </div>
          <p className="text-xs text-center text-surface-400">75% of threshold reached (Min ₹500)</p>
        </Card>
      </div>

      {/* Transactions */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-xl">Recent Transactions</h3>
          <Button variant="outline" size="sm">Download PDF</Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-700 text-sm text-surface-500">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Source</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 dark:divide-surface-700">
              {mockTransactions.map(tx => (
                <tr key={tx.id} className="text-sm">
                  <td className="py-4 text-surface-500">{new Date(tx.date).toLocaleDateString()}</td>
                  <td className="py-4 font-medium text-surface-800 dark:text-surface-200">{tx.source}</td>
                  <td className={`py-4 font-semibold ${tx.type === 'credit' ? 'text-accent-500' : 'text-surface-800 dark:text-surface-200'}`}>
                    {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                  </td>
                  <td className="py-4">
                    {tx.status === 'completed' ? (
                      <Badge variant="success" icon={CheckCircle2}>Completed</Badge>
                    ) : (
                      <Badge variant="warning" icon={Clock}>Pending</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
