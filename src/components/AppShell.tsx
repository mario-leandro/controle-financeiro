import NavegacaoUsuario from "@/components/NavegacaoUsuario";

export default function AppShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="min-h-screen bg-[#f5f7f8] p-3 md:p-5">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1600px] gap-5 md:min-h-[calc(100vh-2.5rem)]">
        <NavegacaoUsuario />
        <main className={`min-w-0 flex-1 pt-14 md:pt-0 ${className}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
