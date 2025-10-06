"use client";

import { useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/order";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [mode, setMode] = useState<"login" | "signup">("login");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.replace(next);
    });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
      }
      router.replace(next);
    } catch (er: any) {
      setErr(er?.message || "Falha na autenticação.");
    }
  }

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1>{mode === "login" ? "Entrar" : "Criar conta"}</h1>
      {err && <div style={{ background: "#ffe6e6", border: "1px solid #ffb3b3", padding: 12, borderRadius: 8, marginTop: 12 }}>{err}</div>}
      <form onSubmit={submit} style={{ display: "grid", gap: 12, marginTop: 16 }}>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Senha" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">{mode === "login" ? "Entrar" : "Registrar"}</button>
      </form>
      <div style={{ marginTop: 12 }}>
        {mode === "login" ? (
          <button onClick={() => setMode("signup")}>Criar uma conta</button>
        ) : (
          <button onClick={() => setMode("login")}>Já tenho conta</button>
        )}
      </div>
    </main>
  );
}
