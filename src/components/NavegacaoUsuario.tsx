"use client";
import Image from "next/image";
import {
  ArrowLeftRight,
  ChevronDown,
  Cog,
  LayoutDashboard,
  Menu,
  Plus,
  User,
  WalletCards,
  X,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";

export default function NavegacaoUsuario() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useAuth();
  const pathname = usePathname();

  const nome = user?.nome || "Usuário";
  const fotoUsuario = user?.foto_url || null;
  const email = user?.email || "";

  const navArray = [
    {
      nome: "Dashboard",
      link: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      nome: "Transações",
      link: "/transacoes",
      icon: <ArrowLeftRight size={20} />,
    },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* Botão de Menu Hamburger - Visível apenas no mobile */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        className="fixed top-4 left-4 z-50 flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm md:hidden"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-950/30 backdrop-blur-sm md:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Menu Sidebar */}
      <div
        className={`fixed inset-y-3 z-30 flex w-72 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xl transition-transform duration-300 md:sticky md:top-5 md:h-[calc(100vh-2.5rem)] md:w-64 md:shrink-0 md:translate-x-0 md:shadow-sm ${
          isMenuOpen
            ? "left-3 translate-x-0"
            : "left-3 -translate-x-[calc(100%+2rem)]"
        }`}
      >
        <div className="flex min-h-0 flex-col gap-7">
          <Link
            href="/dashboard"
            onClick={closeMenu}
            className="flex items-center gap-3 px-2 pt-1"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <WalletCards size={21} />
            </span>
            <span>
              <span className="block text-sm font-bold tracking-tight text-slate-950">
                Wallet Motion
              </span>
              <span className="block text-xs text-slate-400">
                Controle financeiro
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            {fotoUsuario ? (
              <Image
                className="size-10 rounded-full object-cover"
                src={fotoUsuario}
                alt={`Foto do usuário ${nome}`}
                width={40}
                height={40}
              />
            ) : (
              <span className="flex size-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <User size={20} />
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">{nome}</p>
              <p className="truncate text-xs text-slate-400">{email}</p>
            </div>
          </div>

          <nav>
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Principal
            </p>
            <ul className="flex flex-col gap-1">
              {navArray.map((item) => {
                const active = pathname === item.link;
                return (
                <li className="w-full" key={item.nome}>
                  <Link
                    href={item.link}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-emerald-50 text-emerald-800"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {item.icon}
                    <span>{item.nome}</span>
                  </Link>
                </li>
                );
              })}
              <li className="w-full">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900">
                      <span className="flex items-center gap-3">
                        <Plus size={18} />
                        <span>Adicionar</span>
                      </span>
                      <ChevronDown size={18} />
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="start"
                    className="w-56 border-slate-200 bg-white shadow-lg"
                  >
                    <DropdownMenuItem
                      className="cursor-pointer"
                      asChild
                    >
                      <Link href="/transacoes/receita" onClick={closeMenu}>
                        Adicionar Ganho/Gasto
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="cursor-pointer"
                      asChild
                    >
                      <Link href="/adicionar/conta" onClick={closeMenu}>Adicionar Conta</Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="cursor-pointer"
                      asChild
                    >
                      <Link href="/adicionar/categoria" onClick={closeMenu}>
                        Adicionar Categoria
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <Link
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              pathname === "/configuracoes"
                ? "bg-emerald-50 text-emerald-800"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            }`}
            href="/configuracoes"
            onClick={closeMenu}
          >
            <Cog size={20} />
            <span>Configurações</span>
          </Link>
        </div>
      </div>
    </>
  );
}
