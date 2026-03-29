import { useState } from 'react';
import { Search, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function AdminWallet() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'deposits' | 'withdrawals'>('all');

  const transactions = [
    { id: 'TXN001', user: 'Rahul Kumar', type: 'Deposit', amount: '₹5,000', method: 'UPI', status: 'Success', date: '2026-03-29 10:30 AM' },
    { id: 'TXN002', user: 'Amit Singh', type: 'Withdrawal', amount: '₹12,000', method: 'Bank Transfer', status: 'Pending', date: '2026-03-29 09:15 AM' },
    { id: 'TXN003', user: 'Priya Sharma', type: 'Deposit', amount: '₹1,500', method: 'Card', status: 'Failed', date: '2026-03-28 08:45 PM' },
    { id: 'TXN004', user: 'Vikram Reddy', type: 'Withdrawal', amount: '₹3,000', method: 'UPI', status: 'Success', date: '2026-03-28 02:20 PM' },
    { id: 'TXN005', user: 'Neha Jain', type: 'Deposit', amount: '₹10,000', method: 'Net Banking', status: 'Success', date: '2026-03-27 11:10 AM' },
  ];

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.user.toLowerCase().includes(searchTerm.toLowerCase()) || tx.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || tx.type.toLowerCase() === activeTab.slice(0, -1);
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex space-x-2 rounded-lg bg-white p-1 shadow-sm border border-slate-200">
          {(['all', 'deposits', 'withdrawals'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm font-bold capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative max-w-md w-full sm:w-auto">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by User or TXN ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm font-medium"
          />
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Transaction ID
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  User
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Type & Method
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Amount
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">
                    {tx.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-900">{tx.user}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-900">{tx.type}</div>
                    <div className="text-xs text-slate-500">{tx.method}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-black ${tx.type === 'Deposit' ? 'text-green-600' : 'text-slate-900'}`}>
                      {tx.type === 'Deposit' ? '+' : '-'}{tx.amount}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                    {tx.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      {tx.status === 'Success' && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                      {tx.status === 'Pending' && <Clock className="h-4 w-4 text-orange-500" />}
                      {tx.status === 'Failed' && <XCircle className="h-4 w-4 text-red-500" />}
                      <span className={`text-sm font-bold ${
                        tx.status === 'Success' ? 'text-green-600' : 
                        tx.status === 'Pending' ? 'text-orange-600' : 
                        'text-red-600'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {tx.status === 'Pending' && (
                      <div className="flex items-center justify-end gap-2">
                        <button className="text-green-600 hover:text-green-900 text-xs font-bold bg-green-50 px-2 py-1 rounded">Approve</button>
                        <button className="text-red-600 hover:text-red-900 text-xs font-bold bg-red-50 px-2 py-1 rounded">Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
