"use client";

import Alerta from "@/components/Alerta";
import NavegacaoUsuario from "@/components/NavegacaoUsuario";
import { useAuth } from "@/context/AuthContext";
import { criarCategoria } from "@/services/transactions";
import { useRouter } from "next/navigation";
import { useState } from "react";

type TipoCategoria = "receita" | "despesa";

export default function AdicionarCategoria() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState<TipoCategoria | "">("");
  const [cor, setCor] = useState("#7c3aed");
  const [icone, setIcone] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [alerta, setAlerta] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!user) {
      setAlerta({
        success: false,
        message: "Usuário não autenticado.",
      });
      return;
    }

    if (!nome.trim()) {
      setAlerta({
        success: false,
        message: "Informe o nome da categoria.",
      });
      return;
    }

    if (!tipo) {
      setAlerta({
        success: false,
        message: "Selecione o tipo da categoria.",
      });
      return;
    }

    try {
      setSalvando(true);

      await criarCategoria({
        user_id: user.id,
        nome: nome.trim(),
        tipo,
        cor,
        icone: icone.trim() || null,
      });

      setAlerta({
        success: true,
        message: "Categoria adicionada com sucesso!",
      });

      setTimeout(() => {
        router.push("/dashboard");
      }, 2500);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao adicionar categoria.";

      setAlerta({
        success: false,
        message,
      });
    } finally {
      setSalvando(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7f8]">
        <p className="text-slate-900 font-semibold">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#f5f7f8]">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-5 p-3 md:p-5">
        <NavegacaoUsuario />

        <main className="surface min-w-0 flex-1 p-5 pt-14 md:p-8 md:pt-8">
          {alerta && (
            <Alerta
              success={alerta.success}
              message={alerta.message}
              onClose={() => setAlerta(null)}
            />
          )}

          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Adicionar Categoria
            </h1>
            <p className="text-sm md:text-base text-slate-500 mt-1">
              Crie categorias para organizar suas receitas e despesas.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="max-w-2xl flex flex-col gap-5"
          >
            <div className="flex flex-col gap-3">
              <label className="text-base font-semibold text-slate-900">
                Nome da categoria
              </label>
              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                type="text"
                placeholder="Ex: Salário, Alimentação, Transporte"
                className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-base font-semibold text-slate-900">
                Tipo
              </label>
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value as TipoCategoria)}
                className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
              >
                <option value="">Selecione o tipo</option>
                <option value="receita">Receita</option>
                <option value="despesa">Despesa</option>
              </select>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-base font-semibold text-slate-900">
                Cor
              </label>
              <input
                value={cor}
                onChange={(e) => setCor(e.target.value)}
                type="color"
                className="w-20 h-12 rounded-lg border border-slate-200 bg-white"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-base font-semibold text-slate-900">
                Ícone
              </label>
              <input
                value={icone}
                onChange={(e) => setIcone(e.target.value)}
                type="text"
                placeholder="Ex: wallet, food, car, home"
                className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
              />
              <p className="text-xs text-slate-400">
                Opcional. Pode usar nomes de ícones do{" "}
                <a
                  className="underline font-semibold"
                  href="https://lucide.dev/icons/"
                >
                  Lucide
                </a>{" "}
                para exibir depois na interface.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              <button
                type="submit"
                disabled={salvando}
                className="px-5 py-3 bg-slate-950 text-white rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-60"
              >
                {salvando ? "Salvando..." : "Adicionar categoria"}
              </button>

              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="secondary-button"
              >
                Cancelar
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
