"use client";

import { useState, useContext } from "react";
import Link from "next/link";
import { ShoppingCart, Tag, Check, Minus, Plus, Trash2 } from "lucide-react";
import { CartContext } from "../providers/CartProvider";
import { getCatalogMap, fmt } from "../data/catalog";

const SHIPPING_FREE_THRESHOLD = 50;
const SHIPPING_COST = 4.95;
const EMBALLAGE_PER_BOTTLE = 0.25;

export default function Winkelmandje() {
  const ctx = useContext(CartContext);
  const [promo, setPromo] = useState("");
  const [promoErr, setPromoErr] = useState("");
  const [promoOk, setPromoOk] = useState(false);

  if (!ctx) return null;
  const { cart, removeItem, updateQty } = ctx as any;
  const map = getCatalogMap();

  const items: { key: string; qty: number; price: number; title: string; type: string }[] = (cart?.items ?? []).map((item: { key: string; qty: number }) => {
    const p = map[item.key];
    return p ? { ...item, price: p.price, title: p.title, type: p.type } : null;
  }).filter(Boolean);

  const subtotal = items.reduce((s: number, i: { price: number; qty: number }) => s + i.price * i.qty, 0);
  const bottles = items.reduce((s: number, i: { qty: number }) => s + i.qty, 0);
  const emballage = bottles * EMBALLAGE_PER_BOTTLE;
  const shipping = subtotal >= SHIPPING_FREE_THRESHOLD || items.length === 0 ? 0 : SHIPPING_COST;
  const discount = promoOk ? subtotal * 0.1 : 0;
  const total = subtotal + emballage + shipping - discount;
  const freeProgress = Math.min(100, (subtotal / SHIPPING_FREE_THRESHOLD) * 100);
  const toFree = Math.max(0, SHIPPING_FREE_THRESHOLD - subtotal);

  function handlePromo() {
    if (promo.toUpperCase() === "MUIFEL10") { setPromoOk(true); setPromoErr(""); }
    else { setPromoErr("Ongeldige code. Probeer MUIFEL10."); setPromoOk(false); }
  }

  if (items.length === 0) {
    return (
      <section className="section bg-paper" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <ShoppingCart size={56} style={{ margin: "0 auto 16px", color: "var(--ink-soft)" }} />
          <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(32px,5vw,60px)", marginTop: 8 }}>Je mandje is leeg</h1>
          <p style={{ color: "var(--ink-soft)", marginTop: 12 }}>Ga naar de webshop en voeg wat lekkers toe.</p>
          <Link href="/webshop" className="btn btn--lg" style={{ marginTop: 28, display: "inline-flex" }}>Naar de webshop <span className="arr">→</span></Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section bg-paper">
      <div className="wrap">
        <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(40px,6vw,80px)", lineHeight: 1, letterSpacing: "-.02em", marginBottom: 40 }}>
          Winkel<b>mandje</b>
        </h1>

        {toFree > 0 && (
          <div style={{ background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 14, padding: "16px 22px", marginBottom: 28 }}>
            <p style={{ fontSize: 14, fontWeight: 700 }}>Nog <strong style={{ color: "var(--accent)" }}>{fmt(toFree)}</strong> tot gratis verzending!</p>
            <div style={{ height: 6, background: "var(--paper-3)", borderRadius: 100, marginTop: 10, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${freeProgress}%`, background: "var(--accent)", borderRadius: 100, transition: "width .4s ease" }} />
            </div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 32, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 14 }}>
            {items.map((item: { key: string; qty: number; price: number; title: string; type: string }) => (
              <div key={item.key} style={{ display: "grid", gridTemplateColumns: "72px 1fr auto", gap: 18, padding: 20, background: "var(--paper-2)", borderRadius: 16, border: "1px solid var(--line)", alignItems: "center" }}>
                <div className="ph" style={{ aspectRatio: "1/1.4", borderRadius: 10 }} />
                <div>
                  <span style={{ fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 700, color: "var(--ink-soft)" }}>{item.type}</span>
                  <h3 style={{ fontWeight: 800, fontSize: 17, marginTop: 2 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>{fmt(item.price)} per stuk</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 0, border: "1.5px solid var(--line)", borderRadius: 100, overflow: "hidden", width: "fit-content", marginTop: 12, background: "var(--paper)" }}>
                    <button onClick={() => updateQty?.(item.key, item.qty - 1)} style={{ width: 36, height: 36, display: "grid", placeItems: "center" }}><Minus size={14} /></button>
                    <span style={{ width: 36, textAlign: "center", fontWeight: 800, fontSize: 16 }}>{item.qty}</span>
                    <button onClick={() => updateQty?.(item.key, item.qty + 1)} style={{ width: 36, height: 36, display: "grid", placeItems: "center" }}><Plus size={14} /></button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 22, display: "block" }}>{fmt(item.price * item.qty)}</span>
                  <button onClick={() => removeItem?.(item.key)} style={{ marginTop: 10, color: "var(--ink-soft)", display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, cursor: "pointer" }}>
                    <Trash2 size={13} /> Verwijder
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 18, padding: 24, position: "sticky", top: 100 }}>
            <h2 style={{ fontWeight: 800, fontSize: 19, marginBottom: 20 }}>Overzicht</h2>
            <div style={{ display: "grid", gap: 12, fontSize: 15 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Subtotaal</span><span style={{ fontWeight: 700 }}>{fmt(subtotal)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Emballage ({bottles}×)</span><span style={{ fontWeight: 700 }}>{fmt(emballage)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Verzending</span><span style={{ fontWeight: 700 }}>{shipping === 0 ? "Gratis" : fmt(shipping)}</span></div>
              {promoOk && <div style={{ display: "flex", justifyContent: "space-between", color: "var(--accent)" }}><span>Korting (10%)</span><span style={{ fontWeight: 700 }}>−{fmt(discount)}</span></div>}
              <hr className="rule" />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 19 }}><span>Totaal</span><span>{fmt(total)}</span></div>
            </div>

            {!promoOk && (
              <div style={{ marginTop: 20 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ flex: 1, position: "relative" }}>
                    <Tag size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--ink-soft)" }} />
                    <input value={promo} onChange={e => setPromo(e.target.value)} placeholder="Kortingscode" style={{ width: "100%", border: "1.5px solid var(--line)", borderRadius: 10, padding: "10px 14px 10px 32px", fontSize: 14, fontFamily: "var(--body)" }} />
                  </div>
                  <button onClick={handlePromo} className="btn btn--sm">OK</button>
                </div>
                {promoErr && <p style={{ fontSize: 12, color: "var(--accent)", marginTop: 6 }}>{promoErr}</p>}
              </div>
            )}
            {promoOk && (
              <p style={{ fontSize: 13, color: "var(--accent)", marginTop: 12, fontWeight: 700, display: "flex", gap: 6, alignItems: "center" }}>
                <Check size={14} /> Kortingscode toegepast
              </p>
            )}

            <Link href="/afrekenen" className="btn btn--lg" style={{ width: "100%", marginTop: 22, justifyContent: "center" }}>
              Afrekenen <span className="arr">→</span>
            </Link>
            <Link href="/webshop" style={{ display: "block", textAlign: "center", fontSize: 13, color: "var(--ink-soft)", marginTop: 14 }}>← Verder winkelen</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
