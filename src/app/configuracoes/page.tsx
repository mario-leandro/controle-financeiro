"use client";

import NavegacaoUsuario from "@/components/NavegacaoUsuario";
import { useAuth } from "@/context/AuthContext";
import { LogOut, Save, User } from "lucide-react";
import { useEffect, useState } from "react";
import { sendRequest } from "@/services/api";
import { useRouter } from "next/navigation";

export default function Configuracoes() {
  const { user, setUser, signOut } = useAuth();
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [fotoUrl, setFotoUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const email = user?.email || "";

  useEffect(() => {
    if (user) {
      setNome(user.nome || "");
      setFotoUrl(user.foto_url || "");
    }
  }, [user]);

  async function handleUpdateProfile() {
    if (!user) {
      alert("Usuário não autenticado.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        type: "auth",
        action: "update_profile",
        data: {
          nome,
        },
      };

      const response = await sendRequest(payload, "POST", "/auth/update_profile");

      if (!response.success) {
        throw new Error(response.message || "Erro ao atualizar perfil");
      }

      const updatedUser = {
        ...user,
        nome,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);

      const photoChanged = fotoUrl !== (user.foto_url || "");
      setFotoUrl(user.foto_url || "");
      alert(
        photoChanged
          ? "Nome atualizado. A foto de perfil ainda não é persistida pelo backend."
          : "Perfil atualizado com sucesso!",
      );
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar perfil.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await signOut();
    } catch (error) {
      console.error("Erro ao encerrar sessão no servidor:", error);
    } finally {
      router.push("/auth/login");
    }
  }

  return (
    <div className="w-full min-h-screen bg-[#f5f7f8]">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-5 p-3 md:p-5">
        <NavegacaoUsuario />

        <main className="min-w-0 flex-1 pt-14 md:pt-0">
          <div className="surface p-5 md:p-8">
            <div className="mb-8">
              <h1 className="page-heading">
                Configurações
              </h1>
              <p className="text-sm md:text-base text-slate-500 mt-1">
                Gerencie suas informações de perfil.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
              <section className="surface flex flex-col items-center justify-start p-6">
                {fotoUrl ? (
                  <img
                    className="w-28 h-28 rounded-full object-cover border-4 border-slate-200"
                    src={fotoUrl}
                    alt={`Foto do usuário ${nome || "Usuário"}`}
                    width={112}
                    height={112}
                  />
                ) : (
                  <div className="flex size-28 items-center justify-center rounded-full border-4 border-emerald-100 bg-emerald-50">
                    <User className="size-14 text-emerald-700" />
                  </div>
                )}

                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  {nome || user?.email?.split("@")[0] || "Usuário"}
                </h2>

                <p className="text-sm text-slate-400 break-all text-center">
                  {email}
                </p>
              </section>

              <section className="surface flex flex-col gap-5 p-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Dados pessoais
                  </h2>
                  <p className="text-sm text-slate-400">
                    Atualize seu nome e sua foto de perfil.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold text-slate-900">
                    Nome
                  </label>
                  <input
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    type="text"
                    placeholder="Seu nome"
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold text-slate-900">
                    URL da foto
                  </label>
                  <input
                    value={fotoUrl}
                    onChange={(e) => setFotoUrl(e.target.value)}
                    type="url"
                    placeholder="https://exemplo.com/foto.jpg"
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold text-slate-900">
                    Email
                  </label>
                  <input
                    value={email}
                    disabled
                    className="w-full p-3 rounded-lg border border-slate-200 bg-white text-slate-500 cursor-not-allowed"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <button
                    onClick={handleUpdateProfile}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 px-5 py-3 bg-slate-950 text-white rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-60"
                  >
                    <Save size={18} />
                    {loading ? "Salvando..." : "Salvar alterações"}
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-rose-700 transition hover:bg-rose-100"
                  >
                    <LogOut size={18} />
                    Sair da conta
                  </button>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
