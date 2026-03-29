import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-slate-900 font-sans selection:bg-orange-500/30">
      <Navbar />
      <main className="flex-1 relative">
        <div className="relative z-10 w-full">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
