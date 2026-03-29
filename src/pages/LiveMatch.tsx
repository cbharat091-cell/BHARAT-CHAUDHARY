import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Activity, Trophy } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { getProcessedMatches } from '../data/matches';

export default function LiveMatch() {
  const { matchId } = useParams();
  const matches = getProcessedMatches();
  const match = matches.find((m) => m.id === matchId);

  const [score, setScore] = useState({
    teamA: { runs: 145, wickets: 3, overs: '15.2' },
    teamB: { runs: 0, wickets: 0, overs: '0.0' },
    currentInnings: 1,
  });

  const [myPoints, setMyPoints] = useState(450);
  const [myRank, setMyRank] = useState(1205);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setScore((prev) => ({
        ...prev,
        teamA: {
          ...prev.teamA,
          runs: prev.teamA.runs + Math.floor(Math.random() * 4),
          overs: (parseFloat(prev.teamA.overs) + 0.1).toFixed(1),
        },
      }));
      setMyPoints((prev) => prev + Math.floor(Math.random() * 10));
      setMyRank((prev) => Math.max(1, prev - Math.floor(Math.random() * 5)));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!match) return <div>Match not found</div>;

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
                {match.teamA.short} vs {match.teamB.short}
              </h2>
              <div className="flex items-center gap-1 text-xs text-red-400 font-bold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                LIVE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Scorecard */}
      <div className="bg-white p-6 shadow-sm border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-2">
            <div className={`flex h-16 w-16 items-center justify-center rounded-full ${match.teamA.color} text-white text-xl font-black shadow-inner`}>
              {match.teamA.short}
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-slate-900">
                {score.teamA.runs}/{score.teamA.wickets}
              </div>
              <div className="text-xs font-bold text-slate-500">({score.teamA.overs})</div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-sm font-bold text-slate-400">VS</span>
            <span className="mt-2 text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-full">
              Innings {score.currentInnings}
            </span>
          </div>

          <div className="flex flex-col items-center gap-2 opacity-50">
            <div className={`flex h-16 w-16 items-center justify-center rounded-full ${match.teamB.color} text-white text-xl font-black shadow-inner`}>
              {match.teamB.short}
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-slate-900">
                {score.teamB.runs}/{score.teamB.wickets}
              </div>
              <div className="text-xs font-bold text-slate-500">({score.teamB.overs})</div>
            </div>
          </div>
        </div>
      </div>

      {/* My Performance */}
      <div className="p-4">
        <h3 className="mb-4 text-lg font-black text-slate-900">My Performance</h3>
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            key={myPoints}
            initial={{ scale: 0.95, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-xl border border-orange-200 bg-orange-50 p-4"
          >
            <div className="flex items-center gap-2 text-orange-600 mb-2">
              <Activity className="h-5 w-5" />
              <span className="text-xs font-bold uppercase">Total Points</span>
            </div>
            <div className="text-3xl font-black text-slate-900">{myPoints}</div>
          </motion.div>

          <motion.div
            key={myRank}
            initial={{ scale: 0.95, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-xl border border-blue-200 bg-blue-50 p-4"
          >
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <Trophy className="h-5 w-5" />
              <span className="text-xs font-bold uppercase">Current Rank</span>
            </div>
            <div className="text-3xl font-black text-slate-900">#{myRank}</div>
          </motion.div>
        </div>
      </div>

      {/* Live Leaderboard Snippet */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-black text-slate-900">Live Leaderboard</h3>
          <Link to="/leaderboard" className="text-sm font-bold text-orange-500 hover:text-orange-600">
            View Full
          </Link>
        </div>
        
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex bg-slate-50 px-4 py-2 text-xs font-bold text-slate-500 border-b border-slate-100">
            <div className="w-12">RANK</div>
            <div className="flex-1">TEAM NAME</div>
            <div className="w-20 text-right">POINTS</div>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { rank: 1, name: 'CricketKing99', points: myPoints + 150 },
              { rank: 2, name: 'DhoniFan', points: myPoints + 120 },
              { rank: 3, name: 'ProGamer', points: myPoints + 90 },
              { rank: myRank, name: 'Bharat Chaudhary (You)', points: myPoints, isMe: true },
            ].map((user, i) => (
              <div key={i} className={`flex items-center px-4 py-3 ${user.isMe ? 'bg-orange-50/50' : ''}`}>
                <div className="w-12 text-sm font-black text-slate-900">#{user.rank}</div>
                <div className="flex-1 flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-slate-200 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt={user.name} />
                  </div>
                  <span className={`text-sm font-bold ${user.isMe ? 'text-orange-600' : 'text-slate-700'}`}>
                    {user.name}
                  </span>
                </div>
                <div className="w-20 text-right text-sm font-black text-slate-900">{user.points}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
