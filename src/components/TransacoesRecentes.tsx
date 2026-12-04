import type { Transaction } from "@/types/financeiro";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

function formatarValor(valor: number) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function TransacoesRecebidas({
  transactions,
}: {
  transactions: Transaction[];
}) {
  return (
    <section className="mt-5 surface overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 md:px-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Transações recentes</h2>
          <p className="mt-1 text-xs text-slate-400">Últimas movimentações registradas</p>
        </div>
        <Link href="/transacoes" className="text-sm font-semibold text-emerald-700 hover:underline">
          Ver todas
        </Link>
      </div>
      {transactions.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-600">Nenhuma transação registrada</p>
          <p className="mt-1 text-xs text-slate-400">Suas movimentações aparecerão aqui.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6 text-xs font-semibold text-slate-400">Transação</TableHead>
                <TableHead className="hidden text-xs font-semibold text-slate-400 sm:table-cell">Categoria</TableHead>
                <TableHead className="hidden text-xs font-semibold text-slate-400 md:table-cell">Status</TableHead>
                <TableHead className="pr-6 text-right text-xs font-semibold text-slate-400">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.slice(0, 6).map((transaction) => {
                const isReceita = transaction.tipo === "receita";
                return (
                  <TableRow key={transaction.id} className="border-slate-100">
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${isReceita ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
                          {isReceita ? <ArrowDownLeft size={17} /> : <ArrowUpRight size={17} />}
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-slate-800">{transaction.descricao}</span>
                          <span className="block text-xs text-slate-400 sm:hidden">{transaction.categoria_nome || "Sem categoria"}</span>
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-sm text-slate-500 sm:table-cell">{transaction.categoria_nome || "Sem categoria"}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {isReceita ? "Recebido" : "Pago"}
                      </span>
                    </TableCell>
                    <TableCell className={`pr-6 text-right text-sm font-semibold ${isReceita ? "text-emerald-700" : "text-slate-800"}`}>
                      {isReceita ? "+" : "-"}{formatarValor(Number(transaction.valor))}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </section>
  );
}
