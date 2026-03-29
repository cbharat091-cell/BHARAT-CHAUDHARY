import { Link, useLocation } from 'react-router';
import { Menu, X, Trophy, Wallet, UserCircle, Home, PlayCircle, Users } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Matches', path: '/matches', icon: PlayCircle },
    { name: 'My Teams', path: '/teams', icon: Users },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-900 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-orange-500 text-white font-black text-xl shadow-md">
                B
              </div>
              <span className="text-xl font-black tracking-tight text-white">BHARAT CHAUDHARY</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`rounded-md px-4 py-2 text-sm font-bold transition-colors ${
                    isActive(link.path)
                      ? 'bg-slate-800 text-orange-500'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/wallet"
              className="flex items-center gap-2 rounded-md bg-slate-800 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-slate-700"
            >
              <Wallet className="h-4 w-4 text-orange-500" />
              <span>₹5,430</span>
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-md bg-slate-800 px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-slate-700"
            >
              <UserCircle className="h-5 w-5 text-slate-300" />
            </Link>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-slate-900 border-b border-slate-800"
          >
            <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-3 py-2 text-base font-bold ${
                      isActive(link.path)
                        ? 'bg-slate-800 text-orange-500'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {link.name}
                  </Link>
                );
              })}
              <div className="mt-4 border-t border-slate-800 pt-4 pb-2 flex flex-col gap-2">
                <Link
                  to="/wallet"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-base font-bold text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <Wallet className="h-5 w-5 text-orange-500" />
                  Wallet (₹5,430)
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-base font-bold text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <UserCircle className="h-5 w-5 text-slate-300" />
                  Profile
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
