import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Play, Trophy, Users, Zap, ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react';
import { getProcessedMatches } from '../data/matches';

export default function Home() {
  const allMatches = getProcessedMatches();
  const upcomingMatches = allMatches.filter(m => m.status === 'upcoming').slice(0, 3);

  return (
    <div className="flex flex-col gap-16 pb-24 bg-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-slate-900 pt-16">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/cricketstadium/1920/1080" 
            alt="Hero Background" 
            className="h-full w-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-bold text-orange-400 backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
              </span>
              TATA IPL 2026 is Live
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 text-5xl font-black uppercase tracking-tight text-white sm:text-7xl leading-none"
            >
              India's Biggest <br/>
              <span className="text-orange-500">Fantasy Sports</span> App
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-10 text-lg text-slate-300 sm:text-xl mx-auto max-w-2xl font-medium"
            >
              Create your dream team, join mega contests, and win real cash daily. Trusted by over 5 Crore Indians.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                to="/matches"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md bg-orange-500 px-8 py-4 font-black text-white transition-all hover:scale-105 hover:bg-orange-600 shadow-xl"
              >
                <Play className="h-5 w-5 fill-white" />
                <span>Play Now</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-8">
          {[
            { label: 'Trusted by 5Cr+ Users', icon: Users, color: 'text-blue-500' },
            { label: '100% Secure Payments', icon: ShieldCheck, color: 'text-green-500' },
            { label: 'Instant Withdrawals', icon: Zap, color: 'text-orange-500' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-lg"
            >
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
              <div className="text-lg font-black tracking-tight text-slate-900">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Upcoming Matches</h2>
            <p className="mt-2 text-slate-500 font-medium">Join contests for these mega matches</p>
          </div>
          <Link to="/matches" className="hidden items-center gap-1 text-sm font-bold text-orange-500 hover:text-orange-600 sm:flex group">
            View All <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingMatches.map((match, i) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2">
                <span className="text-xs font-bold text-slate-500">{match.series}</span>
                <span className="text-xs font-bold text-slate-500">{match.time}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col items-center gap-2">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-full ${match.teamA.color} text-white text-xl font-black shadow-inner`}>
                      {match.teamA.short}
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold text-slate-400">VS</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-full ${match.teamB.color} text-white text-xl font-black shadow-inner`}>
                      {match.teamB.short}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between bg-slate-50 px-4 py-3 border-t border-slate-100">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-slate-500">Mega Prize Pool</span>
                  <span className="text-sm font-black text-slate-900">{match.prizePool}</span>
                </div>
                <Link
                  to={`/contests/${match.id}`}
                  className="rounded bg-orange-500 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-orange-600"
                >
                  Join Contests
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How to Play */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <div className="rounded-3xl bg-slate-900 px-6 py-16 sm:px-12 sm:py-20 lg:px-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl mb-12">How to Play?</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-2xl font-black text-orange-500 mb-4">1</div>
                <h3 className="text-xl font-bold text-white mb-2">Select a Match</h3>
                <p className="text-slate-400">Choose an upcoming match from the list of available sports.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-2xl font-black text-orange-500 mb-4">2</div>
                <h3 className="text-xl font-bold text-white mb-2">Create Your Team</h3>
                <p className="text-slate-400">Use your sports knowledge to pick 11 players within a budget of 100 credits.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-2xl font-black text-orange-500 mb-4">3</div>
                <h3 className="text-xl font-bold text-white mb-2">Join Contests</h3>
                <p className="text-slate-400">Compete with others in cash or practice contests and win big!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
