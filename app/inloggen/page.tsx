"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Check } from "lucide-react";

export default function Inloggen() {
  const router = useRouter();
  const [tab, setTab] = useState<"in" | "reg">("in");

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPw, setLoginPw] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginErr, setLoginErr] = useState("");

  // Register state
  const [regNaam, setRegNaam] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPw, setRegPw] = useState("");
  const [regPw2, setRegPw2] = useState("");
  const [showRegPw, setShowRegPw] = useState(false);
  const [regErr, setRegErr] = useState<Record<string, string>>({});

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!loginEmail || !loginPw) { setLoginErr("Vul je e-mail en wachtwoord in."); return; }
    const stored = localStorage.getItem("muifel-user");
    if (stored) {
      const u = JSON.parse(stored);
      if (u.email === loginEmail) {
        const redirect = new URLSearchParams(window.location.search).get("redirect") ?? "/mijn-account";
        router.push(redirect);
        return;
      }
    }
    setLoginErr("Geen account gevonden met dit e-mailadres.");
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!regNaam) err.naam = "Verplicht";
    if (!regEmail || !regEmail.includes("@")) err.email = "Ongeldig e-mailadres";
    if (regPw.length < 8) err.pw = "Minimaal 8 tekens";
    if (regPw !== regPw2) err.pw2 = "Wachtwoorden komen niet overeen";
    if (Object.keys(err).length) { setRegErr(err); return; }
    setRegErr({});
    localStorage.setItem("muifel-user", JSON.stringify({ naam: regNaam, email: regEmail, pw: regPw }));
    const redirect = new URLSearchParams(window.location.search).get("redirect") ?? "/mijn-account";
    router.push(redirect);
  }

  return (
    <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 120px)" }}>
      {/* Form side */}
      <div style={{ padding: "clamp(40px,7vw,96px) clamp(28px,6vw,80px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Link href="/" style={{ display: "inline-block", marginBottom: 40 }}>
          <span className="kicker" style={{ color: "var(--ink-soft)" }}>← Terug naar de site</span>
        </Link>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, background: "var(--paper-2)", borderRadius: 12, padding: 4, marginBottom: 36, width: "fit-content" }}>
          {(["in", "reg"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ padding: "10px 22px", borderRadius: 8, fontWeight: 700, fontSize: 14, letterSpacing: ".04em", background: tab === t ? "var(--paper)" : "transparent", boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,.1)" : "none", color: tab === t ? "var(--ink)" : "var(--ink-soft)", transition: "all .2s" }}>
              {t === "in" ? "Inloggen" : "Registreren"}
            </button>
          ))}
        </div>

        {tab === "in" ? (
          <form onSubmit={handleLogin} style={{ maxWidth: 400, display: "grid", gap: 14 }}>
            <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(32px,4vw,52px)", lineHeight: 1, letterSpacing: "-.02em", marginBottom: 8 }}>
              Welkom <b style={{ color: "var(--accent)" }}>terug</b>
            </h1>
            {loginErr && <p style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 10, padding: "12px 16px", fontSize: 14, color: "#b91c1c" }}>{loginErr}</p>}
            <div className="field">
              <label>E-mailadres</label>
              <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="je@mail.nl" autoComplete="email" />
            </div>
            <div className="field">
              <label>Wachtwoord</label>
              <div style={{ position: "relative" }}>
                <input type={showLoginPw ? "text" : "password"} value={loginPw} onChange={e => setLoginPw(e.target.value)} placeholder="••••••••" autoComplete="current-password" style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowLoginPw(s => !s)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "var(--ink-soft)", display: "grid", placeItems: "center" }}>{showLoginPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
              </div>
            </div>
            <button type="submit" className="btn btn--lg" style={{ marginTop: 6 }}>Inloggen <span className="arr">→</span></button>
            <p style={{ fontSize: 13, color: "var(--ink-soft)", textAlign: "center" }}>
              Nog geen account?{" "}
              <button type="button" onClick={() => setTab("reg")} style={{ color: "var(--accent)", fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>Registreer hier</button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister} style={{ maxWidth: 400, display: "grid", gap: 14 }}>
            <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(32px,4vw,52px)", lineHeight: 1, letterSpacing: "-.02em", marginBottom: 8 }}>
              Maak een <b style={{ color: "var(--accent)" }}>account</b>
            </h1>
            <div className="field">
              <label>Volledige naam</label>
              <input value={regNaam} onChange={e => setRegNaam(e.target.value)} className={regErr.naam ? "err" : ""} placeholder="Jan de Brouwer" />
              {regErr.naam && <span className="msg">{regErr.naam}</span>}
            </div>
            <div className="field">
              <label>E-mailadres</label>
              <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} className={regErr.email ? "err" : ""} placeholder="je@mail.nl" />
              {regErr.email && <span className="msg">{regErr.email}</span>}
            </div>
            <div className="field">
              <label>Wachtwoord</label>
              <div style={{ position: "relative" }}>
                <input type={showRegPw ? "text" : "password"} value={regPw} onChange={e => setRegPw(e.target.value)} className={regErr.pw ? "err" : ""} placeholder="Minimaal 8 tekens" style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowRegPw(s => !s)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "var(--ink-soft)", display: "grid", placeItems: "center" }}>{showRegPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
              </div>
              {regErr.pw && <span className="msg">{regErr.pw}</span>}
            </div>
            <div className="field">
              <label>Herhaal wachtwoord</label>
              <input type="password" value={regPw2} onChange={e => setRegPw2(e.target.value)} className={regErr.pw2 ? "err" : ""} placeholder="Zelfde wachtwoord" />
              {regErr.pw2 && <span className="msg">{regErr.pw2}</span>}
            </div>
            <button type="submit" className="btn btn--lg" style={{ marginTop: 6 }}>Account aanmaken <span className="arr">→</span></button>
            <p style={{ fontSize: 13, color: "var(--ink-soft)", textAlign: "center" }}>
              Al een account?{" "}
              <button type="button" onClick={() => setTab("in")} style={{ color: "var(--accent)", fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>Log hier in</button>
            </p>
          </form>
        )}
      </div>

      {/* Brand panel */}
      <div style={{ background: "var(--forest)", color: "var(--cream-on-dark)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 40, textAlign: "center" }}>
        <div style={{ maxWidth: 340 }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>🍺</div>
          <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(32px,4vw,54px)", lineHeight: 1, letterSpacing: "-.02em" }}>
            Muifel<br /><b style={{ color: "var(--accent)" }}>brouwerij</b>
          </h2>
          <p style={{ color: "var(--muted-on-dark)", marginTop: 18, lineHeight: 1.65, fontSize: 16 }}>
            Log in om je bestellingen te bekijken, je gegevens te beheren en je eigen Muifel-ervaringen bij te houden.
          </p>
          <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            {["Bestelgeschiedenis inzien", "Sneller afrekenen", "Exclusieve aanbiedingen", "Persoonlijke biertips"].map(b => (
              <div key={b} style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--muted-on-dark)", fontSize: 15 }}>
                <span style={{ color: "var(--accent)", fontWeight: 800 }}>✓</span>{b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
