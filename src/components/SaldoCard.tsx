import { ArrowUpRight, Eye, Wallet } from "lucide-react";

export default function SaldoCard({ saldo }: { saldo: number }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-white md:p-7">
      <div className="absolute -right-10 -top-16 size-48 rounded-full bg-emerald-400/15 blur-2xl" />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Wallet size={17} />
            Saldo disponível
          </div>
          <p className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            {saldo.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Total das suas contas e carteiras
          </p>
        </div>
        <button
          aria-label="Ocultar saldo"
          className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <Eye size={19} />
        </button>
      </div>
      <div className="relative mt-7 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-emerald-300">
        <ArrowUpRight size={15} />
        Visão consolidada do seu patrimônio
      </div>
    </section>
  );
}
