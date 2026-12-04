export default function Alerta({
  success,
  message,
  onClose,
}: {
  success: boolean;
  message: string;
  onClose?: () => void;
}) {
  return (
    <div
      className={`fixed bottom-5 right-4 left-4 z-50 flex items-start gap-3 rounded-xl border bg-white px-4 py-3 shadow-xl sm:left-auto sm:w-[360px]
        ${success ? "border-emerald-200" : "border-rose-200"}
        animate-[fadeIn_0.3s_ease]`}
      role="status"
    >
      {success ? (
        <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-600" />
      ) : (
        <CircleAlert size={19} className="mt-0.5 shrink-0 text-rose-600" />
      )}
      <p className="flex-1 text-sm font-medium text-slate-700">{message}</p>

      {onClose && (
        <button
          onClick={onClose}
          aria-label="Fechar mensagem"
          className="cursor-pointer text-slate-400 transition hover:text-slate-700"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
import { CheckCircle2, CircleAlert, X } from "lucide-react";

