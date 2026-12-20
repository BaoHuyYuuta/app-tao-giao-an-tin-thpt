import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'success' | 'info' | 'error';
}

interface ToastNoticeProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export default function ToastNotice({ toasts, onDismiss }: ToastNoticeProps) {
  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((toast) =>
      window.setTimeout(() => onDismiss(toast.id), 3600)
    );
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [toasts, onDismiss]);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="no-print pointer-events-none fixed right-4 bottom-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => {
        const tone = toast.tone ?? 'success';
        const styles =
          tone === 'error'
            ? 'border-rose-200 bg-rose-50 text-rose-900'
            : tone === 'info'
              ? 'border-[#F2CE9B] bg-[#FFF4E3] text-[#2D241E]'
              : 'border-[#E6C7B2] bg-white text-[#2D241E]';

        const Icon =
          tone === 'error'
            ? AlertCircle
            : tone === 'info'
              ? Info
              : CheckCircle2;

        const iconColor =
          tone === 'error'
            ? 'text-rose-600'
            : tone === 'info'
              ? 'text-[#C88416]'
              : 'text-[#D96B38]';

        return (
          <div
            key={toast.id}
            className={`animate-toast-in pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${styles}`}
            style={{
              boxShadow: '0 14px 30px -10px rgba(180, 100, 40, 0.22), 0 4px 10px -4px rgba(45, 36, 30, 0.08)',
            }}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Đóng thông báo"
              className="rounded-lg p-0.5 text-[#8A796E] transition-colors hover:bg-[#FDE6D2]/70 hover:text-[#2D241E] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
