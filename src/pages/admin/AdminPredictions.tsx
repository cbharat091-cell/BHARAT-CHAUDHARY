import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings, AlertTriangle, CheckCircle, PauseCircle, PlayCircle, TrendingUp, DollarSign } from 'lucide-react';
import { io } from 'socket.io-client';

interface AdminOddsData {
  matchId: string;
  totalBetA: number;
  totalBetB: number;
  baseOddsA: number;
  baseOddsB: number;
  margin: number;
  isFrozen: boolean;
  manualOverrideA?: number;
  manualOverrideB?: number;
  currentOddsA: number;
  currentOddsB: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  totalPool: number;
}

export default function AdminPredictions() {
  const [oddsData, setOddsData] = useState<AdminOddsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingMatch, setEditingMatch] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ overrideA: '', overrideB: '' });

  useEffect(() => {
    const fetchAdminOdds = async () => {
      try {
        const res = await fetch('/api/admin/odds');
        const data = await res.json();
        setOddsData(data);
      } catch (err) {
        console.error('Failed to fetch admin odds:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminOdds();

    const socket = io();
    socket.on('admin_odds_update', (data) => {
      setOddsData(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleToggleFreeze = async (matchId: string, currentStatus: boolean) => {
    try {
      await fetch(`/api/admin/odds/${matchId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFrozen: !currentStatus })
      });
    } catch (err) {
      console.error('Failed to toggle freeze:', err);
    }
  };

  const handleSaveOverride = async (matchId: string) => {
    try {
      const payload: any = {};
      if (editForm.overrideA) payload.manualOverrideA = parseFloat(editForm.overrideA);
      if (editForm.overrideB) payload.manualOverrideB = parseFloat(editForm.overrideB);
      
      if (!editForm.overrideA && !editForm.overrideB) {
        payload.manualOverrideA = null;
        payload.manualOverrideB = null;
      }

      await fetch(`/api/admin/odds/${matchId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      setEditingMatch(null);
    } catch (err) {
      console.error('Failed to save override:', err);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading prediction data...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-slate-900">Prediction Engine Control</h1>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" /> Live
          </span>
        </div>
      </div>

      <div className="grid gap-6">
        {oddsData.map((match) => (
          <motion.div
            key={match.matchId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Match ID: {match.matchId}</h3>
                <div className="mt-1 flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    match.riskLevel === 'High' ? 'bg-red-100 text-red-700' :
                    match.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {match.riskLevel === 'High' && <AlertTriangle className="h-3 w-3" />}
                    {match.riskLevel === 'Medium' && <AlertTriangle className="h-3 w-3" />}
                    {match.riskLevel === 'Low' && <CheckCircle className="h-3 w-3" />}
                    {match.riskLevel} Risk
                  </span>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    match.isFrozen ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {match.isFrozen ? <PauseCircle className="h-3 w-3" /> : <PlayCircle className="h-3 w-3" />}
                    {match.isFrozen ? 'Frozen' : 'Active'}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleToggleFreeze(match.matchId, match.isFrozen)}
                  className={`rounded-lg px-4 py-2 text-sm font-bold text-white transition-colors ${
                    match.isFrozen ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
                  }`}
                >
                  {match.isFrozen ? 'Unfreeze Betting' : 'Freeze Betting'}
                </button>
                <button
                  onClick={() => {
                    setEditingMatch(editingMatch === match.matchId ? null : match.matchId);
                    setEditForm({
                      overrideA: match.manualOverrideA?.toString() || '',
                      overrideB: match.manualOverrideB?.toString() || ''
                    });
                  }}
                  className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-200"
                >
                  <Settings className="h-4 w-4 inline-block mr-1" /> Override Odds
                </button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Pool Stats */}
              <div className="rounded-xl bg-slate-50 p-4">
                <h4 className="text-sm font-bold text-slate-500 mb-3 flex items-center gap-2">
                  <DollarSign className="h-4 w-4" /> Pool Distribution
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-700">Team A Pool</span>
                    <span className="font-bold text-slate-900">₹{match.totalBetA.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-700">Team B Pool</span>
                    <span className="font-bold text-slate-900">₹{match.totalBetB.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 mt-2 border-t border-slate-200 flex justify-between text-sm">
                    <span className="font-bold text-slate-900">Total Pool</span>
                    <span className="font-black text-blue-600">₹{match.totalPool.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Current Odds */}
              <div className="rounded-xl bg-slate-50 p-4">
                <h4 className="text-sm font-bold text-slate-500 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" /> Current Odds
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-slate-700">Team A</span>
                    <span className="inline-flex items-center rounded-md bg-slate-900 px-2 py-1 font-mono font-bold text-white">
                      {match.currentOddsA}x
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-slate-700">Team B</span>
                    <span className="inline-flex items-center rounded-md bg-slate-900 px-2 py-1 font-mono font-bold text-white">
                      {match.currentOddsB}x
                    </span>
                  </div>
                  {(match.manualOverrideA || match.manualOverrideB) && (
                    <div className="pt-2 mt-2 border-t border-slate-200 text-xs font-bold text-orange-600">
                      Manual Override Active
                    </div>
                  )}
                </div>
              </div>

              {/* Edit Form */}
              {editingMatch === match.matchId && (
                <div className="rounded-xl bg-orange-50 border border-orange-200 p-4">
                  <h4 className="text-sm font-bold text-orange-900 mb-3">Manual Override</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-orange-800 mb-1">Team A Odds</label>
                      <input
                        type="number"
                        step="0.01"
                        value={editForm.overrideA}
                        onChange={(e) => setEditForm({ ...editForm, overrideA: e.target.value })}
                        placeholder="e.g. 1.50"
                        className="w-full rounded-lg border border-orange-200 px-3 py-1.5 text-sm focus:border-orange-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-orange-800 mb-1">Team B Odds</label>
                      <input
                        type="number"
                        step="0.01"
                        value={editForm.overrideB}
                        onChange={(e) => setEditForm({ ...editForm, overrideB: e.target.value })}
                        placeholder="e.g. 2.10"
                        className="w-full rounded-lg border border-orange-200 px-3 py-1.5 text-sm focus:border-orange-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => handleSaveOverride(match.matchId)}
                        className="flex-1 rounded-lg bg-orange-500 py-1.5 text-xs font-bold text-white hover:bg-orange-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditForm({ overrideA: '', overrideB: '' });
                          handleSaveOverride(match.matchId);
                        }}
                        className="flex-1 rounded-lg bg-slate-200 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-300"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
