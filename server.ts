import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import path from 'path';

// --- Database Mock (In-Memory) ---
interface MatchOdds {
  matchId: string;
  totalBetA: number;
  totalBetB: number;
  baseOddsA: number;
  baseOddsB: number;
  margin: number;
  isFrozen: boolean;
  manualOverrideA?: number;
  manualOverrideB?: number;
}

interface PredictionBet {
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

const oddsDb: Record<string, MatchOdds> = {
  'm1': { matchId: 'm1', totalBetA: 50000, totalBetB: 20000, baseOddsA: 1.85, baseOddsB: 1.85, margin: 0.1, isFrozen: false },
  'm2': { matchId: 'm2', totalBetA: 10000, totalBetB: 12000, baseOddsA: 1.90, baseOddsB: 1.90, margin: 0.1, isFrozen: false },
  'm3': { matchId: 'm3', totalBetA: 0, totalBetB: 0, baseOddsA: 1.95, baseOddsB: 1.95, margin: 0.1, isFrozen: false },
};

const betsDb: PredictionBet[] = [];

// --- Core Logic ---
const getDynamicOdds = (matchId: string) => {
  const odds = oddsDb[matchId];
  if (!odds) {
    return { oddsA: 1.85, oddsB: 1.85, isFrozen: false, totalA: 0, totalB: 0 };
  }

  if (odds.isFrozen) {
    return { oddsA: 0, oddsB: 0, isFrozen: true, totalA: odds.totalBetA, totalB: odds.totalBetB };
  }

  // Manual override check
  if (odds.manualOverrideA && odds.manualOverrideB) {
    return {
      oddsA: odds.manualOverrideA,
      oddsB: odds.manualOverrideB,
      isFrozen: false,
      totalA: odds.totalBetA,
      totalB: odds.totalBetB
    };
  }

  const totalPool = odds.totalBetA + odds.totalBetB;
  
  if (totalPool === 0) {
    return { oddsA: odds.baseOddsA, oddsB: odds.baseOddsB, isFrozen: false, totalA: 0, totalB: 0 };
  }

  const availablePool = totalPool * (1 - odds.margin);

  let calcOddsA = odds.totalBetA > 0 ? availablePool / odds.totalBetA : odds.baseOddsA * 2;
  let calcOddsB = odds.totalBetB > 0 ? availablePool / odds.totalBetB : odds.baseOddsB * 2;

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

// --- Server Setup ---
async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: { origin: '*' }
  });
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- API Routes ---
  
  // Get odds for a match
  app.get('/api/odds/:matchId', (req, res) => {
    const { matchId } = req.params;
    res.json(getDynamicOdds(matchId));
  });

  // Place a prediction
  app.post('/api/predict', (req, res) => {
    try {
      const { userId, matchId, selectedTeam, amount } = req.body;
      
      if (!userId || !matchId || !selectedTeam || !amount) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const currentOdds = getDynamicOdds(matchId);
      
      if (currentOdds.isFrozen) {
        return res.status(400).json({ error: 'Betting is currently frozen for this match.' });
      }

      if (amount < 10) return res.status(400).json({ error: 'Minimum prediction amount is ₹10.' });
      if (amount > 10000) return res.status(400).json({ error: 'Maximum prediction amount per transaction is ₹10,000.' });

      // Fraud Check
      const recentUserBets = betsDb.filter(b => b.userId === userId && b.matchId === matchId);
      if (recentUserBets.length >= 5) {
        return res.status(403).json({ error: 'Fraud Alert: Too many predictions placed for this match. Account flagged.' });
      }

      const oddsApplied = selectedTeam === 'A' ? currentOdds.oddsA : currentOdds.oddsB;
      const potentialWin = amount * oddsApplied;

      // Risk Control
      if (!oddsDb[matchId]) {
        oddsDb[matchId] = { matchId, totalBetA: 0, totalBetB: 0, baseOddsA: 1.85, baseOddsB: 1.85, margin: 0.1, isFrozen: false };
      }
      
      const oddsRecord = oddsDb[matchId];
      const newTotalA = oddsRecord.totalBetA + (selectedTeam === 'A' ? amount : 0);
      const newTotalB = oddsRecord.totalBetB + (selectedTeam === 'B' ? amount : 0);
      
      const maxExposure = 1000000;
      if ((selectedTeam === 'A' && newTotalA * oddsApplied > maxExposure) || 
          (selectedTeam === 'B' && newTotalB * oddsApplied > maxExposure)) {
        oddsRecord.isFrozen = true;
        io.emit(`odds_update_${matchId}`, getDynamicOdds(matchId));
        return res.status(400).json({ error: 'Risk threshold exceeded. Betting temporarily frozen.' });
      }

      oddsRecord.totalBetA = newTotalA;
      oddsRecord.totalBetB = newTotalB;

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

      // Broadcast updated odds to all clients
      io.emit(`odds_update_${matchId}`, getDynamicOdds(matchId));
      // Broadcast admin update
      io.emit('admin_odds_update', Object.values(oddsDb).map(o => ({ ...o, current: getDynamicOdds(o.matchId) })));

      res.json({ success: true, bet: newBet });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin: Get all odds
  app.get('/api/admin/odds', (req, res) => {
    const adminData = Object.values(oddsDb).map(odds => {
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
    res.json(adminData);
  });

  // Admin: Get dashboard stats
  app.get('/api/admin/stats', (req, res) => {
    const totalUsers = 1245600; // Mock total users
    const activeMatches = Object.keys(oddsDb).length;
    
    // Calculate total revenue from bets (margin)
    let totalRevenue = 0;
    Object.values(oddsDb).forEach(odds => {
      const pool = odds.totalBetA + odds.totalBetB;
      totalRevenue += pool * odds.margin;
    });

    res.json({
      totalUsers,
      activeMatches,
      totalRevenue,
      activeContests: 1204 // Mock active contests
    });
  });

  // Admin: Update odds/freeze
  app.post('/api/admin/odds/:matchId', (req, res) => {
    const { matchId } = req.params;
    const updates = req.body;
    
    if (oddsDb[matchId]) {
      oddsDb[matchId] = { ...oddsDb[matchId], ...updates };
      io.emit(`odds_update_${matchId}`, getDynamicOdds(matchId));
      io.emit('admin_odds_update', Object.values(oddsDb).map(o => ({ ...o, current: getDynamicOdds(o.matchId) })));
      res.json({ success: true, odds: oddsDb[matchId] });
    } else {
      res.status(404).json({ error: 'Match not found' });
    }
  });

  // --- WebSockets ---
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    
    socket.on('subscribe_match', (matchId) => {
      socket.join(`match_${matchId}`);
      socket.emit(`odds_update_${matchId}`, getDynamicOdds(matchId));
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
