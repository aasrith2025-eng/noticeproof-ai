import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useToast, type ToastVariant } from '../hooks/useToast';

const VARIANT_STYLES: Record<
  ToastVariant,
  { container: string; iconColor: string; Icon: typeof Info }
> = {
  info: {
    container: 'bg-white border-[#C7D2FE] text-[#1E293B]',
    iconColor: 'text-[#6366F1]',
    Icon: Info,
  },
  success: {
    container: 'bg-white border-emerald-200 text-[#1E293B]',
    iconColor: 'text-emerald-600',
    Icon: CheckCircle2,
  },
  warning: {
    container: 'bg-white border-amber-200 text-[#1E293B]',
    iconColor: 'text-amber-600',
    Icon: AlertTriangle,
  },
  error: {
    container: 'bg-white border-rose-200 text-[#1E293B]',
    iconColor: 'text-rose-600',
    Icon: AlertCircle,
  },
};

export function ToastNotification() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const style = VARIANT_STYLES[toast.variant];
        const Icon = style.Icon;
        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-lg shadow-slate-200/60 transition-all duration-200 ${style.container}`}
          >
            <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${style.iconColor}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#1E293B]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-[#64748B] leading-relaxed">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
