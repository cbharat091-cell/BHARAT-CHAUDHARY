import { useState } from 'react';
import { motion } from 'motion/react';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Clock, ShieldCheck, X, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router';

export default function Wallet() {
  const navigate = useNavigate();
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Mock User State
  const [wallet, setWallet] = useState({
    total: 5430,
    deposit: 430,
    winning: 5000,
    bonus: 0
  });
  const isKycVerified = false; // Mock KYC status

  const handleDeposit = async () => {
    if (!amount || isNaN(Number(amount))) return;
    setLoading(true);
    
    // Simulate Razorpay Flow
    setTimeout(() => {
      setWallet(prev => ({
        ...prev,
        total: prev.total + Number(amount),
        deposit: prev.deposit + Number(amount)
      }));
      setLoading(false);
      setShowDeposit(false);
      setAmount('');
      alert('Payment Successful via Razorpay Simulation');
    }, 1500);
  };

  const handleWithdraw = async () => {
    if (!amount || isNaN(Number(amount))) return;
    if (Number(amount) > wallet.winning) {
      alert('Amount exceeds winning balance');
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setWallet(prev => ({
        ...prev,
        total: prev.total - Number(amount),
        winning: prev.winning - Number(amount)
      }));
      setLoading(false);
      setShowWithdraw(false);
      setAmount('');
      alert('Withdrawal Request Submitted');
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 pb-24">
      <h1 className="mb-6 text-3xl font-black tracking-tight text-slate-900">My Wallet</h1>

      {/* Balance Card */}
      <div className="mb-8 overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl">
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-400">Total Balance</span>
            <WalletIcon className="h-5 w-5 text-slate-400" />
          </div>
          <div className="text-4xl font-black tracking-tight mb-6">₹{wallet.total.toLocaleString()}</div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6">
            <div>
              <span className="text-xs text-slate-400 block mb-1">Amount Added (Unutilized)</span>
              <span className="text-lg font-bold">₹{wallet.deposit.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block mb-1">Winnings</span>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-green-400">₹{wallet.winning.toLocaleString()}</span>
                <button 
                  onClick={() => {
                    if (!isKycVerified) {
                      navigate('/kyc');
                    } else {
                      setShowWithdraw(true);
                    }
                  }}
                  className="rounded bg-white/10 px-3 py-1 text-xs font-bold hover:bg-white/20 transition-colors"
                >
                  Withdraw
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-orange-500 p-4 flex items-center justify-between">
          <span className="text-sm font-bold">Add cash to join more contests!</span>
          <button 
            onClick={() => setShowDeposit(true)}
            className="rounded bg-white px-4 py-2 text-sm font-bold text-orange-500 hover:bg-slate-100 transition-colors shadow-sm"
          >
            Add Cash
          </button>
        </div>
      </div>

      {/* KYC Banner */}
      {!isKycVerified && (
        <div className="mb-8 bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start gap-3">
          <ShieldCheck className="h-6 w-6 text-orange-500 shrink-0" />
          <div>
            <h3 className="font-bold text-orange-900">Complete your KYC</h3>
            <p className="text-sm text-orange-800 mt-1 mb-3">KYC verification is mandatory to withdraw your winnings to your bank account.</p>
            <Link to="/kyc" className="text-sm font-bold bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
              Verify Now
            </Link>
          </div>
        </div>
      )}

      {/* Trust Banner */}
      <div className="mb-8 flex items-center justify-center gap-2 rounded-lg bg-green-50 py-3 text-sm font-bold text-green-700 border border-green-100">
        <ShieldCheck className="h-5 w-5" />
        100% Secure & Legal. Instant Withdrawals.
      </div>

      {/* Transactions */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900">Recent Transactions</h2>
        <div className="space-y-3">
          {[
            { id: 1, title: 'Joined Contest', subtitle: 'CSK vs MI', amount: '-₹49', type: 'debit', date: 'Today, 2:30 PM' },
            { id: 2, title: 'Winnings', subtitle: 'RCB vs KKR', amount: '+₹1,500', type: 'credit', date: 'Yesterday, 11:45 PM' },
            { id: 3, title: 'Cash Added', subtitle: 'UPI / Paytm', amount: '+₹500', type: 'credit', date: '12 Mar, 10:00 AM' },
            { id: 4, title: 'Withdrawal', subtitle: 'Bank Account ending in 4567', amount: '-₹2,000', type: 'debit', date: '10 Mar, 09:15 AM' },
          ].map((tx, i) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm border border-slate-100"
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tx.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {tx.type === 'credit' ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{tx.title}</h3>
                  <p className="text-xs text-slate-500">{tx.subtitle}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`block text-sm font-bold ${tx.type === 'credit' ? 'text-green-600' : 'text-slate-900'}`}>
                  {tx.amount}
                </span>
                <span className="flex items-center justify-end gap-1 text-[10px] text-slate-400">
                  <Clock className="h-3 w-3" /> {tx.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Deposit Modal */}
      {showDeposit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-slate-900">Add Cash</h2>
              <button onClick={() => setShowDeposit(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Amount to add (₹)</label>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full text-2xl font-black border-b-2 border-slate-200 py-2 focus:border-orange-500 focus:outline-none"
                placeholder="0"
              />
              <div className="flex gap-2 mt-4">
                {[100, 500, 1000, 5000].map(val => (
                  <button 
                    key={val}
                    onClick={() => setAmount(val.toString())}
                    className="flex-1 py-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50"
                  >
                    +₹{val}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleDeposit}
              disabled={loading || !amount}
              className="w-full rounded-xl bg-green-500 py-4 font-black text-white hover:bg-green-600 disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> : 'Pay with Razorpay'}
            </button>
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-slate-900">Withdraw Winnings</h2>
              <button onClick={() => setShowWithdraw(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 flex justify-between items-center">
              <span className="text-sm font-bold text-slate-600">Available to withdraw:</span>
              <span className="text-lg font-black text-green-600">₹{wallet.winning.toLocaleString()}</span>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Amount to withdraw (₹)</label>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full text-2xl font-black border-b-2 border-slate-200 py-2 focus:border-orange-500 focus:outline-none"
                placeholder="0"
              />
            </div>

            <button 
              onClick={handleWithdraw}
              disabled={loading || !amount || Number(amount) > wallet.winning}
              className="w-full rounded-xl bg-slate-900 py-4 font-black text-white hover:bg-slate-800 disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> : 'Withdraw to Bank'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
