"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog, fmt, getCatalogMap } from "../../data/catalog";
import AddToCartButton from "../../components/AddToCartButton";

const toneColors: Record<string, string> = {
  sage: "var(--sage)",
  dark: "var(--forest)",
  glass: "var(--paper-2)",
};

export default function ProductPage({ params }: { params: Promise<{ key: string }> }) {
  const resolvedParams = use(params);
  const map = getCatalogMap();
  const product = map[decodeURIComponent(resolvedParams.key)];
  if (!product) notFound();

  const [qty, setQty] = useState(1);

  const related = catalog.filter(p => p.cat === product.cat && p.key !== product.key).slice(0, 4);

  return (
    <>
      <section className="section bg-paper">
        <div className="wrap">
          {/* Breadcrumb */}
          <nav style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 32, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <Link href="/webshop" style={{ fontWeight: 700 }}>Webshop</Link>
            <span>›</span>
            <span style={{ color: "var(--ink-soft)" }}>{product.type}</span>
            <span>›</span>
            <span style={{ color: "var(--ink)" }}>{product.title}</span>
          </nav>

          {/* Main */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "clamp(28px,5vw,72px)", alignItems: "start" }}>
            {/* Image */}
            <div className="reveal" style={{ background: toneColors[product.tone], borderRadius: 24, aspectRatio: "3/4", display: "grid", placeItems: "center", position: "relative" }}>
              <div className="ph ph-bottle" style={{ width: "55%", background: "rgba(255,255,255,.07)" }} />
              {product.badge && <span className="badge" style={{ top: 20, left: 20 }}>{product.badge}</span>}
            </div>

            {/* Info */}
            <div>
              <span style={{ display: "block", fontSize: 12, letterSpacing: ".16em", textTransform: "uppercase", fontWeight: 700, color: "var(--ink-soft)", marginBottom: 8 }}>{product.type}</span>
              <h1 style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(36px,5vw,64px)", lineHeight: 1, letterSpacing: "-.02em" }}>{product.title}</h1>
              <p style={{ marginTop: 20, fontSize: 17, color: "var(--ink-soft)", lineHeight: 1.65 }}>{product.blurb}</p>

              {/* Specs */}
              <div className="spec-grid" style={{ marginTop: 28 }}>
                <div><span className="k">Alcohol</span><span className="v">{product.abv}%</span></div>
                <div><span className="k">Inhoud</span><span className="v">33 cl</span></div>
                <div><span className="k">Type</span><span className="v" style={{ fontSize: 17, fontWeight: 700 }}>{product.type}</span></div>
                <div><span className="k">Emballage</span><span className="v" style={{ fontSize: 17, fontWeight: 700 }}>€0,25</span></div>
              </div>

              {/* Price & Qty */}
              <div style={{ marginTop: 32 }}>
                <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 42 }}>{fmt(product.price)}</span>
                <span style={{ fontSize: 13, color: "var(--ink-soft)", marginLeft: 8 }}>per fles excl. statiegeld</span>
              </div>

              <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 22, flexWrap: "wrap" }}>
                {/* Qty stepper */}
                <div style={{ display: "flex", alignItems: "center", gap: 0, border: "1.5px solid var(--line)", borderRadius: 100, overflow: "hidden" }}>
                  <button onClick={() => setQty(q => Math.max(1, q-1))} style={{ width: 44, height: 44, display: "grid", placeItems: "center", fontSize: 20, fontWeight: 700, transition: "background .15s" }}>−</button>
                  <span style={{ width: 44, textAlign: "center", fontWeight: 800, fontSize: 17 }}>{qty}</span>
                  <button onClick={() => setQty(q => q+1)} style={{ width: 44, height: 44, display: "grid", placeItems: "center", fontSize: 20, fontWeight: 700, transition: "background .15s" }}>+</button>
                </div>
                <AddToCartButton productKey={product.key} title={product.title} qty={qty} large />
              </div>

              <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 14 }}>
                ✓ Gratis verzending vanaf €50 &nbsp;·&nbsp; ✓ Besteld voor 16:00 = morgen in huis
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section bg-paper-2">
          <div className="wrap">
            <div className="eyebrow-row reveal">
              <span className="kicker">Misschien ook leuk</span>
              <span className="ln" />
            </div>
            <div className="shop-grid">
              {related.map(p => (
                <div key={p.key} className="card reveal">
                  <Link href={`/product/${encodeURIComponent(p.key)}`}>
                    <div className="card__media frame" style={{ background: toneColors[p.tone] }}>
                      <div className="ph ph-bottle" style={{ background: "rgba(255,255,255,.06)" }} />
                    </div>
                  </Link>
                  <span className="card__type">{p.type}</span>
                  <Link href={`/product/${encodeURIComponent(p.key)}`}><h3>{p.title}</h3></Link>
                  <div className="card__foot">
                    <span className="card__price">{fmt(p.price)}</span>
                    <AddToCartButton productKey={p.key} title={p.title} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
