"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle, Package, Truck, PartyPopper, CircleDot } from "lucide-react";
import { fmt } from "../data/catalog";

type Order = {
  id: string;
  datum: string;
  items: { key: string; qty: number; price: number; title: string }[];
  subtotal: number;
  emballage: number;
  shipping: number;
  total: number;
  adres: { voornaam: string; achternaam: string; email: string; straat: string; nr: string; postcode: string; plaats: string };
  verzending: string;
  betaling: string;
};

const timeline = [
  { icon: <CheckCircle size={24} />, label: "Bestelling bevestigd", desc: "Je ontvangt een bevestigingsmail" },
  { icon: <Package size={24} />, label: "In behandeling", desc: "We verwerken je bestelling" },
  { icon: <Truck size={24} />, label: "Onderweg", desc: "Je bestelling is op weg" },
  { icon: <PartyPopper size={24} />, label: "Bezorgd", desc: "Geniet van je Muifel!" },
];

export default function BestellingGeplaatst() {
  const [order, setOrder] = useState<Order | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("muifel-last-order");
    if (stored) setOrder(JSON.parse(stored));
    setChecked(true);
  }, []);

  if (!checked) return null;

  if (!order) {
    return (
      <section className="section bg-paper" style={{ minHeight: "60vh", display: "grid", placeItems: "center", textAlign: "center" }}>
        <div>
          <CircleDot size={56} style={{ margin: "0 auto 16px", color: "var(--ink-soft)" }} />
          <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(28px,5vw,56px)", marginTop: 8 }}>Geen bestelling gevonden</h1>
          <Link href="/webshop" className="btn btn--lg" style={{ marginTop: 24, display: "inline-flex" }}>Naar webshop</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section style={{ background: "var(--accent)", color: "var(--accent-ink)", padding: "clamp(48px,7vw,96px) 0", textAlign: "center" }}>
        <div className="wrap" style={{ maxWidth: 700 }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,.2)", display: "grid", placeItems: "center", margin: "0 auto 24px" }}>
            <CheckCircle size={40} />
          </div>
          <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(36px,6vw,82px)", lineHeight: 1, letterSpacing: "-.02em" }}>
            Bestelling geplaatst!
          </h1>
          <p style={{ fontSize: 18, opacity: .9, marginTop: 18, maxWidth: "48ch", margin: "18px auto 0" }}>
            Bedankt voor je bestelling bij Muifelbrouwerij! We gaan er meteen mee aan de slag.
          </p>
          <p style={{ marginTop: 14, fontWeight: 700, fontSize: 15 }}>Bestelnummer: {order.id}</p>
          <p style={{ opacity: .85, fontSize: 14, marginTop: 4 }}>Een bevestiging is verzonden naar <strong>{order.adres.email}</strong></p>
        </div>
      </section>

      <section className="section--tight bg-paper">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
            {timeline.map((t, i) => (
              <div key={t.label} style={{ textAlign: "center", padding: "20px 12px", borderRadius: 14, background: i === 0 ? "var(--paper-2)" : "var(--paper)", border: "1px solid var(--line)" }}>
                <span style={{ display: "grid", placeItems: "center", margin: "0 auto 10px", color: i === 0 ? "var(--accent)" : "var(--ink-soft)" }}>{t.icon}</span>
                <p style={{ fontWeight: 800, fontSize: 14 }}>{t.label}</p>
                <p style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{t.desc}</p>
                {i === 0 && <span style={{ display: "inline-block", background: "var(--accent)", color: "var(--accent-ink)", borderRadius: 100, padding: "3px 10px", fontSize: 10, fontWeight: 800, marginTop: 8, letterSpacing: ".06em" }}>NU</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>
            <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 18, padding: 28 }}>
              <h2 style={{ fontWeight: 800, fontSize: 20, marginBottom: 18 }}>Bestelde producten</h2>
              {order.items.map(i => (
                <div key={i.key} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--line)", fontSize: 15 }}>
                  <span>{i.title} <span style={{ color: "var(--ink-soft)" }}>×{i.qty}</span></span>
                  <span style={{ fontWeight: 700 }}>{fmt(i.price * i.qty)}</span>
                </div>
              ))}
              <div style={{ marginTop: 16, display: "grid", gap: 8, fontSize: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span>Subtotaal</span><span style={{ fontWeight: 700 }}>{fmt(order.subtotal)}</span></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span>Emballage</span><span style={{ fontWeight: 700 }}>{fmt(order.emballage)}</span></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span>Verzending</span><span style={{ fontWeight: 700 }}>{order.shipping === 0 ? "Gratis" : fmt(order.shipping)}</span></div>
                <hr className="rule" />
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18 }}><span>Totaal betaald</span><span>{fmt(order.total)}</span></div>
              </div>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 14, padding: 22 }}>
                <h3 style={{ fontWeight: 800, fontSize: 15, marginBottom: 10, display: "flex", gap: 8, alignItems: "center" }}>
                  <MapPinIcon /> Bezorgadres
                </h3>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.6 }}>
                  {order.adres.voornaam} {order.adres.achternaam}<br />
                  {order.adres.straat} {order.adres.nr}<br />
                  {order.adres.postcode} {order.adres.plaats}
                </p>
              </div>
              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 14, padding: 22 }}>
                <h3 style={{ fontWeight: 800, fontSize: 15, marginBottom: 10 }}>Verzending & betaling</h3>
                <p style={{ fontSize: 14, color: "var(--ink-soft)" }}>Verzending: {order.verzending}</p>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 4 }}>Betaling: {order.betaling}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Link href="/webshop" className="btn" style={{ justifyContent: "center" }}>Nog meer bestellen <span className="arr">→</span></Link>
                <Link href="/mijn-account" className="btn btn--line" style={{ justifyContent: "center" }}>Mijn account</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
