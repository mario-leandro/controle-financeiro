"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Alerta from "@/components/Alerta";
import AuthShell from "@/components/AuthShell";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CadastroPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmaSenha, setConfirmaSenha] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [alerta, setAlerta] = useState<{ success: boolean; message: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (senha !== confirmaSenha) {
      setAlerta({ success: false, message: "As senhas não conferem" });
      return;
    }
    setSubmitting(true);
    try {
      await signUp(nome, email, senha);
      setAlerta({ success: true, message: "Conta criada com sucesso. Verifique seu email se necessário." });
      setTimeout(() => router.push("/auth/login"), 1500);
    } catch (error) {
      setAlerta({ success: false, message: error instanceof Error ? error.message : "Erro ao fazer cadastro" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Crie sua conta" description="Comece a organizar sua vida financeira em poucos passos.">
      {alerta && <Alerta success={alerta.success} message={alerta.message} onClose={() => setAlerta(null)} />}
      <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="field-label">Nome</label>
          <input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} type="text" autoComplete="name" required placeholder="Como podemos chamar você?" className="field-control" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" required placeholder="voce@email.com" className="field-control" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="senha" className="field-label">Senha</label>
            <input id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} type="password" autoComplete="new-password" minLength={6} required placeholder="Mín. 6 caracteres" className="field-control" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="confirmar" className="field-label">Confirmar</label>
            <input id="confirmar" value={confirmaSenha} onChange={(e) => setConfirmaSenha(e.target.value)} type="password" autoComplete="new-password" required placeholder="Repita a senha" className="field-control" />
          </div>
        </div>
        <button type="submit" disabled={submitting} className="primary-button mt-2 w-full">
          {submitting ? "Criando conta..." : "Criar conta"}
          {!submitting && <ArrowRight size={17} />}
        </button>
      </form>
      <p className="mt-7 text-center text-sm text-slate-500">
        Já possui uma conta?{" "}
        <Link href="/auth/login" className="font-semibold text-emerald-700 hover:underline">Entrar</Link>
      </p>
    </AuthShell>
  );
}
