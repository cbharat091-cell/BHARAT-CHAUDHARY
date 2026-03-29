/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Matches from './pages/Matches';
import CreateTeam from './pages/CreateTeam';
import Wallet from './pages/Wallet';
import Leaderboard from './pages/Leaderboard';
import Auth from './pages/Auth';
import Contests from './pages/Contests';
import Profile from './pages/Profile';
import LiveMatch from './pages/LiveMatch';
import Predict from './pages/Predict';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminMatches from './pages/admin/AdminMatches';
import AdminContests from './pages/admin/AdminContests';
import AdminWallet from './pages/admin/AdminWallet';
import AdminPlayers from './pages/admin/AdminPlayers';
import AdminPredictions from './pages/admin/AdminPredictions';
import AdminFraud from './pages/admin/AdminFraud';
import KYC from './pages/KYC';
import Legal from './pages/Legal';
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="matches" element={<Matches />} />
            <Route path="create-team/:matchId" element={<CreateTeam />} />
            <Route path="contests/:matchId" element={<Contests />} />
            <Route path="live/:matchId" element={<LiveMatch />} />
            <Route path="predict/:matchId" element={<Predict />} />
            <Route path="wallet" element={<Wallet />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="kyc" element={<KYC />} />
            <Route path="legal" element={<Legal />} />
          </Route>
          <Route path="/auth" element={<Auth />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="matches" element={<AdminMatches />} />
            <Route path="players" element={<AdminPlayers />} />
            <Route path="contests" element={<AdminContests />} />
            <Route path="predictions" element={<AdminPredictions />} />
            <Route path="fraud" element={<AdminFraud />} />
            <Route path="wallet" element={<AdminWallet />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
