import { Heart, ExternalLink, Star, Clock, BookOpen, Video, Wrench, GraduationCap, FileText, Package } from 'lucide-react';
import { Resource, ResourceType } from '../types';

const typeConfig: Record<ResourceType, { label: string; icon: React.ReactNode; color: string }> = {
  article: { label: 'Article', icon: <FileText className="w-3 h-3" />, color: 'bg-blue-500/15 text-blue-600 dark:text-blue-400' },
  video: { label: 'Video', icon: <Video className="w-3 h-3" />, color: 'bg-rose-500/15 text-rose-600 dark:text-rose-400' },
  tool: { label: 'Tool', icon: <Wrench className="w-3 h-3" />, color: 'bg-amber-500/15 text-amber-600 dark:text-amber-400' },
  course: { label: 'Course', icon: <GraduationCap className="w-3 h-3" />, color: 'bg-violet-500/15 text-violet-600 dark:text-violet-400' },
  docs: { label: 'Docs', icon: <BookOpen className="w-3 h-3" />, color: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' },
  library: { label: 'Library', icon: <Package className="w-3 h-3" />, color: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400' },
};

const difficultyConfig = {
  Beginner: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  Intermediate: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  Advanced: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
};

interface ResourceCardProps {
  resource: Resource;
  isSaved: boolean;
  onSave: (id: string) => void;
  onClick: (resource: Resource) => void;
}

export default function ResourceCard({ resource, isSaved, onSave, onClick }: ResourceCardProps) {
  const type = typeConfig[resource.type];

  return (
    <article
      className="group relative flex flex-col rounded-2xl overflow-hidden card-hover cursor-pointer
        bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/8
        hover:border-slate-300 dark:hover:border-white/15 hover:shadow-lg dark:hover:shadow-black/30"
      onClick={() => onClick(resource)}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={resource.image}
          alt={resource.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1 text-xs font-mono font-medium px-2 py-1 rounded-md backdrop-blur-sm bg-black/40 text-white`}>
            {type.icon}
            {type.label}
          </span>
        </div>

        {/* Save button */}
        <button
          onClick={(e) => { e.stopPropagation(); onSave(resource.id); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center
            transition-all duration-200 backdrop-blur-sm
            ${isSaved
              ? 'bg-rose-500 text-white shadow-lg'
              : 'bg-black/40 text-white/70 hover:bg-black/60 hover:text-white'
            }`}
          aria-label={isSaved ? 'Unsave resource' : 'Save resource'}
        >
          <Heart className={`w-4 h-4 transition-transform ${isSaved ? 'scale-110 fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Category + Difficulty */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-medium text-[#00C8D4] dark:text-[#00F0FF]">
            {resource.category}
          </span>
          <span className="text-slate-300 dark:text-white/15">·</span>
          <span className={`text-xs font-mono font-medium px-1.5 py-0.5 rounded ${difficultyConfig[resource.difficulty]}`}>
            {resource.difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-slate-900 dark:text-white leading-snug text-[15px] group-hover:text-[#00C8D4] dark:group-hover:text-[#00F0FF] transition-colors line-clamp-2">
          {resource.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-500 dark:text-white/45 leading-relaxed line-clamp-2 flex-1">
          {resource.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {resource.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/6 text-slate-500 dark:text-white/35 border border-slate-200 dark:border-white/8"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-white/6">
          <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-white/30">
            {resource.readTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {resource.readTime}
              </span>
            )}
            {resource.stars && (
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                {(resource.stars / 1000).toFixed(0)}k
              </span>
            )}
          </div>
          <span className="flex items-center gap-1 text-xs text-[#00C8D4] dark:text-[#00F0FF] opacity-0 group-hover:opacity-100 transition-opacity font-medium">
            View <ExternalLink className="w-3 h-3" />
          </span>
        </div>
      </div>
    </article>
  );
}
