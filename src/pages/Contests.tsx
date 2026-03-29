import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Users, Zap, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { getProcessedMatches } from '../data/matches';

const contests = [
  {
    id: 'c1',
    name: 'Mega Contest',
    prizePool: '₹50 Crores',
    entryFee: 49,
    totalSpots: 10000000,
    joinedSpots: 8500000,
    firstPrize: '₹1.5 Crores + Audi',
    winners: '60%',
    type: 'mega',
  },
  {
    id: 'c2',
    name: 'Head to Head',
    prizePool: '₹1,000',
    entryFee: 575,
    totalSpots: 2,
    joinedSpots: 1,
    firstPrize: '₹1,000',
    winners: '50%',
    type: 'h2h',
  },
  {
    id: 'c3',
    name: 'Winner Takes All',
    prizePool: '₹10,000',
    entryFee: 3333,
    totalSpots: 4,
    joinedSpots: 2,
    firstPrize: '₹10,000',
    winners: '25%',
    type: 'winner-takes-all',
  },
  {
    id: 'c4',
    name: 'Practice Contest',
    prizePool: 'Glory',
    entryFee: 0,
    totalSpots: 10000,
    joinedSpots: 4500,
    firstPrize: 'Skill',
    winners: '100%',
    type: 'practice',
  },
];

export default function Contests() {
  const { matchId } = useParams();
  const matches = getProcessedMatches();
  const match = matches.find((m) => m.id === matchId);

  return (
    <div className="mx-auto max-w-3xl bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-16 z-40 bg-slate-900 px-4 py-4 text-white shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/matches" className="text-slate-300 hover:text-white">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h2 className="text-sm font-bold">
                {match ? `${match.teamA.short} vs ${match.teamB.short}` : 'Match Details'}
              </h2>
              <p className="text-xs text-slate-400">{match ? match.time : 'Loading...'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to={`/create-team/${matchId}`}
              className="rounded bg-orange-500 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-orange-600"
            >
              Create Team
            </Link>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-[104px] z-30 flex gap-2 overflow-x-auto bg-white px-4 py-3 shadow-sm no-scrollbar">
        {['All', 'Mega', 'H2H', 'Practice'].map((filter) => (
          <button
            key={filter}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              filter === 'All'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Contests List */}
      <div className="p-4 space-y-4">
        {contests.map((contest, index) => {
          const fillPercentage = (contest.joinedSpots / contest.totalSpots) * 100;
          
          return (
            <motion.div
              key={contest.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Prize Pool</span>
                    <h3 className="text-xl font-black text-slate-900">{contest.prizePool}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Entry</span>
                    <button className="ml-2 rounded bg-green-600 px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-green-700">
                      {contest.entryFee === 0 ? 'Free' : `₹${contest.entryFee}`}
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-2">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-orange-500"
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs font-medium text-slate-500">
                    <span className="text-red-500">{contest.totalSpots - contest.joinedSpots} spots left</span>
                    <span>{contest.totalSpots} spots</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Trophy className="h-3.5 w-3.5 text-yellow-500" />
                    {contest.firstPrize}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-blue-500" />
                    {contest.winners}
                  </span>
                </div>
                {contest.type === 'mega' && (
                  <span className="flex items-center gap-1 text-green-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Guaranteed
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
