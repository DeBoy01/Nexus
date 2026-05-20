import { Search } from 'lucide-react';
import { Resource } from '../types';
import ResourceCard from './ResourceCard';

interface ResourceGridProps {
  resources: Resource[];
  savedIds: Set<string>;
  onSave: (id: string) => void;
  onOpen: (resource: Resource) => void;
  searchQuery: string;
  activeCategory: string;
}

export default function ResourceGrid({ resources, savedIds, onSave, onOpen, searchQuery, activeCategory }: ResourceGridProps) {
  if (resources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: 'rgba(0,240,255,0.08)' }}
        >
          <Search className="w-7 h-7 text-[#00F0FF]" />
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white text-lg">No resources found</p>
          <p className="text-sm text-slate-400 dark:text-white/35 mt-1">
            {searchQuery
              ? `No results for "${searchQuery}" in ${activeCategory === 'All' ? 'all categories' : activeCategory}`
              : `No resources in ${activeCategory}`
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {resources.map((r) => (
        <ResourceCard
          key={r.id}
          resource={r}
          isSaved={savedIds.has(r.id)}
          onSave={onSave}
          onClick={onOpen}
        />
      ))}
    </div>
  );
}
