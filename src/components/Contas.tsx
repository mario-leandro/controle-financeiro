import type { AccountWithBalance } from "@/types/financeiro";
import { Landmark, Plus } from "lucide-react";
import Link from "next/link";

export default function Contas({ accounts }: { accounts: AccountWithBalance[] }) {
  const regularAccounts = accounts.filter((account) => account.tipo !== "cartao");

  return (
    <section className="surface p-5 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <Landmark size={18} className="text-emerald-600" />
            Minhas contas
          </h2>
          <p className="mt-1 text-xs text-slate-400">Saldos atualizados</p>
        </div>
        <Link href="/adicionar/conta" className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-700" aria-label="Adicionar conta">
          <Plus size={19} />
        </Link>
      </div>

      {regularAccounts.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm font-medium text-slate-600">Nenhuma conta cadastrada</p>
          <Link href="/adicionar/conta" className="mt-2 inline-block text-sm font-semibold text-emerald-700 hover:underline">
            Adicione sua primeira conta
          </Link>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-1">
          {regularAccounts.map((account) => (
            <div key={account.id} className="flex items-center justify-between rounded-xl px-2 py-3 transition hover:bg-slate-50">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  <Landmark size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{account.nome}</p>
                  <p className="text-xs capitalize text-slate-400">{account.tipo.replace("_", " ")}</p>
                </div>
              </div>
              <p className="text-sm font-semibold text-slate-800">
                {Number(account.saldo_atual).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
