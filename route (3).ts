"use client";

import { useState } from "react";

export type AuthMode = "login" | "register";

type AuthModalProps = {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  authError: string;
  onClearError: () => void;
  onClose: () => void;
  onLogin: (input: { email: string; password: string }) => Promise<boolean>;
  onRegister: (input: { email: string; password: string; displayName: string; place?: string }) => Promise<boolean>;
};

export function AuthModal({ mode, onModeChange, authError, onClearError, onClose, onLogin, onRegister }: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [place, setPlace] = useState("Bern");
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === "login";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const ok = isLogin
      ? await onLogin({ email, password })
      : await onRegister({ email, password, displayName, place });
    setSubmitting(false);
    if (ok) onClose();
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <h2>{isLogin ? "Anmelden" : "Kostenloses Konto erstellen"}</h2>
        <p>
          {isLogin
            ? "Willkommen zurück bei Findovio."
            : "In unter einer Minute erledigt – deine Inserate und Daten bleiben danach gespeichert."}
        </p>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Name
              <input
                autoFocus
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Wie sollen dich andere sehen?"
              />
            </label>
          )}
          <label>
            E-Mail-Adresse
            <input
              autoFocus={isLogin}
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="du@beispiel.ch"
            />
          </label>
          <label>
            Passwort
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mind. 8 Zeichen"
            />
          </label>
          {!isLogin && (
            <label>
              Ort oder Region
              <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="z. B. Bern" />
            </label>
          )}
          {authError && <p className="auth-error">{authError}</p>}
          <button className="primary" type="submit" disabled={submitting}>
            {submitting ? "Einen Moment …" : isLogin ? "Anmelden" : "Kostenlos registrieren"}
          </button>
        </form>
        <button
          type="button"
          className="auth-switch"
          onClick={() => {
            onClearError();
            onModeChange(isLogin ? "register" : "login");
          }}
        >
          {isLogin ? "Noch kein Konto? Jetzt registrieren" : "Schon ein Konto? Anmelden"}
        </button>
      </div>
    </div>
  );
}
