import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Users, Trophy } from 'lucide-react';

export default function AdminContests() {
  const [searchTerm, setSearchTerm] = useState('');

  const contests = [
    { id: 'CNT001', match: 'RCB vs SRH', type: 'Mega', entryFee: '₹49', prizePool: '₹1.5 Cr', spots: '400000', filled: '350000', status: 'Active' },
    { id: 'CNT002', match: 'RCB vs SRH', type: 'H2H', entryFee: '₹5,750', prizePool: '₹10,000', spots: '2', filled: '1', status: 'Active' },
    { id: 'CNT003', match: 'MI vs KKR', type: 'Mega', entryFee: '₹39', prizePool: '₹1 Cr', spots: '300000', filled: '120000', status: 'Active' },
    { id: 'CNT004', match: 'RR vs CSK', type: 'Practice', entryFee: 'Free', prizePool: 'Glory', spots: '10000', filled: '10000', status: 'Full' },
    { id: 'CNT005', match: 'PBKS vs GT', type: 'Mega', entryFee: '₹49', prizePool: '₹50 Lakhs', spots: '150000', filled: '0', status: 'Upcoming' },
  ];

  const filteredContests = contests.filter(contest => 
    contest.match.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contest.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contest.id.toLowerCase().includes(searchTerm.toLowerCase())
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
            placeholder="Search contests by match, type, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm font-medium"
          />
        </div>
        <button className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors">
          <Plus className="h-4 w-4" />
          Create Contest
        </button>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Contest Info
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Match
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Entry & Prize
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Spots Filled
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
              {filteredContests.map((contest) => (
                <tr key={contest.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Trophy className="h-5 w-5 text-orange-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-slate-900">{contest.type} Contest</div>
                        <div className="text-xs text-slate-500">{contest.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-900">{contest.match}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-black text-slate-900">{contest.prizePool}</div>
                    <div className="text-xs text-slate-500 font-medium">Entry: {contest.entryFee}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-slate-400" />
                      <div className="text-sm font-medium text-slate-900">
                        {parseInt(contest.filled).toLocaleString()} / {parseInt(contest.spots).toLocaleString()}
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                      <div 
                        className="bg-orange-500 h-1.5 rounded-full" 
                        style={{ width: `${(parseInt(contest.filled) / parseInt(contest.spots)) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-bold rounded-full ${
                      contest.status === 'Active' ? 'bg-green-100 text-green-800' : 
                      contest.status === 'Full' ? 'bg-red-100 text-red-800' : 
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {contest.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-3">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-4 w-4" />
                      </button>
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
