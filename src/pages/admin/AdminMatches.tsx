import { useState } from 'react';
import { Plus, Edit2, Trash2, Calendar, Clock, Search } from 'lucide-react';
import { getProcessedMatches } from '../../data/matches';

export default function AdminMatches() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'live' | 'completed'>('upcoming');

  const matches = getProcessedMatches();
  
  const filteredMatches = matches.filter(match => 
    match.status === activeTab &&
    (match.teamA.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     match.teamB.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     match.series.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex space-x-2 rounded-lg bg-white p-1 shadow-sm border border-slate-200">
          {(['upcoming', 'live', 'completed'] as const).map((tab) => (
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
        
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search matches..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm bg-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-medium"
            />
          </div>
          <button className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors">
            <Plus className="h-4 w-4" />
            Add Match
          </button>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Match Details
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-black text-slate-500 uppercase tracking-wider">
                  Prize Pool
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredMatches.map((match) => (
                <tr key={match.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${match.teamA.color}`}>
                          {match.teamA.short}
                        </div>
                        <span className="text-sm font-bold text-slate-400">vs</span>
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${match.teamB.color}`}>
                          {match.teamB.short}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{match.teamA.short} vs {match.teamB.short}</div>
                        <div className="text-xs text-slate-500">{match.series}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-slate-900 font-medium">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      {match.time.split(',')[0]}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                      <Clock className="h-4 w-4 text-slate-400" />
                      {match.time.split(',')[1]}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-bold rounded-full uppercase ${
                      match.status === 'live' ? 'bg-red-100 text-red-800' : 
                      match.status === 'upcoming' ? 'bg-blue-100 text-blue-800' : 
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {match.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-black text-slate-900">
                    {match.prizePool}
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
        {filteredMatches.length === 0 && (
          <div className="p-8 text-center text-slate-500 font-medium">
            No {activeTab} matches found.
          </div>
        )}
      </div>
    </div>
  );
}
