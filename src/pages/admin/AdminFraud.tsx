import { useState } from 'react';
import { ShieldAlert, Search, Ban, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

export default function AdminFraud() {
  const [logs] = useState([
    { id: 'FL-101', user: 'USR-8821', name: 'Rahul K.', reason: 'Multiple accounts from same IP', risk: 'High', status: 'Pending', date: '2026-03-29 10:15 AM' },
    { id: 'FL-102', user: 'USR-9932', name: 'Amit S.', reason: 'Suspicious betting pattern (Arbitrage)', risk: 'High', status: 'Frozen', date: '2026-03-29 09:45 AM' },
    { id: 'FL-103', user: 'USR-1102', name: 'Priya M.', reason: 'Unusual login location', risk: 'Medium', status: 'Pending', date: '2026-03-28 11:20 PM' },
    { id: 'FL-104', user: 'USR-4451', name: 'Vikram R.', reason: 'Rapid successive bets', risk: 'Low', status: 'Cleared', date: '2026-03-28 08:10 PM' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-slate-900">Fraud Detection & Risk</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search user or ID..."
              className="rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-red-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-red-100 p-2 rounded-lg text-red-600">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-500 uppercase">High Risk Accounts</h3>
          </div>
          <p className="text-3xl font-black text-slate-900">12</p>
        </div>
        <div className="bg-white rounded-xl border border-yellow-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-500 uppercase">Pending Reviews</h3>
          </div>
          <p className="text-3xl font-black text-slate-900">45</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-slate-100 p-2 rounded-lg text-slate-600">
              <Ban className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-500 uppercase">Frozen Accounts</h3>
          </div>
          <p className="text-3xl font-black text-slate-900">8</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h2 className="font-bold text-slate-800">Recent Fraud Logs</h2>
          <button className="text-sm font-bold text-orange-600 hover:text-orange-700">Export Report</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-bold">Log ID</th>
                <th className="px-6 py-4 font-bold">User</th>
                <th className="px-6 py-4 font-bold">Reason</th>
                <th className="px-6 py-4 font-bold">Risk Level</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Date</th>
                <th className="px-6 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{log.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{log.name}</div>
                    <div className="text-xs text-slate-500">{log.user}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{log.reason}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      log.risk === 'High' ? 'bg-red-100 text-red-700' :
                      log.risk === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {log.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      log.status === 'Frozen' ? 'bg-slate-800 text-white' :
                      log.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{log.date}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600" title="Review">
                        <Eye className="h-4 w-4" />
                      </button>
                      {log.status !== 'Frozen' && (
                        <button className="rounded-lg p-2 text-red-400 hover:bg-red-50 hover:text-red-600" title="Freeze Account">
                          <Ban className="h-4 w-4" />
                        </button>
                      )}
                      {log.status === 'Pending' && (
                        <button className="rounded-lg p-2 text-green-400 hover:bg-green-50 hover:text-green-600" title="Clear Flag">
                          <CheckCircle className="h-4 w-4" />
                        </button>
                      )}
                    </div>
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
