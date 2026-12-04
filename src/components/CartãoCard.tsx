import { CreditCard, Plus } from "lucide-react";
import type { AccountWithBalance } from "@/types/financeiro";
import Link from "next/link";

export default function CartaoCard({ cartoes }: { cartoes: AccountWithBalance[] }) {
  const totalCartao = cartoes.reduce((total, cartao) => total + Math.abs(Number(cartao.saldo_atual)), 0);

  return (
    <section className="surface p-5 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <CreditCard size={18} className="text-emerald-600" />
            Cartões de crédito
          </h2>
          <p className="mt-1 text-xs text-slate-400">Faturas e limite disponível</p>
        </div>
        <Link href="/adicionar/conta" className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-700" aria-label="Adicionar cartão">
          <Plus size={19} />
        </Link>
      </div>

      {cartoes.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm font-medium text-slate-600">Nenhum cartão cadastrado</p>
          <Link href="/adicionar/conta" className="mt-2 inline-block text-sm font-semibold text-emerald-700 hover:underline">
            Adicione seu primeiro cartão
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-5 text-2xl font-semibold tracking-tight text-slate-900">
            {totalCartao.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </p>
          <p className="mt-1 text-xs text-slate-400">Total em faturas</p>
          <div className="mt-5 flex flex-col gap-3">
            {cartoes.map((cartao) => {
              const saldo = Number(cartao.saldo_atual);
              const limite = Number(cartao.limite_total ?? 0);
              const usage = limite > 0 ? Math.min((Math.abs(saldo) / limite) * 100, 100) : 0;
              return (
                <div key={cartao.id} className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold text-slate-800">{cartao.nome}</p>
                    <p className="text-sm font-semibold text-slate-800">
                      {saldo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </p>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${usage}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Limite de {limite.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </p>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
