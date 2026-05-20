import { createPortal } from 'react-dom';
import { X, ExternalLink, Heart, Star, Clock, Tag, User } from 'lucide-react';
import { Resource } from '../types';

const difficultyConfig = {
  Beginner: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  Intermediate: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  Advanced: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
};

interface ResourceModalProps {
  resource: Resource | null;
  isSaved: boolean;
  onSave: (id: string) => void;
  onClose: () => void;
}

export default function ResourceModal({ resource, isSaved, onSave, onClose }: ResourceModalProps) {
  if (!resource) return null;

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl animate-scale-in
          bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 shadow-2xl scrollbar-thin"
      >
        {/* Hero image */}
        <div className="relative h-56 overflow-hidden rounded-t-2xl">
          <img
            src={resource.image}
            alt={resource.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-[#00F0FF]">{resource.category}</span>
              <span className="text-white/30">·</span>
              <span className={`text-xs font-mono font-medium px-1.5 py-0.5 rounded ${difficultyConfig[resource.difficulty]}`}>
                {resource.difficulty}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white leading-tight">{resource.title}</h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <p className="text-slate-600 dark:text-white/60 leading-relaxed">
            {resource.description}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-white/40">
              <User className="w-4 h-4" />
              <span>{resource.author}</span>
            </div>
            {resource.readTime && (
              <div className="flex items-center gap-2 text-slate-500 dark:text-white/40">
                <Clock className="w-4 h-4" />
                <span>{resource.readTime} read</span>
              </div>
            )}
            {resource.stars && (
              <div className="flex items-center gap-2 text-slate-500 dark:text-white/40">
                <Star className="w-4 h-4" />
                <span>{resource.stars.toLocaleString()} stars</span>
              </div>
            )}
          </div>

          {/* Tags */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30 mb-3">
              <Tag className="w-3 h-3" />
              Tags
            </div>
            <div className="flex flex-wrap gap-2">
              {resource.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-white/50 border border-slate-200 dark:border-white/8"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 h-11 rounded-xl font-semibold text-sm text-black transition-all hover:opacity-90 active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #00F0FF 0%, #00C8D4 100%)',
                boxShadow: '0 4px 20px rgba(0,240,255,0.3)',
              }}
            >
              Open Resource <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={() => onSave(resource.id)}
              className={`h-11 px-4 rounded-xl border font-semibold text-sm flex items-center gap-2 transition-all active:scale-95
                ${isSaved
                  ? 'bg-rose-500/10 border-rose-400/30 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20'
                  : 'bg-slate-100 dark:bg-white/6 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/50 hover:border-slate-300 dark:hover:border-white/20'
                }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
