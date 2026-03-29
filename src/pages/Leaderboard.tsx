import { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, Star, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function Leaderboard() {
  const [timeframe, setTimeframe] = useState('Global');

  const leaderboards = [
    { rank: 1, name: 'ShadowNinja', score: '1,245,000', winRate: '85%', trend: 'up', avatar: 'https://picsum.photos/seed/avatar1/100/100' },
    { rank: 2, name: 'CricketKing99', score: '1,120,500', winRate: '78%', trend: 'same', avatar: 'https://picsum.photos/seed/avatar2/100/100' },
    { rank: 3, name: 'NeonRiderX', score: '985,200', winRate: '82%', trend: 'up', avatar: 'https://picsum.photos/seed/avatar3/100/100' },
    { rank: 4, name: 'ProGamer_IN', score: '850,100', winRate: '71%', trend: 'down', avatar: 'https://picsum.photos/seed/avatar4/100/100' },
    { rank: 5, name: 'CyberSamurai', score: '790,050', winRate: '68%', trend: 'up', avatar: 'https://picsum.photos/seed/avatar5/100/100' },
    { rank: 6, name: 'GullyBoy2026', score: '745,800', winRate: '75%', trend: 'same', avatar: 'https://picsum.photos/seed/avatar6/100/100' },
    { rank: 7, name: 'FantasyMaster', score: '690,200', winRate: '65%', trend: 'down', avatar: 'https://picsum.photos/seed/avatar7/100/100' },
    { rank: 8, name: 'RetroQueen', score: '650,000', winRate: '70%', trend: 'up', avatar: 'https://picsum.photos/seed/avatar8/100/100' },
    { rank: 9, name: 'BattleRoyaleKing', score: '610,500', winRate: '62%', trend: 'same', avatar: 'https://picsum.photos/seed/avatar9/100/100' },
    { rank: 10, name: 'SpeedDemon', score: '580,900', winRate: '69%', trend: 'down', avatar: 'https://picsum.photos/seed/avatar10/100/100' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-black uppercase tracking-tighter text-slate-900 sm:text-6xl"
          >
            Global <span className="text-blue-600">Rankings</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto"
          >
            See who's dominating the arena. Climb the ranks to earn exclusive rewards and recognition.
          </motion.p>
        </div>

        {/* Top 3 Podium */}
        <div className="mb-16 flex flex-col items-end justify-center gap-4 sm:flex-row sm:gap-6 lg:gap-10">
          {/* Rank 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="order-2 flex flex-col items-center sm:order-1"
          >
            <div className="relative mb-4 h-24 w-24 rounded-full border-4 border-slate-300 p-1 shadow-lg bg-white">
              <img src={leaderboards[1].avatar} alt={leaderboards[1].name} className="h-full w-full rounded-full object-cover" />
              <div className="absolute -bottom-3 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-slate-300 font-black text-slate-800">2</div>
            </div>
            <h3 className="text-xl font-bold text-slate-800">{leaderboards[1].name}</h3>
            <p className="text-sm font-medium text-slate-500">{leaderboards[1].score} pts</p>
            <div className="mt-4 h-32 w-24 rounded-t-xl bg-gradient-to-t from-slate-200 to-slate-100 border border-slate-200 border-b-0" />
          </motion.div>

          {/* Rank 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="order-1 flex flex-col items-center sm:order-2 z-10"
          >
            <Trophy className="mb-2 h-10 w-10 text-yellow-500 drop-shadow-md" />
            <div className="relative mb-4 h-32 w-32 rounded-full border-4 border-yellow-400 p-1 shadow-xl bg-white">
              <img src={leaderboards[0].avatar} alt={leaderboards[0].name} className="h-full w-full rounded-full object-cover" />
              <div className="absolute -bottom-4 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-yellow-400 font-black text-slate-900 text-xl">1</div>
            </div>
            <h3 className="text-2xl font-black text-yellow-600">{leaderboards[0].name}</h3>
            <p className="text-base font-bold text-slate-700">{leaderboards[0].score} pts</p>
            <div className="mt-4 h-40 w-32 rounded-t-xl bg-gradient-to-t from-yellow-100 to-yellow-50 border border-yellow-200 border-b-0" />
          </motion.div>

          {/* Rank 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="order-3 flex flex-col items-center"
          >
            <div className="relative mb-4 h-24 w-24 rounded-full border-4 border-orange-400 p-1 shadow-lg bg-white">
              <img src={leaderboards[2].avatar} alt={leaderboards[2].name} className="h-full w-full rounded-full object-cover" />
              <div className="absolute -bottom-3 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-orange-400 font-black text-white">3</div>
            </div>
            <h3 className="text-xl font-bold text-slate-800">{leaderboards[2].name}</h3>
            <p className="text-sm font-medium text-slate-500">{leaderboards[2].score} pts</p>
            <div className="mt-4 h-24 w-24 rounded-t-xl bg-gradient-to-t from-orange-100 to-orange-50 border border-orange-200 border-b-0" />
          </motion.div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            {['Global', 'Weekly', 'Monthly'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`rounded-full px-6 py-2 text-sm font-bold transition-all ${
                  timeframe === tf
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">Rank</th>
                  <th scope="col" className="px-6 py-4 font-bold">Player</th>
                  <th scope="col" className="px-6 py-4 font-bold text-right">Score</th>
                  <th scope="col" className="px-6 py-4 font-bold text-right">Win Rate</th>
                  <th scope="col" className="px-6 py-4 font-bold text-center">Trend</th>
                </tr>
              </thead>
              <tbody>
                {leaderboards.slice(3).map((player, i) => (
                  <tr key={player.rank} className="border-b border-slate-100 transition-colors hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4 font-black text-slate-400">
                      #{player.rank}
                    </td>
                    <td className="flex items-center gap-3 whitespace-nowrap px-6 py-4">
                      <img src={player.avatar} alt={player.name} className="h-10 w-10 rounded-full border border-slate-200" />
                      <span className="font-bold text-slate-900">{player.name}</span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-mono font-bold text-blue-600">
                      {player.score}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-medium text-slate-700">
                      {player.winRate}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-center">
                      <div className="flex justify-center">
                        {player.trend === 'up' && <TrendingUp className="h-5 w-5 text-green-500" />}
                        {player.trend === 'down' && <TrendingDown className="h-5 w-5 text-red-500" />}
                        {player.trend === 'same' && <Minus className="h-5 w-5 text-slate-400" />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
