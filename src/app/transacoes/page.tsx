"use client";

import AppShell from "@/components/AppShell";
import BotaoFlutuante from "@/components/BotaoFlutuante";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { Transaction } from "@/types/financeiro";
import { getTransactions } from "@/services/dashboard";
import { ArrowDownLeft, ArrowUpRight, Plus, Wallet } from "lucide-react";
import Link from "next/link";

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function TransactionTable({ items, emptyMessage }: { items: Transaction[]; emptyMessage: string }) {
  if (items.length === 0) {
    return <div className="px-6 py-10 text-center text-sm text-slate-400">{emptyMessage}</div>;
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-6 text-xs text-slate-400">Descrição</TableHead>
            <TableHead className="hidden text-xs text-slate-400 sm:table-cell">Categoria</TableHead>
            <TableHead className="hidden text-xs text-slate-400 md:table-cell">Data</TableHead>
            <TableHead className="pr-6 text-right text-xs text-slate-400">Valor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((transaction) => {
            const income = transaction.tipo === "receita";
            return (
              <TableRow key={transaction.id}>
                <TableCell className="pl-6 font-medium text-slate-800">{transaction.descricao}</TableCell>
                <TableCell className="hidden text-slate-500 sm:table-cell">{transaction.categoria_nome || "Sem categoria"}</TableCell>
                <TableCell className="hidden text-slate-500 md:table-cell">{transaction.data_transacao || "—"}</TableCell>
                <TableCell className={`pr-6 text-right font-semibold ${income ? "text-emerald-700" : "text-slate-800"}`}>
                  {income ? "+" : "-"}{formatCurrency(Number(transaction.valor))}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

export default function Transacoes() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [pageLoading, setPageLoading] = useState(true);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
      return;
    }
    if (!user) return;

    getTransactions(user.id)
      .then(setTransactions)
      .catch((error) => console.error("Erro ao carregar transações:", error))
      .finally(() => setPageLoading(false));
  }, [loading, user, router]);

  if (loading || pageLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7f8]">
        <div className="size-8 animate-spin rounded-full border-2 border-slate-200 border-t-emerald-600" />
      </div>
    );
  }

  if (!user) return null;

  const entradas = transactions.filter((item) => item.tipo === "receita");
  const saidas = transactions.filter((item) => item.tipo === "despesa");
  const totalEntradas = entradas.reduce((acc, item) => acc + Number(item.valor), 0);
  const totalSaidas = saidas.reduce((acc, item) => acc + Number(item.valor), 0);
  const saldoFinal = totalEntradas - totalSaidas;

  const summaries = [
    { label: "Entradas", value: totalEntradas, icon: ArrowDownLeft, color: "text-emerald-700 bg-emerald-50" },
    { label: "Saídas", value: totalSaidas, icon: ArrowUpRight, color: "text-rose-600 bg-rose-50" },
    { label: "Resultado", value: saldoFinal, icon: Wallet, color: "text-slate-700 bg-slate-100" },
  ];

  return (
    <AppShell>
      <header className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">Movimentações</p>
          <h1 className="page-heading mt-1">Transações</h1>
          <p className="page-description">Acompanhe todas as entradas e saídas.</p>
        </div>
        <Link href="/transacoes/receita" className="primary-button hidden sm:inline-flex">
          <Plus size={17} /> Nova transação
        </Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {summaries.map(({ label, value, icon: Icon, color }) => (
          <section key={label} className="surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <span className={`flex size-9 items-center justify-center rounded-full ${color}`}><Icon size={17} /></span>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">{formatCurrency(value)}</p>
          </section>
        ))}
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-2">
        <section className="surface overflow-hidden">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="font-semibold text-slate-900">Entradas</h2>
            <p className="mt-1 text-xs text-slate-400">{entradas.length} movimentações</p>
          </div>
          <TransactionTable items={entradas} emptyMessage="Nenhuma entrada encontrada" />
        </section>
        <section className="surface overflow-hidden">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="font-semibold text-slate-900">Saídas</h2>
            <p className="mt-1 text-xs text-slate-400">{saidas.length} movimentações</p>
          </div>
          <TransactionTable items={saidas} emptyMessage="Nenhuma saída encontrada" />
        </section>
      </div>
      <BotaoFlutuante onClick={() => router.push("/transacoes/receita")} />
    </AppShell>
  );
}
