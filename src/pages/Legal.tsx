import { ShieldCheck, FileText, AlertCircle, HelpCircle } from 'lucide-react';
import { Link } from 'react-router';

export default function Legal() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 pb-24">
      <h1 className="mb-6 text-3xl font-black tracking-tight text-slate-900">Legal & Compliance</h1>

      <div className="space-y-6">
        {/* Important Disclaimer */}
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-black text-orange-900">Skill-Based Gaming Disclaimer</h2>
          </div>
          <p className="text-sm text-orange-800 leading-relaxed">
            BHARAT CHAUDHARY is a game of skill. Success in our fantasy sports and prediction games depends primarily on the user's knowledge of the sports, players, match conditions, and statistical analysis. It does not fall under gambling or betting as per the Public Gambling Act, 1867, and is recognized as a legitimate business activity under Article 19(1)(g) of the Constitution of India.
          </p>
          <p className="text-sm text-orange-800 leading-relaxed mt-4 font-bold">
            Note: Residents of Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, and Telangana are currently not permitted to participate in paid contests due to state regulations.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/terms" className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors shadow-sm">
            <div className="bg-slate-100 p-3 rounded-lg text-slate-600">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Terms & Conditions</h3>
              <p className="text-xs text-slate-500">Rules governing your use of the platform.</p>
            </div>
          </Link>

          <Link to="/privacy" className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors shadow-sm">
            <div className="bg-slate-100 p-3 rounded-lg text-slate-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Privacy Policy</h3>
              <p className="text-xs text-slate-500">How we collect and protect your data.</p>
            </div>
          </Link>

          <Link to="/responsible-gaming" className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors shadow-sm">
            <div className="bg-slate-100 p-3 rounded-lg text-slate-600">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Responsible Gaming</h3>
              <p className="text-xs text-slate-500">Our commitment to safe and responsible play.</p>
            </div>
          </Link>

          <Link to="/fair-play" className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors shadow-sm">
            <div className="bg-slate-100 p-3 rounded-lg text-slate-600">
              <HelpCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Fair Play Policy</h3>
              <p className="text-xs text-slate-500">Rules against fraud, collusion, and multiple accounts.</p>
            </div>
          </Link>
        </div>

        {/* Responsible Gaming Banner */}
        <div className="bg-slate-900 rounded-2xl p-6 text-center mt-8">
          <h3 className="text-lg font-black text-white mb-2">Play Responsibly</h3>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            This game involves an element of financial risk and may be addictive. Please play responsibly and at your own risk. Only for users 18 years and older.
          </p>
        </div>
      </div>
    </div>
  );
}
