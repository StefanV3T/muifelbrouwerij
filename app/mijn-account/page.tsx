"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Package, User, MapPin, Settings, LogOut, Check, ChevronRight } from "lucide-react";

type UserData = { naam: string; email: string };
type Tab = "bestellingen" | "gegevens" | "adres" | "voorkeuren";

const mockOrders = [
  { id: "MF-2024-001", datum: "12 januari 2024", status: "Geleverd", items: ["Zuster Agatha Tripel ×3", "De Muifel Blonde ×6"], totaal: 39.45 },
  { id: "MF-2024-002", datum: "8 februari 2024", status: "Geleverd", items: ["I Spy Double Rye ×2", "Nachtraaf Stout ×2"], totaal: 25.80 },
  { id: "MF-2024-003", datum: "3 april 2024", status: "Onderweg", items: ["Proefpakket Klassiekers ×1"], totaal: 24.95 },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  "Geleverd":  { bg: "#d1fae5", text: "#065f46" },
  "Onderweg":  { bg: "#fef3c7", text: "#92400e" },
  "In behandeling": { bg: "#e0e7ff", text: "#3730a3" },
};

export default function MijnAccount() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [tab, setTab] = useState<Tab>("bestellingen");
  const [saved, setSaved] = useState(false);
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [adresStraat, setAdresStraat] = useState("");
  const [adresNr, setAdresNr] = useState("");
  const [adresPostcode, setAdresPostcode] = useState("");
  const [adresPlaats, setAdresPlaats] = useState("");
  const [nieuwsbrief, setNieuwsbrief] = useState(true);
  const [tips, setTips] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("muifel-user");
    if (!stored) { router.push("/inloggen?redirect=/mijn-account"); return; }
    const u = JSON.parse(stored) as UserData;
    setUser(u); setNaam(u.naam); setEmail(u.email);
  }, [router]);

  function saveGegevens(e: React.FormEvent) {
    e.preventDefault();
    const u = { naam, email };
    localStorage.setItem("muifel-user", JSON.stringify(u));
    setUser(u); setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function uitloggen() {
    localStorage.removeItem("muifel-user");
    router.push("/");
  }

  if (!user) return null;

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "bestellingen", label: "Bestellingen", icon: <Package size={16} /> },
    { key: "gegevens", label: "Mijn gegevens", icon: <User size={16} /> },
    { key: "adres", label: "Adressen", icon: <MapPin size={16} /> },
    { key: "voorkeuren", label: "Voorkeuren", icon: <Settings size={16} /> },
  ];

  return (
    <section className="section bg-paper-2">
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 36 }}>
          <div>
            <span className="kicker" style={{ color: "var(--ink-soft)" }}>Mijn account</span>
            <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(36px,5vw,72px)", lineHeight: 1, letterSpacing: "-.02em", marginTop: 4 }}>
              Hoi, <b style={{ color: "var(--accent)" }}>{user.naam.split(" ")[0]}</b>
            </h1>
          </div>
          <button onClick={uitloggen} className="btn btn--line btn--sm" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
            <LogOut size={14} /> Uitloggen
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24, alignItems: "start" }}>
          <nav style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 18, overflow: "hidden" }}>
            {tabs.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                style={{ width: "100%", padding: "16px 22px", textAlign: "left", display: "flex", gap: 10, alignItems: "center", justifyContent: "space-between", fontWeight: 700, fontSize: 15, background: tab === t.key ? "var(--accent)" : "transparent", color: tab === t.key ? "var(--accent-ink)" : "var(--ink)", borderBottom: "1px solid var(--line)", transition: "all .2s" }}>
                <span style={{ display: "flex", gap: 10, alignItems: "center" }}>{t.icon}{t.label}</span>
                {tab === t.key && <ChevronRight size={14} />}
              </button>
            ))}
          </nav>

          <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 18, padding: 32 }}>
            {tab === "bestellingen" && (
              <div>
                <h2 style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>Mijn bestellingen</h2>
                <div style={{ display: "grid", gap: 14 }}>
                  {mockOrders.map(o => (
                    <div key={o.id} style={{ border: "1px solid var(--line)", borderRadius: 14, padding: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                        <div>
                          <span style={{ fontWeight: 800, fontSize: 16 }}>{o.id}</span>
                          <span style={{ display: "block", fontSize: 13, color: "var(--ink-soft)", marginTop: 3 }}>{o.datum}</span>
                        </div>
                        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                          <span style={{ background: statusColors[o.status]?.bg, color: statusColors[o.status]?.text, borderRadius: 100, padding: "4px 12px", fontSize: 12, fontWeight: 800, letterSpacing: ".04em" }}>{o.status}</span>
                          <span style={{ fontWeight: 800, fontSize: 17 }}>€{o.totaal.toFixed(2)}</span>
                        </div>
                      </div>
                      <div style={{ marginTop: 14, borderTop: "1px solid var(--line)", paddingTop: 14 }}>
                        {o.items.map(i => <p key={i} style={{ fontSize: 14, color: "var(--ink-soft)" }}>· {i}</p>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "gegevens" && (
              <form onSubmit={saveGegevens} style={{ maxWidth: 440, display: "grid", gap: 14 }}>
                <h2 style={{ fontWeight: 800, fontSize: 22, marginBottom: 6 }}>Mijn gegevens</h2>
                {saved && (
                  <p style={{ background: "#d1fae5", color: "#065f46", borderRadius: 10, padding: "12px 16px", fontSize: 14, fontWeight: 700, display: "flex", gap: 8, alignItems: "center" }}>
                    <Check size={16} /> Opgeslagen!
                  </p>
                )}
                <div className="field"><label>Volledige naam</label><input value={naam} onChange={e => setNaam(e.target.value)} /></div>
                <div className="field"><label>E-mailadres</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <button type="submit" className="btn" style={{ justifySelf: "start" }}>Opslaan</button>
              </form>
            )}

            {tab === "adres" && (
              <form style={{ maxWidth: 480, display: "grid", gap: 14 }}>
                <h2 style={{ fontWeight: 800, fontSize: 22, marginBottom: 6 }}>Bezorgadres</h2>
                <div className="frow hn">
                  <div className="field"><label>Straat</label><input value={adresStraat} onChange={e => setAdresStraat(e.target.value)} placeholder="Straatnaam" /></div>
                  <div className="field"><label>Nr.</label><input value={adresNr} onChange={e => setAdresNr(e.target.value)} placeholder="10" /></div>
                  <div className="field"><label>Toev.</label><input placeholder="A" /></div>
                </div>
                <div className="frow pc">
                  <div className="field"><label>Postcode</label><input value={adresPostcode} onChange={e => setAdresPostcode(e.target.value)} placeholder="5341 AB" /></div>
                  <div className="field"><label>Plaats</label><input value={adresPlaats} onChange={e => setAdresPlaats(e.target.value)} placeholder="Oss" /></div>
                </div>
                <button type="button" className="btn" style={{ justifySelf: "start" }}>Opslaan</button>
              </form>
            )}

            {tab === "voorkeuren" && (
              <div>
                <h2 style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>Voorkeuren</h2>
                {[
                  { label: "Nieuwsbrief ontvangen", sub: "Nieuws, aanbiedingen en nieuwe bieren", val: nieuwsbrief, set: setNieuwsbrief },
                  { label: "Biertips", sub: "Persoonlijke aanbevelingen op basis van je aankopen", val: tips, set: setTips },
                ].map(p => (
                  <div key={p.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid var(--line)", gap: 16 }}>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: 16 }}>{p.label}</p>
                      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 3 }}>{p.sub}</p>
                    </div>
                    <button onClick={() => p.set((v: boolean) => !v)}
                      style={{ width: 50, height: 28, borderRadius: 100, background: p.val ? "var(--accent)" : "var(--paper-3)", border: "1.5px solid var(--line)", position: "relative", transition: "background .2s", flexShrink: 0 }}>
                      <span style={{ position: "absolute", top: 2, left: p.val ? 24 : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 4px rgba(0,0,0,.25)", transition: "left .2s" }} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
