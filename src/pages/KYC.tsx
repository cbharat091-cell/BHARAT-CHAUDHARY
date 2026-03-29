import { useState } from 'react';
import { ShieldCheck, UploadCloud, CheckCircle2, AlertCircle, CreditCard, FileText, Building } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function KYC() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<'unverified' | 'pending' | 'verified'>('unverified');
  
  const [formData, setFormData] = useState({
    panNumber: '',
    panName: '',
    aadhaarNumber: '',
    accountNumber: '',
    ifscCode: '',
  });

  const handleComplete = () => {
    setStatus('pending');
    // Simulate API call
    setTimeout(() => {
      setStatus('verified');
    }, 2000);
  };

  if (status === 'verified') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">KYC Verified Successfully</h2>
          <p className="text-slate-500 mb-8">Your account is fully verified. You can now withdraw your winnings.</p>
          <button 
            onClick={() => navigate('/wallet')}
            className="rounded-xl bg-orange-500 px-8 py-3 font-bold text-white hover:bg-orange-600"
          >
            Go to Wallet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-slate-900">KYC Verification</h1>
        <p className="text-slate-500 mt-2">Mandatory for withdrawing your winnings as per Govt. regulations.</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8 flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 bg-slate-200 -z-10 rounded-full"></div>
        <div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 bg-orange-500 -z-10 rounded-full transition-all" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
        
        {[
          { num: 1, label: 'PAN Card', icon: CreditCard },
          { num: 2, label: 'Aadhaar', icon: FileText },
          { num: 3, label: 'Bank Details', icon: Building }
        ].map((s) => (
          <div key={s.num} className="flex flex-col items-center gap-2 bg-slate-50 px-2">
            <div className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-bold transition-colors ${
              step >= s.num ? 'border-orange-500 bg-orange-500 text-white' : 'border-slate-300 bg-white text-slate-400'
            }`}>
              <s.icon className="h-5 w-5" />
            </div>
            <span className={`text-xs font-bold ${step >= s.num ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Verify PAN Card</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">PAN Number</label>
                  <input 
                    type="text" 
                    placeholder="ABCDE1234F"
                    className="w-full uppercase rounded-lg border border-slate-300 px-4 py-3 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    value={formData.panNumber}
                    onChange={(e) => setFormData({...formData, panNumber: e.target.value.toUpperCase()})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Full Name (as on PAN)</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    value={formData.panName}
                    onChange={(e) => setFormData({...formData, panName: e.target.value})}
                  />
                </div>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 cursor-pointer transition-colors">
                  <UploadCloud className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-700">Upload PAN Card Image</p>
                  <p className="text-xs text-slate-500 mt-1">JPG, PNG or PDF (Max 5MB)</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setStep(2)}
              disabled={!formData.panNumber || !formData.panName}
              className="w-full rounded-xl bg-slate-900 py-4 font-bold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              Continue to Aadhaar
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Verify Aadhaar</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Aadhaar Number</label>
                  <input 
                    type="text" 
                    placeholder="1234 5678 9012"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    value={formData.aadhaarNumber}
                    onChange={(e) => setFormData({...formData, aadhaarNumber: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 cursor-pointer transition-colors">
                    <UploadCloud className="h-6 w-6 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-700">Front Side</p>
                  </div>
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 cursor-pointer transition-colors">
                    <UploadCloud className="h-6 w-6 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-700">Back Side</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setStep(1)}
                className="w-1/3 rounded-xl bg-slate-100 py-4 font-bold text-slate-700 hover:bg-slate-200"
              >
                Back
              </button>
              <button 
                onClick={() => setStep(3)}
                disabled={!formData.aadhaarNumber}
                className="w-2/3 rounded-xl bg-slate-900 py-4 font-bold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                Continue to Bank
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Bank Account Details</h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 flex gap-2">
                <AlertCircle className="h-5 w-5 text-blue-600 shrink-0" />
                <p className="text-xs text-blue-800">Name on bank account must match the name on your PAN card.</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Account Number</label>
                  <input 
                    type="password" 
                    placeholder="Enter Account Number"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    value={formData.accountNumber}
                    onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">IFSC Code</label>
                  <input 
                    type="text" 
                    placeholder="SBIN0001234"
                    className="w-full uppercase rounded-lg border border-slate-300 px-4 py-3 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    value={formData.ifscCode}
                    onChange={(e) => setFormData({...formData, ifscCode: e.target.value.toUpperCase()})}
                  />
                </div>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 cursor-pointer transition-colors">
                  <UploadCloud className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-700">Upload Cancelled Cheque / Passbook</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setStep(2)}
                className="w-1/3 rounded-xl bg-slate-100 py-4 font-bold text-slate-700 hover:bg-slate-200"
              >
                Back
              </button>
              <button 
                onClick={handleComplete}
                disabled={!formData.accountNumber || !formData.ifscCode || status === 'pending'}
                className="w-2/3 rounded-xl bg-orange-500 py-4 font-bold text-white hover:bg-orange-600 disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {status === 'pending' ? (
                  <><div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> Submitting...</>
                ) : (
                  'Submit for Verification'
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
