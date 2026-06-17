"use client";

import { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Landmark, CreditCard, CircleDot, FileText, Check } from "lucide-react";
import { CartContext } from "../providers/CartProvider";
import { getCatalogMap, fmt } from "../data/catalog";

type Step = 1 | 2 | 3;

const SHIPPING_FREE_THRESHOLD = 50;
const SHIPPING_COST = 4.95;

const shippingOptions = [
  { id: "post", label: "PostNL Standaard", desc: "Bezorging binnen 2-3 werkdagen", prijs: 0, pill: "" },
  { id: "dhl", label: "DHL Express", desc: "Volgende werkdag voor 12:00", prijs: 3.95, pill: "Snel" },
  { id: "pickup", label: "Afhalen bij brouwerij", desc: "Oss — ma t/m vr 10:00–17:00", prijs: -4.95, pill: "Gratis" },
];

const payOptions = [
  { id: "ideal", label: "iDEAL", icon: <Landmark size={20} /> },
  { id: "card", label: "Creditcard", icon: <CreditCard size={20} /> },
  { id: "bancontact", label: "Bancontact", icon: <CircleDot size={20} /> },
  { id: "invoice", label: "Op rekening (zakelijk)", icon: <FileText size={20} /> },
];

export default function Afrekenen() {
  const router = useRouter();
  const ctx = useContext(CartContext) as any;
  const [step, setStep] = useState<Step>(1);

  // Gegevens
  const [form, setForm] = useState({ voornaam: "", achternaam: "", email: "", tel: "", straat: "", nr: "", postcode: "", plaats: "" });
  const [formErr, setFormErr] = useState<Record<string, boolean>>({});

  // Verzending
  const [ship, setShip] = useState("post");

  // Betaling
  const [pay, setPay] = useState("ideal");
  const [bank, setBank] = useState("");

  const map = getCatalogMap();
  const items: { key: string; qty: number; price: number; title: string }[] = (ctx?.cart?.items ?? []).map((i: { key: string; qty: number }) => {
    const p = map[i.key];
    return p ? { ...i, price: p.price, title: p.title } : null;
  }).filter(Boolean);

  const subtotal = items.reduce((s: number, i: { price: number; qty: number }) => s + i.price * i.qty, 0);
  const bottles = items.reduce((s: number, i: { qty: number }) => s + i.qty, 0);
  const emballage = bottles * 0.25;
  const baseShipping = subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : SHIPPING_COST;
  const selectedShip = shippingOptions.find(s => s.id === ship)!;
  const shippingExtra = selectedShip.prijs;
  const shipping = Math.max(0, baseShipping + shippingExtra);
  const total = subtotal + emballage + shipping;

  function validateStep1() {
    const err: Record<string, boolean> = {};
    ["voornaam","achternaam","email","straat","nr","postcode","plaats"].forEach(k => {
      if (!form[k as keyof typeof form]) err[k] = true;
    });
    setFormErr(err);
    return Object.keys(err).length === 0;
  }

  function placeOrder() {
    const order = {
      id: `MF-${Date.now().toString(36).toUpperCase()}`,
      datum: new Date().toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" }),
      items,
      subtotal, emballage, shipping, total,
      adres: form,
      verzending: selectedShip.label,
      betaling: payOptions.find(p => p.id === pay)?.label,
    };
    localStorage.setItem("muifel-last-order", JSON.stringify(order));
    ctx?.clearCart?.();
    router.push("/bestelling-geplaatst");
  }

  const stepLabels = ["Gegevens", "Verzending", "Betaling"];

  return (
    <section className="section bg-paper">
      <div className="wrap" style={{ maxWidth: 1100 }}>
        <div style={{ display: "flex", gap: 40, alignItems: "start" }}>
          {/* Main */}
          <div style={{ flex: 1 }}>
            {/* Step indicator */}
            <div style={{ display: "flex", gap: 0, marginBottom: 36, borderBottom: "1px solid var(--line)", paddingBottom: 24 }}>
              {stepLabels.map((l, i) => {
                const n = (i + 1) as Step;
                const done = step > n;
                const active = step === n;
                return (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14, background: done ? "var(--accent)" : active ? "var(--ink)" : "var(--paper-2)", color: done || active ? "#fff" : "var(--ink-soft)", border: done || active ? "none" : "1.5px solid var(--line)", transition: "all .3s" }}>
                        {done ? <Check size={14} /> : n}
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 14, color: active ? "var(--ink)" : "var(--ink-soft)" }}>{l}</span>
                    </div>
                    {i < 2 && <div style={{ width: 40, height: 1, background: "var(--line)", margin: "0 8px" }} />}
                  </div>
                );
              })}
            </div>

            {/* Step 1: Gegevens */}
            {step === 1 && (
              <div>
                <h2 style={{ fontWeight: 800, fontSize: 24, marginBottom: 24 }}>Jouw gegevens</h2>
                <div className="frow c2">
                  <div className="field"><label>Voornaam</label><input value={form.voornaam} onChange={e => setForm(f => ({...f, voornaam: e.target.value}))} className={formErr.voornaam ? "err" : ""} placeholder="Jan" /></div>
                  <div className="field"><label>Achternaam</label><input value={form.achternaam} onChange={e => setForm(f => ({...f, achternaam: e.target.value}))} className={formErr.achternaam ? "err" : ""} placeholder="de Brouwer" /></div>
                </div>
                <div className="frow c2">
                  <div className="field"><label>E-mailadres</label><input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className={formErr.email ? "err" : ""} placeholder="je@mail.nl" /></div>
                  <div className="field"><label>Telefoon <span className="opt">(optioneel)</span></label><input value={form.tel} onChange={e => setForm(f => ({...f, tel: e.target.value}))} placeholder="+31 6 …" /></div>
                </div>
                <h3 style={{ fontWeight: 800, fontSize: 18, margin: "24px 0 16px" }}>Bezorgadres</h3>
                <div className="frow hn">
                  <div className="field"><label>Straat</label><input value={form.straat} onChange={e => setForm(f => ({...f, straat: e.target.value}))} className={formErr.straat ? "err" : ""} placeholder="Straatnaam" /></div>
                  <div className="field"><label>Nr.</label><input value={form.nr} onChange={e => setForm(f => ({...f, nr: e.target.value}))} className={formErr.nr ? "err" : ""} placeholder="10" /></div>
                  <div className="field"><label>Toev.</label><input placeholder="A" /></div>
                </div>
                <div className="frow pc">
                  <div className="field"><label>Postcode</label><input value={form.postcode} onChange={e => setForm(f => ({...f, postcode: e.target.value}))} className={formErr.postcode ? "err" : ""} placeholder="5341 AB" /></div>
                  <div className="field"><label>Plaats</label><input value={form.plaats} onChange={e => setForm(f => ({...f, plaats: e.target.value}))} className={formErr.plaats ? "err" : ""} placeholder="Oss" /></div>
                </div>
                <button onClick={() => validateStep1() && setStep(2)} className="btn btn--lg" style={{ marginTop: 24 }}>
                  Doorgaan naar verzending <span className="arr">→</span>
                </button>
              </div>
            )}

            {/* Step 2: Verzending */}
            {step === 2 && (
              <div>
                <h2 style={{ fontWeight: 800, fontSize: 24, marginBottom: 24 }}>Verzendmethode</h2>
                <div style={{ display: "grid", gap: 12 }}>
                  {shippingOptions.map(o => (
                    <label key={o.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: 20, border: `2px solid ${ship === o.id ? "var(--accent)" : "var(--line)"}`, borderRadius: 14, cursor: "pointer", transition: "border-color .2s" }}>
                      <input type="radio" name="ship" value={o.id} checked={ship === o.id} onChange={() => setShip(o.id)} style={{ accentColor: "var(--accent)", width: 18, height: 18, flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <span style={{ fontWeight: 800, fontSize: 16 }}>{o.label}</span>
                        {o.pill && <span style={{ marginLeft: 10, background: "var(--accent)", color: "var(--accent-ink)", borderRadius: 100, padding: "3px 10px", fontSize: 11, fontWeight: 800, letterSpacing: ".06em" }}>{o.pill}</span>}
                        <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 3 }}>{o.desc}</p>
                      </div>
                      <span style={{ fontWeight: 800, fontSize: 16 }}>{o.prijs > 0 ? `+${fmt(o.prijs)}` : o.prijs === 0 ? "Inbegrepen" : "Gratis"}</span>
                    </label>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 14, marginTop: 28, flexWrap: "wrap" }}>
                  <button onClick={() => setStep(1)} className="btn btn--ghost" style={{ color: "var(--ink)" }}>← Terug</button>
                  <button onClick={() => setStep(3)} className="btn btn--lg">Doorgaan naar betaling <span className="arr">→</span></button>
                </div>
              </div>
            )}

            {/* Step 3: Betaling */}
            {step === 3 && (
              <div>
                <h2 style={{ fontWeight: 800, fontSize: 24, marginBottom: 24 }}>Betaalmethode</h2>
                <div style={{ display: "grid", gap: 10 }}>
                  {payOptions.map(o => (
                    <label key={o.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: 18, border: `2px solid ${pay === o.id ? "var(--accent)" : "var(--line)"}`, borderRadius: 14, cursor: "pointer", transition: "border-color .2s" }}>
                      <input type="radio" name="pay" value={o.id} checked={pay === o.id} onChange={() => setPay(o.id)} style={{ accentColor: "var(--accent)", width: 18, height: 18 }} />
                      <span style={{ fontSize: 22 }}>{o.icon}</span>
                      <span style={{ fontWeight: 700, fontSize: 16 }}>{o.label}</span>
                    </label>
                  ))}
                </div>
                {pay === "ideal" && (
                  <div className="field" style={{ marginTop: 16 }}>
                    <label>Kies je bank</label>
                    <select value={bank} onChange={e => setBank(e.target.value)}>
                      <option value="">Selecteer bank…</option>
                      {["ABN AMRO","ING","Rabobank","SNS Bank","ASN Bank","Bunq","Knab","Triodos"].map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                )}
                <p style={{ fontSize: 13, color: "var(--ink-soft)", margin: "20px 0" }}>
                  Door je bestelling te plaatsen ga je akkoord met onze{" "}
                  <Link href="#" style={{ textDecoration: "underline" }}>algemene voorwaarden</Link> en{" "}
                  <Link href="#" style={{ textDecoration: "underline" }}>privacybeleid</Link>.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <button onClick={() => setStep(2)} className="btn btn--ghost" style={{ color: "var(--ink)" }}>← Terug</button>
                  <button onClick={placeOrder} className="btn btn--lg">
                    Bestelling plaatsen · {fmt(total)} <span className="arr">→</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div style={{ width: 340, flexShrink: 0, background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 18, padding: 24, position: "sticky", top: 100 }}>
            <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 18 }}>Jouw bestelling</h3>
            {items.length === 0 ? (
              <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>Geen producten. <Link href="/winkelmandje" style={{ color: "var(--accent)" }}>Ga naar mandje</Link></p>
            ) : (
              <>
                {items.map((i: { key: string; qty: number; price: number; title: string }) => (
                  <div key={i.key} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                    <span>{i.title} <span style={{ color: "var(--ink-soft)" }}>×{i.qty}</span></span>
                    <span style={{ fontWeight: 700 }}>{fmt(i.price * i.qty)}</span>
                  </div>
                ))}
                <div style={{ display: "grid", gap: 8, marginTop: 16, fontSize: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Subtotaal</span><span style={{ fontWeight: 700 }}>{fmt(subtotal)}</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Emballage</span><span style={{ fontWeight: 700 }}>{fmt(emballage)}</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Verzending</span><span style={{ fontWeight: 700 }}>{shipping === 0 ? "Gratis" : fmt(shipping)}</span></div>
                  <hr className="rule" />
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18 }}><span>Totaal</span><span>{fmt(total)}</span></div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
