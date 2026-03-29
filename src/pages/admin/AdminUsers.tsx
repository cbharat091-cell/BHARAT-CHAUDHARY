import { useState } from 'react';
import { Search, MoreVertical, Shield, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');

  const users = [
    { id: 'USR001', name: 'Rahul Kumar', email: 'rahul.k@example.com', phone: '+91 9876543210', status: 'Active', kyc: 'Verified', joined: '2026-01-15', balance: '₹5,430' },
    { id: 'USR002', name: 'Amit Singh', email: 'amit.s@example.com', phone: '+91 9876543211', status: 'Active', kyc: 'Pending', joined: '2026-02-20', balance: '₹1,200' },
    { id: 'USR003', name: 'Priya Sharma', email: 'priya.s@example.com', phone: '+91 9876543212', status: 'Suspended', kyc: 'Rejected', joined: '2026-03-05', balance: '₹0' },
    { id: 'USR004', name: 'Vikram Reddy', email: 'vikram.r@example.com', phone: '+91 9876543213', status: 'Active', kyc: 'Verified', joined: '2026-03-10', balance: '₹15,000' },
    { id: 'USR005', name: 'Neha Jain', email: 'neha.j@example.com', phone: '+91 9876543214', status: 'Active', kyc: 'Verified', joined: '2026-03-25', balance: '₹3,500' },
  ];

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search users by name, email, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm font-medium"
          />
        </div>
        <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors">
          Export Users
        </button>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  User
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Contact
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Status & KYC
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Wallet
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Joined
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                          {user.name.charAt(0)}
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-slate-900">{user.name}</div>
                        <div className="text-sm text-slate-500">{user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 font-medium">{user.email}</div>
                    <div className="text-sm text-slate-500">{user.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col gap-1">
                      <span className={`px-2 inline-flex text-xs leading-5 font-bold rounded-full w-fit ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status}
                      </span>
                      <span className={`flex items-center gap-1 text-xs font-bold ${
                        user.kyc === 'Verified' ? 'text-green-600' : user.kyc === 'Pending' ? 'text-orange-500' : 'text-red-600'
                      }`}>
                        {user.kyc === 'Verified' ? <CheckCircle2 className="h-3 w-3" /> : user.kyc === 'Pending' ? <ShieldAlert className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                        KYC {user.kyc}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-black text-slate-900">
                    {user.balance}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                    {user.joined}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredUsers.length === 0 && (
          <div className="p-8 text-center text-slate-500 font-medium">
            No users found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
