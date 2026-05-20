import { Search, Sun, Moon, User, BookOpen, Menu, X } from 'lucide-react';
import { ActivePage } from '../types';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function Header({
  isDark,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  activePage,
  onNavigate,
  isSidebarOpen,
  onToggleSidebar,
}: HeaderProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16"
      style={{
        background: isDark
          ? 'rgba(0,0,0,0.8)'
          : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: isDark
          ? '1px solid rgba(255,255,255,0.07)'
          : '1px solid rgba(15,23,42,0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto h-full flex items-center gap-4 px-4 sm:px-6">
        {/* Mobile sidebar toggle */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8 transition-all"
          aria-label="Toggle sidebar"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Logo */}
        <button
          onClick={() => onNavigate('library')}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #00F0FF 0%, #00C8D4 100%)',
              boxShadow: '0 0 16px rgba(0,240,255,0.4)',
            }}
          >
            <BookOpen className="w-4 h-4 text-black" />
          </div>
          <span
            className="font-bold text-xl tracking-tight hidden sm:block"
            style={{ color: isDark ? '#FFFFFF' : '#0F172A' }}
          >
            Nex<span style={{ color: '#00F0FF' }}>us</span>
          </span>
        </button>

        {/* Search bar */}
        <div className="flex-1 max-w-xl mx-auto">
          <div
            className="relative group"
            style={{ display: activePage === 'library' ? 'block' : 'none' }}
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-white/30 group-focus-within:text-[#00F0FF] transition-colors" />
            <input
              type="text"
              placeholder="Search resources, tags, authors..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full h-9 pl-9 pr-4 rounded-lg text-sm outline-none transition-all
                bg-slate-100 dark:bg-white/6 border border-slate-200 dark:border-white/8
                text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25
                focus:border-[#00F0FF]/50 dark:focus:border-[#00F0FF]/50"
              style={{
                boxShadow: 'none',
              }}
              onFocus={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,240,255,0.12)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg transition-all text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4.5 h-4.5 w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
          <button
            onClick={() => onNavigate(activePage === 'profile' ? 'library' : 'profile')}
            className={`p-2 rounded-lg transition-all ${
              activePage === 'profile'
                ? 'bg-[#00F0FF]/10 text-[#00F0FF]'
                : 'text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8'
            }`}
            aria-label="Profile"
          >
            <User className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
