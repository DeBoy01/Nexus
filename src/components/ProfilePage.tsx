import { useState } from 'react';
import { BookMarked, Settings, Sun, Moon, User, Trash2, ExternalLink } from 'lucide-react';
import { Resource } from '../types';

interface ProfilePageProps {
  savedResources: Resource[];
  onUnsave: (id: string) => void;
  onOpen: (resource: Resource) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

type ProfileTab = 'saved' | 'settings';

export default function ProfilePage({ savedResources, onUnsave, onOpen, isDark, onToggleTheme }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('saved');

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 animate-fade-in">
      {/* Profile header */}
      <div className="flex items-center gap-5 mb-8">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
          style={{
            background: 'linear-gradient(135deg, #00F0FF20 0%, #00C8D440 100%)',
            border: '2px solid rgba(0,240,255,0.3)',
          }}
        >
          <User className="w-7 h-7 text-[#00F0FF]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Profile</h1>
          <p className="text-sm text-slate-400 dark:text-white/35 mt-0.5">
            {savedResources.length} resource{savedResources.length !== 1 ? 's' : ''} saved
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/6 mb-8 w-fit">
        {([['saved', BookMarked, 'Saved Library'], ['settings', Settings, 'Settings']] as const).map(([tab, Icon, label]) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${activeTab === tab
                ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-white/40 hover:text-slate-700 dark:hover:text-white/70'
              }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Saved Library Tab */}
      {activeTab === 'saved' && (
        <div>
          {savedResources.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-20 text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(0,240,255,0.08)' }}
              >
                <BookMarked className="w-7 h-7 text-[#00F0FF]" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white text-lg">No saved resources yet</p>
                <p className="text-sm text-slate-400 dark:text-white/35 mt-1">
                  Hit the heart icon on any resource card to save it here.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {savedResources.map((resource) => (
                <div
                  key={resource.id}
                  className="group flex items-center gap-4 p-4 rounded-xl cursor-pointer
                    bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/8
                    hover:border-slate-300 dark:hover:border-white/15 transition-all"
                  onClick={() => onOpen(resource)}
                >
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-[#00C8D4] dark:text-[#00F0FF]">{resource.category}</span>
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug truncate group-hover:text-[#00C8D4] dark:group-hover:text-[#00F0FF] transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-white/35 mt-0.5 line-clamp-1">
                      {resource.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-lg text-slate-400 dark:text-white/30 hover:text-[#00F0FF] hover:bg-[#00F0FF]/8 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={(e) => { e.stopPropagation(); onUnsave(resource.id); }}
                      className="p-2 rounded-lg text-slate-400 dark:text-white/30 hover:text-rose-500 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="flex flex-col gap-4">
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Appearance</h3>
                <p className="text-sm text-slate-400 dark:text-white/35 mt-0.5">
                  {isDark ? 'Dark mode is active' : 'Light mode is active'}
                </p>
              </div>
              <button
                onClick={onToggleTheme}
                className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none
                  ${isDark ? 'bg-[#00F0FF]' : 'bg-slate-200'}`}
                style={isDark ? { boxShadow: '0 0 12px rgba(0,240,255,0.5)' } : {}}
                aria-label="Toggle theme"
              >
                <div
                  className={`absolute top-1 w-5 h-5 rounded-full transition-all duration-300 flex items-center justify-center
                    ${isDark ? 'left-[30px] bg-black' : 'left-1 bg-white shadow-sm'}`}
                >
                  {isDark
                    ? <Moon className="w-3 h-3 text-[#00F0FF]" />
                    : <Sun className="w-3 h-3 text-amber-500" />
                  }
                </div>
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/8">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Library Statistics</h3>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {[
                { label: 'Resources Saved', value: savedResources.length },
                { label: 'Categories Covered', value: new Set(savedResources.map(r => r.category)).size },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="p-3 rounded-xl bg-white dark:bg-white/6 border border-slate-200 dark:border-white/8"
                >
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
                  <p className="text-xs text-slate-400 dark:text-white/35 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/8">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-1">About Nexus</h3>
            <p className="text-sm text-slate-400 dark:text-white/40 leading-relaxed mt-2">
              Nexus is a curated developer resource library — built for engineers who want signal over noise.
              Discover high-quality articles, courses, tools, and documentation across every discipline.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className="text-xs font-mono px-2 py-1 rounded-md bg-slate-100 dark:bg-white/6 text-slate-500 dark:text-white/30 border border-slate-200 dark:border-white/8">
                v1.0.0
              </span>
              <span className="text-xs text-slate-400 dark:text-white/25">Principal Frontend Engineer Edition</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
