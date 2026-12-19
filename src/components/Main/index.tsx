"use client";

import SaldoCard from "@/components/SaldoCard";
import Contas from "@/components/Contas";
import TransacoesRecebidas from "@/components/TransacoesRecentes";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  getAccounts,
  getTransactions,
  calcularSaldoTotal,
  calcularSaldoPorConta,
} from "@/services/dashboard";
import type {
  Account,
  Transaction,
  AccountWithBalance,
} from "@/types/financeiro";
import CartaoCard from "../CartãoCard";
import { withTimeout } from "@/utils/utils";
import AppShell from "@/components/AppShell";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

export default function Main() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardLoaded, setDashboardLoaded] = useState(false);

  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [loading, user, router]);

  const loadDashboardData = useCallback(async () => {
    if (!user) return;

    try {
      setDashboardLoading(true);

      const [accountsData, transactionsData] = await Promise.all([
        withTimeout(getAccounts(user.id)),
        withTimeout(getTransactions(user.id)),
      ]);

      setAccounts(accountsData);
      setTransactions(transactionsData);
    } catch (error) {
      console.error("Erro ao carregar dashboard:", error);
    } finally {
      setDashboardLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push("/auth/login");
      return;
    }

    if (!dashboardLoaded) {
      loadDashboardData();
      setDashboardLoaded(true);
    }
  }, [loading, user, router, loadDashboardData, dashboardLoaded]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7f8]">
        <div className="size-8 animate-spin rounded-full border-2 border-slate-200 border-t-emerald-600" />
      </div>
    );
  }

  if (!user) return null;

  if (dashboardLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7f8]">
        <div className="size-8 animate-spin rounded-full border-2 border-slate-200 border-t-emerald-600" />
      </div>
    );
  }

  const contasComSaldo: AccountWithBalance[] = calcularSaldoPorConta(
    accounts,
    transactions,
  );

  const contasComSaldoReal = contasComSaldo.filter(
    (account) => account.tipo !== "cartao",
  );

  const cartoes = contasComSaldo.filter((account) => account.tipo === "cartao");

  const saldoTotal = calcularSaldoTotal(contasComSaldoReal, transactions);

  return (
    <AppShell>
      <header className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-emerald-700">Visão geral</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
            Olá, {user.nome || "usuário"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Acompanhe sua saúde financeira em um só lugar.
          </p>
        </div>
        <Link href="/transacoes/receita" className="primary-button">
          <Plus size={17} />
          Nova transação
        </Link>
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <SaldoCard saldo={saldoTotal} />
        <div className="surface flex flex-col justify-center p-6">
          <p className="text-sm font-medium text-slate-500">Organização financeira</p>
          <p className="mt-2 text-xl font-semibold text-slate-900">Tudo sob controle</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Registre suas movimentações para manter seus saldos sempre atualizados.
          </p>
          <Link href="/transacoes" className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-700">
            Ver todas as transações <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
        <CartaoCard cartoes={cartoes} />
        <Contas accounts={contasComSaldo} />
      </div>

      <TransacoesRecebidas transactions={transactions} />
    </AppShell>
  );
}
