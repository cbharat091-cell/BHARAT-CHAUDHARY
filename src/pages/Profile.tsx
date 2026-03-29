import { motion } from 'motion/react';
import { User, Trophy, Wallet, History, Settings, ChevronRight, LogOut } from 'lucide-react';
import { Link } from 'react-router';

export default function Profile() {
  return (
    <div className="mx-auto max-w-3xl bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 px-4 py-8 text-white">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-800 border-2 border-orange-500 overflow-hidden">
            <User className="h-10 w-10 text-slate-400" />
          </div>
          <div>
            <h1 className="text-2xl font-black">Bharat Chaudhary</h1>
            <p className="text-sm text-slate-400 font-medium">@bharat_c</p>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-bold text-green-400">
              <ShieldCheck className="h-3 w-3" /> KYC Verified
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-px bg-slate-200 border-b border-slate-200">
        <div className="bg-white p-4 text-center">
          <div className="text-2xl font-black text-slate-900">142</div>
          <div className="text-xs font-bold text-slate-500 uppercase">Matches</div>
        </div>
        <div className="bg-white p-4 text-center">
          <div className="text-2xl font-black text-slate-900">56</div>
          <div className="text-xs font-bold text-slate-500 uppercase">Contests Won</div>
        </div>
        <div className="bg-white p-4 text-center">
          <div className="text-2xl font-black text-green-600">39%</div>
          <div className="text-xs font-bold text-slate-500 uppercase">Win Rate</div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="mt-4 space-y-1">
        <Link to="/wallet" className="flex items-center justify-between bg-white px-4 py-4 transition-colors hover:bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900">My Balance</div>
              <div className="text-xs font-medium text-slate-500">₹4,500.00</div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </Link>

        <Link to="/matches" className="flex items-center justify-between bg-white px-4 py-4 transition-colors hover:bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              <History className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Playing History</div>
              <div className="text-xs font-medium text-slate-500">View past matches and results</div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </Link>

        <Link to="/leaderboard" className="flex items-center justify-between bg-white px-4 py-4 transition-colors hover:bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-50 text-yellow-600">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Leaderboard</div>
              <div className="text-xs font-medium text-slate-500">Check your global ranking</div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </Link>

        <div className="flex items-center justify-between bg-white px-4 py-4 transition-colors hover:bg-slate-50 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Settings</div>
              <div className="text-xs font-medium text-slate-500">App preferences and notifications</div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </div>

        <Link to="/admin" className="flex items-center justify-between bg-white px-4 py-4 transition-colors hover:bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Admin Panel</div>
              <div className="text-xs font-medium text-slate-500">Manage platform and users</div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </Link>
      </div>

      <div className="mt-8 px-4">
        <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-3 font-bold text-red-600 transition-colors hover:bg-red-100">
          <LogOut className="h-5 w-5" />
          Log Out
        </button>
      </div>
    </div>
  );
}

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
