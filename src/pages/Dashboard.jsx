import { useState, useEffect } from 'react';
import { ShieldCheck, Wallet, Eye, Users, Award, ArrowUpRight } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { mockDashboardStats } from '../data/mockData';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { mockViewsChart } from '../data/mockData';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(mockDashboardStats);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="gradient-bg rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold mb-2">Welcome back, {user?.fullName?.split(' ')[0]}! 👋</h1>
            <p className="text-white/80 max-w-md">Here's what's happening with your content and portfolio today.</p>
          </div>
          {!user?.verified && (
            <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="font-semibold">Complete Verification</p>
                <p className="text-xs text-white/80">Unlock all features</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Earnings" value={stats.totalEarnings} prefix="₹" change={12} icon={Wallet} />
        <StatCard title="Content Views" value={stats.contentViews} change={8.5} icon={Eye} />
        <StatCard title="Study Groups" value={stats.studyGroupsJoined} change={0} changeType="neutral" icon={Users} />
        <StatCard title="Portfolio Score" value={stats.portfolioScore} suffix="/100" change={5} icon={Award} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg">Content Performance</h3>
            <select className="bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-lg px-3 py-1.5 text-sm outline-none">
              <option>Last 6 months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockViewsChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-surface-200 dark:text-surface-700 opacity-50" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="text-surface-500" />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="text-surface-500" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#6366f1', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="views" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg">Recent Activity</h3>
            <button className="text-sm text-primary-500 hover:text-primary-600 font-medium">View All</button>
          </div>
          <div className="space-y-6">
            {[
              { title: 'Notes Downloaded', desc: 'DSA Complete Notes', time: '2 hours ago', icon: ArrowUpRight, color: 'text-accent-500', bg: 'bg-accent-50 dark:bg-accent-900/30' },
              { title: 'Project Applied', desc: 'E-commerce Mobile App', time: '5 hours ago', icon: Briefcase, color: 'text-primary-500', bg: 'bg-primary-50 dark:bg-primary-900/30' },
              { title: 'Verification', desc: 'Documents under review', time: '1 day ago', icon: ShieldCheck, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/30' },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${activity.bg}`}>
                  <activity.icon className={`w-5 h-5 ${activity.color}`} />
                </div>
                <div>
                  <p className="font-medium text-sm text-surface-800 dark:text-surface-200">{activity.title}</p>
                  <p className="text-xs text-surface-500 mb-1">{activity.desc}</p>
                  <p className="text-xs text-surface-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// Temporary Briefcase import since it's used above
import { Briefcase } from 'lucide-react';
