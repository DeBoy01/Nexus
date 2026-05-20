import { useState, useCallback, useMemo, useEffect } from 'react';
import { RESOURCES, CATEGORIES } from './data';
import { Resource, ToastMessage, ActivePage } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ResourceGrid from './components/ResourceGrid';
import ResourceModal from './components/ResourceModal';
import ProfilePage from './components/ProfilePage';
import ToastContainer from './components/Toast';

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activePage, setActivePage] = useState<ActivePage>('library');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Apply dark class to <html>
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Start in dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const addToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    setToasts((prev) => [...prev, { id: generateId(), message, type }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        addToast('Removed from your library', 'info');
      } else {
        next.add(id);
        addToast('Saved to Library', 'success');
      }
      return next;
    });
  }, [addToast]);

  const handleNavigate = useCallback((page: ActivePage) => {
    setActivePage(page);
    setIsSidebarOpen(false);
  }, []);

  const filteredResources = useMemo(() => {
    let list = RESOURCES;

    if (activeCategory !== 'All') {
      list = list.filter((r) => r.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q)) ||
          r.category.toLowerCase().includes(q)
      );
    }

    return list;
  }, [activeCategory, searchQuery]);

  const resourceCounts = useMemo(() => {
    const counts: Record<string, number> = { All: RESOURCES.length };
    CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = RESOURCES.filter((r) => r.category === cat).length;
    });
    return counts;
  }, []);

  const savedResources = useMemo(
    () => RESOURCES.filter((r) => savedIds.has(r.id)),
    [savedIds]
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-white">
      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activePage={activePage}
        onNavigate={handleNavigate}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((o) => !o)}
      />

      <div className="pt-16 flex min-h-[calc(100vh-4rem)]">
        {activePage === 'library' && (
          <Sidebar
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            resourceCounts={resourceCounts}
          />
        )}

        <main className="flex-1 min-w-0 overflow-hidden">
          {activePage === 'library' ? (
            <div className="p-6 max-w-none">
              {/* Page header */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {activeCategory === 'All' ? 'All Resources' : activeCategory}
                  </h1>
                  <span
                    className="text-sm font-mono font-medium px-2 py-0.5 rounded-lg"
                    style={{ background: 'rgba(0,240,255,0.1)', color: '#00F0FF' }}
                  >
                    {filteredResources.length}
                  </span>
                </div>
                <p className="text-sm text-slate-400 dark:text-white/35">
                  {searchQuery
                    ? `Showing results for "${searchQuery}"`
                    : 'Curated resources for high-performance developers'
                  }
                </p>
              </div>

              <ResourceGrid
                resources={filteredResources}
                savedIds={savedIds}
                onSave={handleToggleSave}
                onOpen={setSelectedResource}
                searchQuery={searchQuery}
                activeCategory={activeCategory}
              />
            </div>
          ) : (
            <ProfilePage
              savedResources={savedResources}
              onUnsave={handleToggleSave}
              onOpen={setSelectedResource}
              isDark={isDark}
              onToggleTheme={() => setIsDark((d) => !d)}
            />
          )}
        </main>
      </div>

      <ResourceModal
        resource={selectedResource}
        isSaved={selectedResource ? savedIds.has(selectedResource.id) : false}
        onSave={handleToggleSave}
        onClose={() => setSelectedResource(null)}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
