"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Alerta from "@/components/Alerta";
import AuthShell from "@/components/AuthShell";
import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [alerta, setAlerta] = useState<{ success: boolean; message: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await signIn(email, senha);
      setAlerta({ success: true, message: "Login realizado com sucesso." });
      setTimeout(() => router.push("/dashboard"), 800);
    } catch (error) {
      setAlerta({ success: false, message: error instanceof Error ? error.message : "Erro ao fazer login" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Bem-vindo de volta" description="Acesse sua conta para continuar cuidando das suas finanças.">
      {alerta && <Alerta success={alerta.success} message={alerta.message} onClose={() => setAlerta(null)} />}
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="field-label">Email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
            <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" required placeholder="voce@email.com" className="field-control pl-11" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="senha" className="field-label">Senha</label>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
            <input id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} type="password" autoComplete="current-password" required placeholder="Sua senha" className="field-control pl-11" />
          </div>
        </div>
        <button type="submit" disabled={submitting} className="primary-button mt-2 w-full">
          {submitting ? "Entrando..." : "Entrar"}
          {!submitting && <ArrowRight size={17} />}
        </button>
      </form>
      <p className="mt-7 text-center text-sm text-slate-500">
        Ainda não tem uma conta?{" "}
        <Link href="/auth/cadastro" className="font-semibold text-emerald-700 hover:underline">Criar conta</Link>
      </p>
    </AuthShell>
  );
}
