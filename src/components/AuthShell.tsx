import { Check, WalletCards } from "lucide-react";
import Link from "next/link";

export default function AuthShell({
  children,
  title,
  description,
}: {
  children: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_480px]">
      <section className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-24 top-1/4 size-80 rounded-full bg-emerald-500/15 blur-3xl" />
        <Link href="/" className="relative flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-500">
            <WalletCards size={22} />
          </span>
          <span className="font-semibold tracking-tight">Wallet Motion</span>
        </Link>
        <div className="relative max-w-xl">
          <p className="text-sm font-medium text-emerald-300">Suas finanças, em movimento</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
            Entenda seu dinheiro.<br />Decida com confiança.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
            Organize contas, acompanhe cartões e registre suas movimentações em uma experiência simples.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
            {["Visão unificada", "Registro rápido", "Dados organizados"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300"><Check size={12} /></span>
                {item}
              </span>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-slate-600">© 2026 Wallet Motion</p>
      </section>

      <section className="flex min-h-screen items-center justify-center bg-[#f5f7f8] p-5 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="flex items-center gap-3 text-slate-950">
              <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <WalletCards size={20} />
              </span>
              <span className="font-semibold">Wallet Motion</span>
            </Link>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
          {children}
        </div>
      </section>
    </div>
  );
}
