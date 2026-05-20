import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastItemProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 280);
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const icons = {
    success: <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />,
    error: <XCircle className="w-4 h-4 text-rose-400 shrink-0" />,
    info: <Info className="w-4 h-4 text-[#00F0FF] shrink-0" />,
  };

  const bars = {
    success: 'bg-emerald-400',
    error: 'bg-rose-400',
    info: 'bg-[#00F0FF]',
  };

  return (
    <div
      className={`relative overflow-hidden flex items-start gap-3 px-4 py-3 rounded-xl shadow-2xl w-80
        bg-zinc-900 border border-white/10 text-white
        ${exiting ? 'animate-slide-out-right' : 'animate-slide-in-right'}`}
    >
      {icons[toast.type]}
      <p className="text-sm font-medium leading-snug flex-1 pr-4">{toast.message}</p>
      <button
        onClick={() => { setExiting(true); setTimeout(() => onRemove(toast.id), 280); }}
        className="absolute top-2 right-2 p-0.5 rounded text-white/40 hover:text-white/80 transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
      <div
        className={`absolute bottom-0 left-0 h-0.5 ${bars[toast.type]}`}
        style={{ animation: 'shrinkBar 3.2s linear forwards' }}
      />
      <style>{`
        @keyframes shrinkBar {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed top-5 right-5 z-[200] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
}
