import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, TrendingUp, AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router';
import { getProcessedMatches } from '../data/matches';
import { io } from 'socket.io-client';

export default function Predict() {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const matches = getProcessedMatches();
  const match = matches.find((m) => m.id === matchId);

  const [selectedTeam, setSelectedTeam] = useState<'A' | 'B' | null>(null);
  const [amount, setAmount] = useState<string>('100');
  const [odds, setOdds] = useState({ oddsA: 1.85, oddsB: 1.85, isFrozen: false, totalA: 0, totalB: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Real-time odds updates via WebSocket
  useEffect(() => {
    if (!matchId) return;

    // Fetch initial odds
    fetch(`/api/odds/${matchId}`)
      .then(res => res.json())
      .then(data => setOdds(data))
      .catch(err => console.error('Failed to fetch initial odds:', err));

    // Connect WebSocket
    const socket = io();
    
    socket.emit('subscribe_match', matchId);
    
    socket.on(`odds_update_${matchId}`, (updatedOdds) => {
      setOdds(updatedOdds);
    });

    return () => {
      socket.disconnect();
    };
  }, [matchId]);

  if (!match) return <div>Match not found</div>;

  const handlePredict = async () => {
    if (!selectedTeam) {
      setError('Please select a team to predict.');
      return;
    }
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount < 10) {
      setError('Minimum prediction amount is ₹10.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'USR001', // Mock user ID
          matchId: match.id,
          selectedTeam,
          amount: numAmount
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place prediction.');
      }

      setSuccess(`Successfully placed ₹${amount} on ${selectedTeam === 'A' ? match.teamA.short : match.teamB.short}. Potential Win: ₹${data.bet.potentialWin}`);
      setAmount('');
      setSelectedTeam(null);
    } catch (err: any) {
      setError(err.message || 'Failed to place prediction.');
    } finally {
      setLoading(false);
    }
  };

  const currentMultiplier = selectedTeam === 'A' ? odds.oddsA : selectedTeam === 'B' ? odds.oddsB : 0;
  const potentialWin = selectedTeam && amount ? (parseFloat(amount) * currentMultiplier).toFixed(2) : '0.00';

  const totalPool = (odds.totalA || 0) + (odds.totalB || 0);
  const trendA = totalPool > 0 ? ((odds.totalA / totalPool) * 100).toFixed(0) : '50';
  const trendB = totalPool > 0 ? ((odds.totalB / totalPool) * 100).toFixed(0) : '50';

  return (
    <div className="mx-auto max-w-3xl bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-16 z-40 bg-slate-900 px-4 py-4 text-white shadow-md">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-slate-300 hover:text-white">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-sm font-bold">Match Winner Prediction</h2>
            <p className="text-xs text-slate-400">{match.teamA.short} vs {match.teamB.short}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Disclaimer */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex gap-3 items-start">
          <ShieldAlert className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-blue-900">Skill-Based Prediction</h4>
            <p className="text-xs text-blue-700 mt-1">
              Predict the match winner based on your sports knowledge. Odds are dynamic and change based on market trends.
            </p>
          </div>
        </div>

        {odds.isFrozen ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <h3 className="text-lg font-bold text-red-900">Betting Frozen</h3>
            <p className="text-sm text-red-700">Predictions are temporarily paused for this match.</p>
          </div>
        ) : (
          <>
            {/* Team Selection */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <h3 className="text-base font-black text-slate-900 mb-4 text-center">Who will win?</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {/* Team A */}
                <button
                  onClick={() => setSelectedTeam('A')}
                  className={`relative overflow-hidden rounded-xl border-2 p-4 transition-all ${
                    selectedTeam === 'A' 
                      ? 'border-orange-500 bg-orange-50' 
                      : 'border-slate-200 bg-white hover:border-orange-200'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${match.teamA.color} text-white font-black shadow-inner`}>
                      {match.teamA.short}
                    </div>
                    <span className="text-sm font-bold text-slate-900">{match.teamA.name}</span>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-sm font-black text-white">
                      {odds.oddsA}x
                    </div>
                    <div className="text-xs font-bold text-slate-500 mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" /> {trendA}% predict this
                    </div>
                  </div>
                  {selectedTeam === 'A' && (
                    <div className="absolute top-2 right-2 text-orange-500">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  )}
                </button>

                {/* Team B */}
                <button
                  onClick={() => setSelectedTeam('B')}
                  className={`relative overflow-hidden rounded-xl border-2 p-4 transition-all ${
                    selectedTeam === 'B' 
                      ? 'border-orange-500 bg-orange-50' 
                      : 'border-slate-200 bg-white hover:border-orange-200'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${match.teamB.color} text-white font-black shadow-inner`}>
                      {match.teamB.short}
                    </div>
                    <span className="text-sm font-bold text-slate-900">{match.teamB.name}</span>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-sm font-black text-white">
                      {odds.oddsB}x
                    </div>
                    <div className="text-xs font-bold text-slate-500 mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" /> {trendB}% predict this
                    </div>
                  </div>
                  {selectedTeam === 'B' && (
                    <div className="absolute top-2 right-2 text-orange-500">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Amount Input */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <label className="block text-sm font-bold text-slate-700 mb-2">Enter Amount (₹)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-slate-500 font-bold">₹</span>
                </div>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="100"
                  className="block w-full pl-8 pr-4 py-3 border-2 border-slate-200 rounded-xl text-lg font-black text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-0 transition-colors"
                />
              </div>
              <div className="mt-3 flex gap-2">
                {[50, 100, 500, 1000].map(val => (
                  <button
                    key={val}
                    onClick={() => setAmount(val.toString())}
                    className="flex-1 rounded-lg border border-slate-200 bg-slate-50 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    +₹{val}
                  </button>
                ))}
              </div>
            </div>

            {/* Potential Win */}
            <div className="bg-slate-900 rounded-xl p-4 text-white flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400 font-medium">Potential Win</p>
                <p className="text-2xl font-black text-green-400">₹{potentialWin}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400 font-medium">Multiplier</p>
                <p className="text-lg font-bold">{currentMultiplier}x</p>
              </div>
            </div>

            {/* Alerts */}
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-bold flex items-center gap-2">
                <AlertCircle className="h-4 w-4" /> {error}
              </div>
            )}
            {success && (
              <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" /> {success}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handlePredict}
              disabled={loading || !selectedTeam || !amount}
              className="w-full rounded-xl bg-orange-500 py-4 text-lg font-black text-white shadow-lg transition-all hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                'Place Prediction'
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
