"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import Nav from "../Nav";
import NotConnected from "../NotConnected";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const { error } =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/");
  };

  const isLogin = mode === "login";

  return (
    <main className="page">
      <Nav />
      {!supabase ? (
        <NotConnected />
      ) : (
        <section className="card auth">
          <h1>{isLogin ? "Log in" : "Create an account"}</h1>
          <p className="muted">
            {isLogin
              ? "Log in to save splits and see your history."
              : "Sign up with your email and a password. No confirmation email."}
          </p>

          <form onSubmit={submit}>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                minLength={6}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            {error && <p className="error">{error}</p>}

            <button type="submit" className="primary" disabled={busy}>
              {busy ? "Please wait…" : isLogin ? "Log in" : "Sign up"}
            </button>
          </form>

          <p className="switch">
            {isLogin ? "No account yet?" : "Already have an account?"}{" "}
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setMode(isLogin ? "signup" : "login");
                setError("");
              }}
            >
              {isLogin ? "Sign up" : "Log in"}
            </button>
          </p>
        </section>
      )}
    </main>
  );
}
