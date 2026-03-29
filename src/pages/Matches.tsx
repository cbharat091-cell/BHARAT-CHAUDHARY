import { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { getProcessedMatches } from '../data/matches';

export default function Matches() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'live' | 'completed'>('upcoming');

  const matches = getProcessedMatches();
  const filteredMatches = matches.filter((m) => m.status === activeTab);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-black tracking-tight text-slate-900">Matches</h1>
      </div>

      <div className="mb-6 flex space-x-2 rounded-lg bg-white p-1 shadow-sm border border-slate-200">
        {(['upcoming', 'live', 'completed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-md py-2 text-sm font-bold capitalize transition-colors ${
              activeTab === tab
                ? 'bg-slate-900 text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredMatches.length > 0 ? (
          filteredMatches.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl bg-white shadow-sm border border-slate-200 transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2">
                <span className="text-xs font-bold text-slate-500">{match.series}</span>
                {match.status === 'live' ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-red-500">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                    LIVE
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-bold text-slate-500">
                    <Clock className="h-3 w-3" />
                    {match.time}
                  </span>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col items-center gap-2">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${match.teamA.color} text-white font-black shadow-inner`}>
                      {match.teamA.short}
                    </div>
                    <span className="text-sm font-bold text-slate-700">{match.teamA.short}</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-400">VS</span>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${match.teamB.color} text-white font-black shadow-inner`}>
                      {match.teamB.short}
                    </div>
                    <span className="text-sm font-bold text-slate-700">{match.teamB.short}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 px-4 py-3 border-t border-slate-100">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-slate-500">Prize Pool</span>
                  <span className="text-sm font-black text-slate-900">{match.prizePool}</span>
                </div>
                {match.status === 'live' ? (
                  <Link
                    to={`/live/${match.id}`}
                    className="flex items-center gap-1 rounded bg-red-500 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-red-600"
                  >
                    Watch Live <ChevronRight className="h-4 w-4" />
                  </Link>
                ) : match.status === 'completed' ? (
                  <Link
                    to={`/live/${match.id}`}
                    className="flex items-center gap-1 rounded bg-slate-800 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-slate-900"
                  >
                    View Results <ChevronRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <Link
                    to={`/contests/${match.id}`}
                    className="flex items-center gap-1 rounded bg-orange-500 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-orange-600"
                  >
                    Join Contests <ChevronRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-12 text-center">
            <p className="text-slate-500 font-medium">No {activeTab} matches found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
