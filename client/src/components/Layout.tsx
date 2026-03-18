import type { ReactNode } from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, CheckSquare, LogOut } from 'lucide-react';

const quotes = [
  "Focus on being productive instead of busy.",
  "Your future is created by what you do today.",
  "The secret of getting ahead is getting started.",
  "Small steps every day.",
  "Don't stop until you're proud."
];

export const Layout = ({ children }: { children: ReactNode }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="flex h-screen bg-[var(--background)] text-[var(--text-main)] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col items-center py-8 shadow-[var(--box-shadow-soft)] border-r border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary)] flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/30">
            TA
          </div>
          <h1 className="text-2xl font-bold tracking-tight">TaskAura</h1>
        </div>

        <nav className="flex-1 w-full px-4 space-y-2">
          <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === '/dashboard' ? 'bg-[var(--primary)] text-white shadow-md shadow-indigo-500/20' : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link to="/tasks" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === '/tasks' ? 'bg-[var(--primary)] text-white shadow-md shadow-indigo-500/20' : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>
            <CheckSquare size={20} />
            <span className="font-medium">My Tasks</span>
          </Link>
        </nav>

        <div className="w-full px-4 mt-auto">
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-slate-800/50 border border-[var(--border)] mb-4 flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-[var(--primary)] font-bold">
               {user?.name.charAt(0).toUpperCase()}
             </div>
             <div className="flex-1 truncate">
               <p className="text-sm font-semibold truncate">{user?.name}</p>
             </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md flex items-center justify-between px-8 shrink-0 z-10">
          <div>
            <h2 className="text-xl font-semibold">Hello, {user?.name.split(' ')[0]} 👋</h2>
            <p className="text-sm text-[var(--text-muted)] animate-fade-in-up">{randomQuote}</p>
          </div>
          {/* Could put quick action button here */}
        </header>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
