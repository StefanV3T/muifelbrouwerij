import type { Metadata } from "next";
import Link from "next/link";
import { Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "Prijzen & onderscheidingen — Muifelbrouwerij",
  description: "Muifelbrouwerij won tal van nationale en internationale bierprijzen. Bekijk onze volledige prijzenkast.",
};

const prijzen = [
  { jaar: 2026, bier: "I Spy Double Rye", wedstrijd: "Dutch Beer Challenge", categorie: "Amber & Rye Ales", prijs: "gold", label: "Goud" },
  { jaar: 2025, bier: "Zuster Agatha Tripel", wedstrijd: "European Beer Star", categorie: "Belgian Style Tripel", prijs: "gold", label: "Goud" },
  { jaar: 2025, bier: "Zuster Agatha Tripel", wedstrijd: "Beste Bier NL", categorie: "Nationale competitie", prijs: "top", label: "Beste Bier NL 2025" },
  { jaar: 2025, bier: "De Muifel Blonde", wedstrijd: "World Beer Awards", categorie: "Belgian Style Blonde", prijs: "silver", label: "Zilver" },
  { jaar: 2024, bier: "Nachtraaf Stout", wedstrijd: "Dutch Beer Challenge", categorie: "Imperial Stout", prijs: "gold", label: "Goud" },
  { jaar: 2024, bier: "I Spy Double Rye", wedstrijd: "European Beer Star", categorie: "Rye Ale", prijs: "bronze", label: "Brons" },
  { jaar: 2024, bier: "De Muifel Blonde", wedstrijd: "Beste Bier NL", categorie: "Blonde", prijs: "silver", label: "Zilver" },
  { jaar: 2023, bier: "Zuster Agatha Tripel", wedstrijd: "World Beer Awards", categorie: "Belgian Style Tripel", prijs: "gold", label: "Goud" },
  { jaar: 2023, bier: "Karakter IPA", wedstrijd: "Dutch Beer Challenge", categorie: "IPA", prijs: "bronze", label: "Brons" },
  { jaar: 2022, bier: "Nachtraaf Stout", wedstrijd: "European Beer Star", categorie: "Stout & Porter", prijs: "silver", label: "Zilver" },
  { jaar: 2022, bier: "De Muifel Blonde", wedstrijd: "Dutch Beer Challenge", categorie: "Belgian Style Blonde", prijs: "gold", label: "Goud" },
  { jaar: 2021, bier: "I Spy Double Rye", wedstrijd: "World Beer Awards", categorie: "Rye Beer", prijs: "silver", label: "Zilver" },
];

const medalColors: Record<string, { bg: string; text: string }> = {
  gold:   { bg: "#c8922a", text: "#fff" },
  silver: { bg: "#8a9baa", text: "#fff" },
  bronze: { bg: "#a3673a", text: "#fff" },
  top:    { bg: "var(--accent)", text: "var(--accent-ink)" },
};

export default function Awards() {
  const goud = prijzen.filter(p => p.prijs === "gold").length;
  const zilver = prijzen.filter(p => p.prijs === "silver").length;
  const brons = prijzen.filter(p => p.prijs === "bronze").length;

  return (
    <>
      <section className="page-hero page-hero--forest">
        <div className="wrap page-hero__inner">
          <div className="eyebrow-row">
            <span className="kicker" style={{ color: "var(--muted-on-dark)" }}>Erkend</span>
            <span className="ln" />
          </div>
          <h1 className="display">Prijs<b>kast</b></h1>
          <p className="lead">We brouwen omdat we het mooi vinden — de prijzen zijn een bijkomend compliment.</p>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="wrap">
          <div className="reveal" style={{ background: "var(--accent)", color: "var(--accent-ink)", borderRadius: 24, padding: "clamp(32px,5vw,64px)", display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center" }}>
            <div>
              <span className="kicker" style={{ opacity: .8 }}>Meest recente bekroning</span>
              <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(32px,5vw,70px)", lineHeight: 1, letterSpacing: "-.02em", marginTop: 10 }}>
                Beste Bier NL 2025
              </h2>
              <p style={{ marginTop: 16, opacity: .9, maxWidth: "52ch", fontSize: 18 }}>
                Zuster Agatha Tripel wint de meest felbegeerde titel in de Nederlandse biercultuur.
              </p>
              <Link href="/webshop" className="btn" style={{ marginTop: 28, background: "rgba(0,0,0,.25)", color: "#fff" }}>
                Probeer Zuster Agatha <span className="arr">→</span>
              </Link>
            </div>
            <Trophy size={100} style={{ opacity: .2 }} />
          </div>

          <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 20 }}>
            {[
              { n: goud, l: "Gouden medailles" },
              { n: zilver, l: "Zilveren medailles" },
              { n: brons, l: "Bronzen medailles" },
            ].map(s => (
              <div key={s.l} style={{ border: "1px solid var(--line)", borderRadius: 18, padding: "28px 24px" }}>
                <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(40px,5vw,64px)", display: "block" }}>{s.n}</span>
                <span style={{ fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", fontSize: 12, color: "var(--ink-soft)", display: "block", marginTop: 6 }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="wrap">
          <div className="eyebrow-row reveal"><span className="kicker">Alle onderscheidingen</span><span className="ln" /></div>
          <h2 className="h-section reveal" style={{ marginBottom: 40 }}>Volledige <b>lijst</b></h2>
          <div style={{ display: "grid", gap: 0 }}>
            <div style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr 1fr 120px", gap: 16, padding: "12px 20px", background: "var(--paper-3)", borderRadius: "12px 12px 0 0", fontWeight: 700, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
              <span>Jaar</span><span>Bier</span><span>Wedstrijd</span><span>Categorie</span><span>Prijs</span>
            </div>
            {prijzen.map((p, i) => (
              <div key={i} className="reveal" style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr 1fr 120px", gap: 16, padding: "16px 20px", background: i % 2 === 0 ? "var(--paper)" : "var(--paper-2)", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
                <span style={{ fontWeight: 700, color: "var(--ink-soft)" }}>{p.jaar}</span>
                <span style={{ fontWeight: 700 }}>{p.bier}</span>
                <span style={{ color: "var(--ink-soft)", fontSize: 14 }}>{p.wedstrijd}</span>
                <span style={{ color: "var(--ink-soft)", fontSize: 14 }}>{p.categorie}</span>
                <span style={{ display: "inline-block", background: medalColors[p.prijs].bg, color: medalColors[p.prijs].text, borderRadius: 100, padding: "5px 12px", fontSize: 11, fontWeight: 800, letterSpacing: ".06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-forest">
        <div className="wrap" style={{ textAlign: "center" }}>
          <h2 className="h-section reveal" style={{ color: "var(--cream-on-dark)" }}>Proef het <b>verschil</b></h2>
          <p className="reveal" style={{ color: "var(--muted-on-dark)", maxWidth: "50ch", margin: "20px auto 34px" }}>
            Bekroond bier dat je zelf kunt proeven. Bestel online of bezoek ons proeflokaal.
          </p>
          <div className="reveal" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/webshop" className="btn btn--lg">Bestel online <span className="arr">→</span></Link>
            <Link href="/ons-verhaal" className="btn btn--ghost btn--lg" style={{ color: "var(--cream-on-dark)" }}>Ons verhaal</Link>
          </div>
        </div>
      </section>
    </>
  );
}
