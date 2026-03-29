import { useState, useEffect } from 'react';
import { Users, Swords, Trophy, Wallet, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function AdminDashboard() {
  const [statsData, setStatsData] = useState({
    totalUsers: 1245600,
    activeMatches: 4,
    totalRevenue: 42000000,
    activeContests: 1204
  });

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => setStatsData(data))
      .catch(err => console.error('Failed to fetch stats:', err));
  }, []);

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    return `₹${amount.toLocaleString()}`;
  };

  const stats = [
    { name: 'Total Users', value: statsData.totalUsers.toLocaleString(), change: '+12.5%', trend: 'up', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Active Matches', value: statsData.activeMatches.toString(), change: '0%', trend: 'neutral', icon: Swords, color: 'text-orange-600', bg: 'bg-orange-100' },
    { name: 'Total Revenue', value: formatCurrency(statsData.totalRevenue), change: '+24.8%', trend: 'up', icon: Wallet, color: 'text-green-600', bg: 'bg-green-100' },
    { name: 'Active Contests', value: statsData.activeContests.toLocaleString(), change: '-2.4%', trend: 'down', icon: Trophy, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className={`h-12 w-12 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-bold ${
                stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-slate-500'
              }`}>
                {stat.trend === 'up' && <ArrowUpRight className="h-4 w-4" />}
                {stat.trend === 'down' && <ArrowDownRight className="h-4 w-4" />}
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider">{stat.name}</h3>
              <p className="text-3xl font-black text-slate-900 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity & Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-black text-slate-900">Revenue Overview</h3>
            <select className="bg-slate-50 border border-slate-200 text-sm font-bold text-slate-700 rounded-lg px-3 py-2 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <div className="text-center">
              <TrendingUp className="h-8 w-8 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-500 font-medium">Chart visualization will be implemented here.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-lg font-black text-slate-900 mb-6">Recent Transactions</h3>
          <div className="space-y-4">
            {[
              { user: 'Rahul K.', amount: '+₹5,000', type: 'Deposit', time: '2 mins ago', status: 'Success' },
              { user: 'Amit S.', amount: '-₹12,000', type: 'Withdrawal', time: '15 mins ago', status: 'Pending' },
              { user: 'Priya M.', amount: '+₹1,500', type: 'Deposit', time: '1 hour ago', status: 'Success' },
              { user: 'Vikram R.', amount: '-₹3,000', type: 'Withdrawal', time: '3 hours ago', status: 'Success' },
              { user: 'Neha J.', amount: '+₹10,000', type: 'Deposit', time: '5 hours ago', status: 'Success' },
            ].map((tx, i) => (
              <div key={i} className="flex items-center justify-between pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-bold text-slate-900">{tx.user}</p>
                  <p className="text-xs text-slate-500">{tx.type} • {tx.time}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-black ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-slate-900'}`}>
                    {tx.amount}
                  </p>
                  <p className={`text-xs font-bold ${tx.status === 'Success' ? 'text-green-500' : 'text-orange-500'}`}>
                    {tx.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
