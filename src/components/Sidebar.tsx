import { Layers, Code2, Server, Container, Brain, Palette, Shield, Smartphone, Database, X } from 'lucide-react';
import { CATEGORIES } from '../data';

const categoryIcons: Record<string, React.ReactNode> = {
  All: <Layers className="w-4 h-4" />,
  Frontend: <Code2 className="w-4 h-4" />,
  Backend: <Server className="w-4 h-4" />,
  DevOps: <Container className="w-4 h-4" />,
  'AI / ML': <Brain className="w-4 h-4" />,
  Design: <Palette className="w-4 h-4" />,
  Security: <Shield className="w-4 h-4" />,
  Mobile: <Smartphone className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
};

interface SidebarProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  isOpen: boolean;
  onClose: () => void;
  resourceCounts: Record<string, number>;
}

export default function Sidebar({ activeCategory, onSelectCategory, isOpen, onClose, resourceCounts }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-16 left-0 h-screen lg:h-[calc(100vh-4rem)] z-40 lg:z-auto
          w-64 shrink-0 pt-16 lg:pt-0 overflow-y-auto scrollbar-thin
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          bg-white dark:bg-black border-r border-slate-200 dark:border-white/6`}
      >
        <div className="p-4">
          {/* Mobile close */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30">
              Categories
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="hidden lg:block text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30 mb-4">
            Categories
          </p>

          <nav className="flex flex-col gap-1">
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              const count = resourceCounts[cat] ?? 0;

              return (
                <button
                  key={cat}
                  onClick={() => {
                    onSelectCategory(cat);
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left group
                    ${isActive
                      ? 'bg-[#00F0FF]/10 text-[#00F0FF]'
                      : 'text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/6'
                    }`}
                  style={isActive ? { boxShadow: 'inset 3px 0 0 #00F0FF' } : {}}
                >
                  <span className={isActive ? 'text-[#00F0FF]' : 'text-slate-400 dark:text-white/30 group-hover:text-slate-600 dark:group-hover:text-white/60 transition-colors'}>
                    {categoryIcons[cat]}
                  </span>
                  <span className="flex-1">{cat}</span>
                  <span
                    className={`text-xs font-mono tabular-nums px-1.5 py-0.5 rounded
                      ${isActive
                        ? 'bg-[#00F0FF]/20 text-[#00F0FF]'
                        : 'bg-slate-100 dark:bg-white/6 text-slate-400 dark:text-white/30'
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30 mb-3">
              Difficulty
            </p>
            <div className="flex flex-col gap-1">
              {(['Beginner', 'Intermediate', 'Advanced'] as const).map((level) => {
                const colors = {
                  Beginner: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
                  Intermediate: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
                  Advanced: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
                };
                return (
                  <div key={level} className="flex items-center gap-2 px-3 py-1.5">
                    <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded ${colors[level]}`}>
                      {level}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
