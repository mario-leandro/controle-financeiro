import { Plus } from "lucide-react";

export default function BotaoFlutuante({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Adicionar transação"
      className="fixed bottom-5 right-5 z-10 flex size-14 cursor-pointer items-center justify-center rounded-full bg-slate-950 text-white shadow-xl transition hover:bg-emerald-700 sm:hidden"
    >
      <Plus size={22} />
    </button>
  );
}
