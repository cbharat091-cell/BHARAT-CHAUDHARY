import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Info, Plus, Minus } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { getProcessedMatches } from '../data/matches';
import { getPlayersForMatch } from '../data/players';

export default function CreateTeam() {
  const { matchId } = useParams();
  const [activeRole, setActiveRole] = useState<'WK' | 'BAT' | 'AR' | 'BOWL'>('WK');
  const [team, setTeam] = useState<number[]>([]);
  
  const matches = getProcessedMatches();
  const match = matches.find(m => m.id === matchId);

  const players = useMemo(() => {
    if (!match) return [];
    return getPlayersForMatch(match.teamA.short, match.teamB.short);
  }, [match]);

  const creditsUsed = team.reduce((acc, id) => {
    const player = players.find(p => p.id === id);
    return acc + (player?.credits || 0);
  }, 0);
  const creditsLeft = 100 - creditsUsed;

  const togglePlayer = (id: number) => {
    if (team.includes(id)) {
      setTeam(team.filter(pId => pId !== id));
    } else {
      if (team.length < 11 && creditsLeft >= (players.find(p => p.id === id)?.credits || 0)) {
        setTeam([...team, id]);
      }
    }
  };

  const filteredPlayers = players.filter(p => p.role === activeRole);

  return (
    <div className="mx-auto max-w-3xl bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-16 z-40 bg-slate-900 px-4 py-4 text-white shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Link to="/matches" className="text-slate-300 hover:text-white">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h2 className="text-sm font-bold">{match ? `${match.teamA.short} vs ${match.teamB.short}` : 'Match Details'}</h2>
              <p className="text-xs text-slate-400">{match ? match.time : 'Loading...'}</p>
            </div>
          </div>
          <button className="text-slate-300 hover:text-white">
            <Info className="h-5 w-5" />
          </button>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between text-sm font-bold">
          <div className="flex flex-col">
            <span className="text-slate-400 text-xs">Players</span>
            <span>{team.length}/11</span>
          </div>
          <div className="flex gap-1">
            {[...Array(11)].map((_, i) => (
              <div key={i} className={`h-2 w-6 rounded-sm ${i < team.length ? 'bg-orange-500' : 'bg-slate-700'}`} />
            ))}
          </div>
          <div className="flex flex-col text-right">
            <span className="text-slate-400 text-xs">Credits Left</span>
            <span className={creditsLeft < 0 ? 'text-red-400' : 'text-white'}>{creditsLeft.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Role Tabs */}
      <div className="sticky top-[120px] z-30 flex bg-white border-b border-slate-200 shadow-sm">
        {(['WK', 'BAT', 'AR', 'BOWL'] as const).map((role) => {
          const count = team.filter(id => players.find(p => p.id === id)?.role === role).length;
          return (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeRole === role
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {role} ({count})
            </button>
          );
        })}
      </div>

      {/* Player List */}
      <div className="divide-y divide-slate-100">
        <div className="flex px-4 py-2 bg-slate-50 text-xs font-bold text-slate-500">
          <div className="flex-1">PLAYER</div>
          <div className="w-16 text-center">POINTS</div>
          <div className="w-16 text-center">CREDITS</div>
          <div className="w-10"></div>
        </div>
        
        {filteredPlayers.map((player) => {
          const isSelected = team.includes(player.id);
          return (
            <motion.div
              key={player.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`flex items-center px-4 py-3 transition-colors ${isSelected ? 'bg-orange-50' : 'bg-white hover:bg-slate-50'}`}
              onClick={() => togglePlayer(player.id)}
            >
              <div className="relative mr-3">
                <div className="h-10 w-10 rounded-full bg-slate-200 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${player.name}`} alt={player.name} />
                </div>
                <div className="absolute -bottom-1 -right-1 rounded bg-slate-900 px-1 text-[10px] font-bold text-white">
                  {player.team}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-slate-900">{player.name}</h3>
                <p className="text-xs text-slate-500">Sel by 65%</p>
              </div>
              <div className="w-16 text-center text-sm font-bold text-slate-700">{player.points}</div>
              <div className="w-16 text-center text-sm font-bold text-slate-900">{player.credits}</div>
              <div className="w-10 flex justify-end">
                <button
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    isSelected ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}
                >
                  {isSelected ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <div className="flex gap-4">
            <button className="text-sm font-bold text-slate-500 hover:text-slate-900">Team Preview</button>
          </div>
          <button
            disabled={team.length !== 11}
            className="rounded bg-orange-500 px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
