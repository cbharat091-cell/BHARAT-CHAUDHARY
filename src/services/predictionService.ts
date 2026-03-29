export interface MatchOdds {
  matchId: string;
  totalBetA: number;
  totalBetB: number;
  baseOddsA: number;
  baseOddsB: number;
  margin: number; // Platform commission margin (e.g., 0.1 for 10%)
  isFrozen: boolean;
}

export interface PredictionBet {
  id: string;
  userId: string;
  matchId: string;
  selectedTeam: 'A' | 'B';
  amount: number;
  odds: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost' | 'cancelled';
  createdAt: string;
}

// Mock Database
let oddsDb: Record<string, MatchOdds> = {
  'm1': { matchId: 'm1', totalBetA: 50000, totalBetB: 20000, baseOddsA: 1.85, baseOddsB: 1.85, margin: 0.1, isFrozen: false },
  'm2': { matchId: 'm2', totalBetA: 10000, totalBetB: 12000, baseOddsA: 1.90, baseOddsB: 1.90, margin: 0.1, isFrozen: false },
};

let betsDb: PredictionBet[] = [];

/**
 * Calculates dynamic odds based on the pari-mutuel system with a platform margin.
 * odds = (Total Pool * (1 - margin)) / Total Bets on Team
 */
export const getDynamicOdds = (matchId: string) => {
  const odds = oddsDb[matchId];
  if (!odds) {
    return { oddsA: 1.85, oddsB: 1.85, isFrozen: false };
  }

  if (odds.isFrozen) {
    return { oddsA: 0, oddsB: 0, isFrozen: true };
  }

  const totalPool = odds.totalBetA + odds.totalBetB;
  
  // If no bets yet, return base odds
  if (totalPool === 0) {
    return { oddsA: odds.baseOddsA, oddsB: odds.baseOddsB, isFrozen: false };
  }

  const availablePool = totalPool * (1 - odds.margin);

  // Calculate dynamic odds, cap at minimum 1.01 and maximum 10.0 to prevent extreme values
  let calcOddsA = odds.totalBetA > 0 ? availablePool / odds.totalBetA : odds.baseOddsA * 2;
  let calcOddsB = odds.totalBetB > 0 ? availablePool / odds.totalBetB : odds.baseOddsB * 2;

  // Smooth out extreme odds if one side has very little money compared to the other
  // by blending with base odds if total pool is small
  if (totalPool < 10000) {
    calcOddsA = (calcOddsA + odds.baseOddsA) / 2;
    calcOddsB = (calcOddsB + odds.baseOddsB) / 2;
  }

  return {
    oddsA: Math.max(1.1, Math.min(10.0, Number(calcOddsA.toFixed(2)))),
    oddsB: Math.max(1.1, Math.min(10.0, Number(calcOddsB.toFixed(2)))),
    isFrozen: false,
    totalA: odds.totalBetA,
    totalB: odds.totalBetB
  };
};

/**
 * Places a prediction bet with risk control and basic fraud checks.
 */
export const placePrediction = (userId: string, matchId: string, selectedTeam: 'A' | 'B', amount: number) => {
  const currentOdds = getDynamicOdds(matchId);
  
  if (currentOdds.isFrozen) {
    throw new Error("Betting is currently frozen for this match.");
  }

  if (amount < 10) {
    throw new Error("Minimum prediction amount is ₹10.");
  }

  if (amount > 10000) {
    throw new Error("Maximum prediction amount per transaction is ₹10,000.");
  }

  // Basic Fraud Check: Prevent rapid repeated high-value bets (mock logic)
  const recentUserBets = betsDb.filter(b => b.userId === userId && b.matchId === matchId);
  if (recentUserBets.length >= 5) {
    throw new Error("Fraud Alert: Too many predictions placed for this match. Account flagged.");
  }

  const oddsApplied = selectedTeam === 'A' ? currentOdds.oddsA : currentOdds.oddsB;
  const potentialWin = amount * oddsApplied;

  // Risk Control: Check if this bet creates too much exposure
  const oddsRecord = oddsDb[matchId] || { matchId, totalBetA: 0, totalBetB: 0, baseOddsA: 1.85, baseOddsB: 1.85, margin: 0.1, isFrozen: false };
  
  const newTotalA = oddsRecord.totalBetA + (selectedTeam === 'A' ? amount : 0);
  const newTotalB = oddsRecord.totalBetB + (selectedTeam === 'B' ? amount : 0);
  
  // Max exposure limit (e.g., platform doesn't want to owe more than ₹1,000,000 on a single match)
  const maxExposure = 1000000;
  if ((selectedTeam === 'A' && newTotalA * oddsApplied > maxExposure) || 
      (selectedTeam === 'B' && newTotalB * oddsApplied > maxExposure)) {
    // Auto-freeze if risk threshold exceeded
    oddsRecord.isFrozen = true;
    oddsDb[matchId] = oddsRecord;
    throw new Error("Risk threshold exceeded. Betting temporarily frozen.");
  }

  // Update odds DB
  oddsRecord.totalBetA = newTotalA;
  oddsRecord.totalBetB = newTotalB;
  oddsDb[matchId] = oddsRecord;

  // Create bet record
  const newBet: PredictionBet = {
    id: `PRED${Math.floor(Math.random() * 1000000)}`,
    userId,
    matchId,
    selectedTeam,
    amount,
    odds: oddsApplied,
    potentialWin: Number(potentialWin.toFixed(2)),
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  betsDb.push(newBet);

  return newBet;
};

export const getAdminOddsData = () => {
  return Object.values(oddsDb).map(odds => {
    const current = getDynamicOdds(odds.matchId);
    const totalPool = odds.totalBetA + odds.totalBetB;
    const maxLiability = Math.max(odds.totalBetA * current.oddsA, odds.totalBetB * current.oddsB);
    const riskLevel = maxLiability > totalPool * 1.5 ? 'High' : maxLiability > totalPool * 1.1 ? 'Medium' : 'Low';

    return {
      ...odds,
      currentOddsA: current.oddsA,
      currentOddsB: current.oddsB,
      riskLevel,
      totalPool
    };
  });
};

export const updateAdminOdds = (matchId: string, updates: Partial<MatchOdds>) => {
  if (oddsDb[matchId]) {
    oddsDb[matchId] = { ...oddsDb[matchId], ...updates };
  }
};
