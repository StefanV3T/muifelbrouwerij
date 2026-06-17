"use client";

import { useState } from "react";
import { Beer, BookOpen, Globe, Shuffle, Plus } from "lucide-react";

const perks = [
  { icon: <Beer size={32} />, titel: "Gratis bier", tekst: "Elke vrijdag eindigen we met een rondje. Of twee. We houden bij." },
  { icon: <BookOpen size={32} />, titel: "Leer & groei", tekst: "Budget voor cursussen, workshops en bierfestivals. Want stilstaan is achteruitgaan." },
  { icon: <Globe size={32} />, titel: "Impact", tekst: "Je bouwt mee aan een merk dat mensen blij maakt. Dat telt." },
  { icon: <Shuffle size={32} />, titel: "Flexibel", tekst: "Hybride werken, soepele werktijden en begrip voor het leven buiten werk." },
];

const vacatures: { titel: string; type: string; locatie: string; intro: string; taken: string[]; eisen: string[] }[] = [
  {
    titel: "Brouwer (fulltime)",
    type: "Fulltime",
    locatie: "Oss",
    intro: "We zoeken een ervaren brouwer die ons team versterkt. Je bent medeverantwoordelijk voor de productie van onze bieren en denkt actief mee over receptontwikkeling.",
    taken: [
      "Uitvoeren van het brouwproces van scratch tot fles",
      "Bewaken van kwaliteit en consistentie",
      "Onderhoud en optimalisatie van de installaties",
      "Meedenken over nieuwe recepten en seizoensbrouwen",
    ],
    eisen: [
      "Minimaal 2 jaar brouwerijervaring of opleiding",
      "Kennis van hygiëne- en veiligheidsprotocollen",
      "Teamspeler die ook zelfstandig werkt",
    ],
  },
  {
    titel: "Medewerker Proeflokaal (parttime)",
    type: "Parttime",
    locatie: "Oss",
    intro: "Ons proeflokaal is het gezicht van Muifel. Als gastvrouw of -heer zorg je voor een onvergetelijke ervaring voor elke bezoeker.",
    taken: [
      "Serveren van bieren en snacks in het proeflokaal",
      "Begeleiden van rondleidingen en proeverijen",
      "Verkoop van bier en merchandise",
      "Bijdragen aan een gastvrije sfeer",
    ],
    eisen: [
      "Affiniteit met bier en horeca",
      "Sociaal en klantvriendelijk",
      "Beschikbaar in weekenden",
    ],
  },
  {
    titel: "Marketing & Content Medewerker (fulltime)",
    type: "Fulltime",
    locatie: "Oss / hybrid",
    intro: "Jij vertelt het verhaal van Muifel aan de wereld. Via social media, nieuwsbrieven en campagnes zorg je ervoor dat ons merk zichtbaar en geliefd blijft.",
    taken: [
      "Bedenken en uitvoeren van social media content",
      "Schrijven van nieuwsbrieven en websiteteksten",
      "Organiseren van events en activaties",
      "Analyseren van resultaten en bijsturen",
    ],
    eisen: [
      "HBO werk- en denkniveau",
      "Passie voor storytelling en bier",
      "Ervaring met sociale media en contenttools",
    ],
  },
];

export default function Vacatures() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <section className="page-hero page-hero--sage">
        <div className="wrap page-hero__inner">
          <div className="eyebrow-row">
            <span className="kicker" style={{ color: "var(--muted-on-dark)" }}>Werken bij Muifel</span>
            <span className="ln" />
          </div>
          <h1 className="display">Kom bij<br /><b>ons</b> werken</h1>
          <p className="lead">We zoeken mensen die net zo gek zijn op goed bier als wij. Mensen met karakter, drive en een gezonde dorst.</p>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="wrap">
          <div className="eyebrow-row reveal"><span className="kicker">Waarom Muifel</span><span className="ln" /></div>
          <h2 className="h-section reveal" style={{ marginBottom: 48 }}>Wat wij <b>bieden</b></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: 20 }}>
            {perks.map((p) => (
              <div key={p.titel} className="reveal" style={{ background: "var(--paper-2)", borderRadius: 18, padding: 28 }}>
                <span style={{ display: "block", color: "var(--accent)", marginBottom: 14 }}>{p.icon}</span>
                <h3 style={{ fontWeight: 800, fontSize: 19 }}>{p.titel}</h3>
                <p style={{ marginTop: 8, color: "var(--ink-soft)", fontSize: 15 }}>{p.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="eyebrow-row reveal"><span className="kicker">Open posities</span><span className="ln" /></div>
          <h2 className="h-section reveal" style={{ marginBottom: 40 }}>Open <b>vacatures</b></h2>
          <div style={{ display: "grid", gap: 12 }}>
            {vacatures.map((v, i) => (
              <div key={i} className="reveal" style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden" }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{ width: "100%", padding: "24px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, textAlign: "left" }}
                >
                  <div>
                    <h3 style={{ fontWeight: 800, fontSize: 20 }}>{v.titel}</h3>
                    <div style={{ display: "flex", gap: 12, marginTop: 6, flexWrap: "wrap" }}>
                      <span style={{ background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 100, padding: "4px 12px", fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>{v.type}</span>
                      <span style={{ background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 100, padding: "4px 12px", fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>{v.locatie}</span>
                    </div>
                  </div>
                  <Plus size={22} style={{ transition: "transform .2s", transform: open === i ? "rotate(45deg)" : "none", flexShrink: 0, color: "var(--accent)" }} />
                </button>
                {open === i && (
                  <div style={{ padding: "0 28px 28px", borderTop: "1px solid var(--line)" }}>
                    <p style={{ marginTop: 20, color: "var(--ink-soft)", fontSize: 16 }}>{v.intro}</p>
                    <h4 style={{ fontWeight: 800, marginTop: 24, fontSize: 15, letterSpacing: ".06em", textTransform: "uppercase" }}>Wat je doet</h4>
                    <ul style={{ marginTop: 12, display: "grid", gap: 8 }}>
                      {v.taken.map((t) => (
                        <li key={t} style={{ display: "flex", gap: 10, fontSize: 15, color: "var(--ink-soft)" }}>
                          <span style={{ color: "var(--accent)", flexShrink: 0, fontWeight: 800 }}>✓</span>{t}
                        </li>
                      ))}
                    </ul>
                    <h4 style={{ fontWeight: 800, marginTop: 24, fontSize: 15, letterSpacing: ".06em", textTransform: "uppercase" }}>Wat we vragen</h4>
                    <ul style={{ marginTop: 12, display: "grid", gap: 8 }}>
                      {v.eisen.map((e) => (
                        <li key={e} style={{ display: "flex", gap: 10, fontSize: 15, color: "var(--ink-soft)" }}>
                          <span style={{ color: "var(--accent)", flexShrink: 0, fontWeight: 800 }}>→</span>{e}
                        </li>
                      ))}
                    </ul>
                    <a href="mailto:vacatures@muifelbrouwerij.nl" className="btn" style={{ marginTop: 24, display: "inline-flex" }}>
                      Solliciteer nu <span className="arr">→</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="reveal" style={{ marginTop: 32, background: "var(--forest)", color: "var(--cream-on-dark)", borderRadius: 18, padding: "32px 36px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
            <div>
              <h3 style={{ fontWeight: 800, fontSize: 22 }}>Geen match gevonden?</h3>
              <p style={{ color: "var(--muted-on-dark)", marginTop: 6, maxWidth: "48ch" }}>Stuur een open sollicitatie. Als je ons enthousiasme en karakter hebt, willen we je graag leren kennen.</p>
            </div>
            <a href="mailto:jobs@muifelbrouwerij.nl" className="btn btn--ghost" style={{ color: "var(--cream-on-dark)", flexShrink: 0 }}>Open sollicitatie</a>
          </div>
        </div>
      </section>
    </>
  );
}
