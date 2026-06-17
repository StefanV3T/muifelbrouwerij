"use client";

import { useState } from "react";
import { MessageCircle, FlaskConical, Beer, Package, Building2, Heart, Gift } from "lucide-react";

const stappen = [
  { nr: "01", icon: <MessageCircle size={28} />, titel: "Intake gesprek", tekst: "We beginnen met een gesprek over wat je wilt. Welk bier, welke smaak, welke gelegenheid. Geen vakjargon, gewoon praten." },
  { nr: "02", icon: <FlaskConical size={28} />, titel: "Recept ontwikkeling", tekst: "Ons brouwteam vertaalt jouw wensen naar een recept. We sturen een proefexemplaar op voordat we verder gaan." },
  { nr: "03", icon: <Beer size={28} />, titel: "Brouwen & rijpen", tekst: "We brouwen jouw batch met dezelfde zorg als al onze eigen bieren. Rijping duurt gemiddeld vier tot zes weken." },
  { nr: "04", icon: <Package size={28} />, titel: "Levering & labels", tekst: "Jouw bier wordt afgevuld, gelabeld met jouw ontwerp en geleverd op het afgesproken adres. Klaar voor het feest." },
];

const doelgroepen = [
  { icon: <Building2 size={36} />, titel: "Bedrijfsevents", tekst: "Verrast je relaties met een eigen bedrijfsbier. Op fles of vat, met jouw logo op het etiket." },
  { icon: <Heart size={36} />, titel: "Bruiloften", tekst: "Een bruiloftsbier dat echt van jullie is. Vertel jullie verhaal via een bier dat gasten nooit vergeten." },
  { icon: <Gift size={36} />, titel: "Jubilea & verjaardagen", tekst: "Een uniek cadeau voor iemand die alles al heeft. Jouw bier, jouw boodschap, jouw naam op de fles." },
];

export default function EigenBier() {
  const [form, setForm] = useState({ naam: "", email: "", tel: "", org: "", type: "", liters: "", datum: "", bericht: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<Record<string, boolean>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErr: Record<string, boolean> = {};
    if (!form.naam) newErr.naam = true;
    if (!form.email) newErr.email = true;
    if (!form.bericht) newErr.bericht = true;
    if (Object.keys(newErr).length) { setErr(newErr); return; }
    setErr({});
    setSent(true);
  }

  return (
    <>
      <section className="page-hero page-hero--sage">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 48, alignItems: "center", paddingBlock: "clamp(56px,9vw,120px) clamp(40px,6vw,72px)" }}>
            <div>
              <div className="eyebrow-row">
                <span className="kicker" style={{ color: "var(--muted-on-dark)" }}>Maatwerk</span>
                <span className="ln" style={{ background: "rgba(255,255,255,.2)" }} />
              </div>
              <h1 className="display" style={{ fontSize: "clamp(60px,12vw,190px)", lineHeight: .9, letterSpacing: "-.02em", textTransform: "uppercase", color: "var(--cream-on-dark)" }}>
                Jouw<br /><b style={{ color: "var(--accent)" }}>eigen</b><br />bier
              </h1>
              <p style={{ color: "var(--muted-on-dark)", maxWidth: "48ch", marginTop: 26, fontSize: "clamp(17px,1.8vw,21px)" }}>
                Wij brouwen het bier dat jij in gedachten hebt. Voor je bedrijf, je bruiloft of gewoon omdat je het kan.
              </p>
            </div>
            <div className="reveal">
              <div className="ph ph--sage" style={{ aspectRatio: "1/1.2", borderRadius: 24 }}>
                <span className="ph__label">Eigen label</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="wrap">
          <div className="eyebrow-row reveal"><span className="kicker">Het proces</span><span className="ln" /></div>
          <h2 className="h-section reveal" style={{ marginBottom: 56 }}>Hoe het <b>werkt</b></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: 20 }}>
            {stappen.map((s) => (
              <div key={s.nr} className="reveal" style={{ background: "var(--paper-2)", borderRadius: 18, padding: 28 }}>
                <span style={{ display: "block", color: "var(--accent)", marginBottom: 12 }}>{s.icon}</span>
                <span style={{ display: "block", fontFamily: "var(--display)", fontWeight: 800, fontSize: 13, letterSpacing: ".12em", color: "var(--accent)", marginTop: 4, textTransform: "uppercase" }}>{s.nr}</span>
                <h3 style={{ fontWeight: 800, fontSize: 20, marginTop: 6 }}>{s.titel}</h3>
                <p style={{ marginTop: 10, color: "var(--ink-soft)", fontSize: 15 }}>{s.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="wrap">
          <div className="eyebrow-row reveal"><span className="kicker">Voor wie</span><span className="ln" /></div>
          <h2 className="h-section reveal" style={{ marginBottom: 48 }}>Voor elke <b>gelegenheid</b></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: 20 }}>
            {doelgroepen.map((d) => (
              <div key={d.titel} className="reveal" style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 18, padding: 30 }}>
                <span style={{ display: "block", marginBottom: 16, color: "var(--accent)" }}>{d.icon}</span>
                <h3 style={{ fontWeight: 800, fontSize: 22 }}>{d.titel}</h3>
                <p style={{ marginTop: 10, color: "var(--ink-soft)", fontSize: 15 }}>{d.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-forest">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <div className="eyebrow-row reveal">
            <span className="kicker" style={{ color: "var(--muted-on-dark)" }}>Neem contact op</span>
            <span className="ln" style={{ background: "rgba(255,255,255,.2)" }} />
          </div>
          <h2 className="h-section reveal" style={{ color: "var(--cream-on-dark)", marginBottom: 40 }}>Zet de <b>eerste stap</b></h2>
          {sent ? (
            <div className="reveal" style={{ background: "rgba(255,255,255,.08)", borderRadius: 18, padding: 40, textAlign: "center", color: "var(--cream-on-dark)" }}>
              <Beer size={48} style={{ margin: "0 auto 16px", color: "var(--accent)" }} />
              <h3 style={{ fontWeight: 800, fontSize: 24 }}>Gelukt! We nemen snel contact op.</h3>
              <p style={{ color: "var(--muted-on-dark)", marginTop: 10 }}>Gemiddeld reageren we binnen één werkdag.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
              <div className="frow c2">
                <div className="field">
                  <label>Naam <span className="opt">(verplicht)</span></label>
                  <input value={form.naam} onChange={e => setForm(f => ({ ...f, naam: e.target.value }))} className={err.naam ? "err" : ""} style={{ background: "rgba(255,255,255,.06)", borderColor: err.naam ? "var(--accent)" : "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }} placeholder="Je naam" />
                  {err.naam && <span className="msg">Verplicht veld</span>}
                </div>
                <div className="field">
                  <label>E-mail <span className="opt">(verplicht)</span></label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={err.email ? "err" : ""} style={{ background: "rgba(255,255,255,.06)", borderColor: err.email ? "var(--accent)" : "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }} placeholder="je@mail.nl" />
                  {err.email && <span className="msg">Verplicht veld</span>}
                </div>
              </div>
              <div className="frow c2">
                <div className="field">
                  <label>Telefoon <span className="opt">(optioneel)</span></label>
                  <input value={form.tel} onChange={e => setForm(f => ({ ...f, tel: e.target.value }))} style={{ background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }} placeholder="+31 6 …" />
                </div>
                <div className="field">
                  <label>Organisatie <span className="opt">(optioneel)</span></label>
                  <input value={form.org} onChange={e => setForm(f => ({ ...f, org: e.target.value }))} style={{ background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }} placeholder="Bedrijf of organisatie" />
                </div>
              </div>
              <div className="frow c2">
                <div className="field">
                  <label>Type gelegenheid</label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={{ background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }}>
                    <option value="">Selecteer...</option>
                    <option>Bedrijfsevent</option><option>Bruiloft</option><option>Verjaardag / jubileum</option><option>Anders</option>
                  </select>
                </div>
                <div className="field">
                  <label>Gewenst aantal liters</label>
                  <select value={form.liters} onChange={e => setForm(f => ({ ...f, liters: e.target.value }))} style={{ background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }}>
                    <option value="">Selecteer...</option>
                    <option>100 liter (± 270 flesjes)</option><option>200 liter (± 540 flesjes)</option><option>300 liter (± 810 flesjes)</option><option>Meer dan 300 liter</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Gewenste leverdatum <span className="opt">(optioneel)</span></label>
                <input type="date" value={form.datum} onChange={e => setForm(f => ({ ...f, datum: e.target.value }))} style={{ background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }} />
              </div>
              <div className="field">
                <label>Jouw verhaal <span className="opt">(verplicht)</span></label>
                <textarea value={form.bericht} onChange={e => setForm(f => ({ ...f, bericht: e.target.value }))} className={err.bericht ? "err" : ""} style={{ background: "rgba(255,255,255,.06)", borderColor: err.bericht ? "var(--accent)" : "rgba(255,255,255,.18)", color: "var(--cream-on-dark)" }} placeholder="Vertel ons over je event, de smaak die je zoekt, het label dat je in gedachten hebt…" rows={5} />
                {err.bericht && <span className="msg">Verplicht veld</span>}
              </div>
              <button type="submit" className="btn btn--lg" style={{ justifySelf: "start" }}>
                Verstuur aanvraag <span className="arr">→</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
