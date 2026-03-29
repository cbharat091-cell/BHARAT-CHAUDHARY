import { Link } from 'react-router';
import { Twitter, Instagram, Youtube, Twitch, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-12 text-sm text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-orange-500 text-white font-black text-xl shadow-md">
                B
              </div>
              <span className="text-xl font-black tracking-tight text-white">BHARAT CHAUDHARY</span>
            </Link>
            <p className="mb-6 max-w-xs leading-relaxed text-slate-500">
              India's most trusted fantasy sports platform. Create your dream team, join daily contests, and win real cash prizes. Play responsibly.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white uppercase tracking-wider text-xs">Play</h3>
            <ul className="space-y-3">
              <li><Link to="/matches" className="hover:text-orange-500 transition-colors">Fantasy Cricket</Link></li>
              <li><Link to="/matches" className="hover:text-orange-500 transition-colors">Fantasy Football</Link></li>
              <li><Link to="/leaderboard" className="hover:text-orange-500 transition-colors">Leaderboards</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white uppercase tracking-wider text-xs">Company</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white uppercase tracking-wider text-xs">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/legal" className="hover:text-orange-500 transition-colors">Terms of Service</Link></li>
              <li><Link to="/legal" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/legal" className="hover:text-orange-500 transition-colors">Fair Play Rules</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-slate-800 pt-8 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} BHARAT CHAUDHARY Fantasy Sports. All rights reserved.</p>
          <div className="mt-4 flex items-center gap-2 sm:mt-0">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>100% Secure & Legal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
