import { useAppContext } from "../context/AppContext";

const toneClasses = {
  info: "border-brand-400/25 bg-slate-900/95 text-slate-100",
  success: "border-emerald-400/25 bg-slate-900/95 text-slate-100",
  warning: "border-yellow-400/25 bg-slate-900/95 text-slate-100",
  error: "border-rose-400/25 bg-slate-900/95 text-slate-100"
};

function ToastContainer() {
  const { toasts, dismissToast } = useAppContext();

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto rounded-2xl border px-4 py-3 shadow-soft ${toneClasses[toast.tone]}`}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm leading-6">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 transition hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
