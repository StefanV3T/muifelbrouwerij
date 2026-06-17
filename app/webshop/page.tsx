"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { catalog, fmt } from "../data/catalog";
import AddToCartButton from "../components/AddToCartButton";

const CATEGORIES = [
  { key: "all", label: "Alles" },
  { key: "blonde", label: "Blonde" },
  { key: "tripel", label: "Tripel" },
  { key: "ipa", label: "IPA" },
  { key: "stout", label: "Stout" },
  { key: "saison", label: "Saison" },
  { key: "rye", label: "Rye" },
  { key: "pack", label: "Pakketten" },
];

const SORT = [
  { key: "default", label: "Standaard" },
  { key: "price-asc", label: "Prijs ↑" },
  { key: "price-desc", label: "Prijs ↓" },
  { key: "abv-desc", label: "Sterkste eerst" },
];

const toneColors: Record<string, string> = {
  sage: "var(--sage)",
  dark: "var(--forest)",
  glass: "var(--paper-2)",
};

export default function Webshop() {
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");

  const products = useMemo(() => {
    let list = [...catalog];
    if (cat !== "all") list = list.filter(p => p.cat === cat);
    if (search) list = list.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.type.toLowerCase().includes(search.toLowerCase()));
    if (sort === "price-asc")  list.sort((a,b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a,b) => b.price - a.price);
    if (sort === "abv-desc")   list.sort((a,b) => parseFloat(String(b.abv)) - parseFloat(String(a.abv)));
    return list;
  }, [cat, sort, search]);

  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--forest">
        <div className="wrap page-hero__inner">
          <div className="eyebrow-row">
            <span className="kicker" style={{ color: "var(--muted-on-dark)" }}>Webshop</span>
            <span className="ln" />
          </div>
          <h1 className="display">
            Ons <b>bier</b>
          </h1>
          <p className="lead">
            Ambachtelijk speciaalbier, direct van de brouwerij. Bestel je favorieten of ontdek iets nieuws.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ background: "var(--paper-2)", borderBottom: "1px solid var(--line)", padding: "18px 0", position: "sticky", top: 60, zIndex: 40 }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CATEGORIES.map(c => (
              <button key={c.key} onClick={() => setCat(c.key)}
                className={cat === c.key ? "btn btn--sm" : "btn btn--sm btn--line"}
                style={cat !== c.key ? { background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1.5px var(--line)" } : {}}>
                {c.label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Zoeken…" style={{ border: "1.5px solid var(--line)", borderRadius: 100, padding: "8px 16px", fontSize: 14, fontFamily: "var(--body)", background: "var(--paper)" }} />
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ border: "1.5px solid var(--line)", borderRadius: 100, padding: "8px 16px", fontSize: 14, fontFamily: "var(--body)", background: "var(--paper)", cursor: "pointer" }}>
              {SORT.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section bg-paper">
        <div className="wrap">
          {products.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--ink-soft)" }}>
              <p style={{ fontSize: 48 }}>🔍</p>
              <p style={{ fontWeight: 700, fontSize: 20, marginTop: 16 }}>Geen bieren gevonden</p>
              <button onClick={() => { setCat("all"); setSearch(""); }} className="btn" style={{ marginTop: 20 }}>Alles tonen</button>
            </div>
          ) : (
            <div className="shop-grid">
              {products.map(p => (
                <div key={p.key} className="card">
                  <Link href={`/product/${encodeURIComponent(p.key)}`}>
                    <div className="card__media frame" style={{ background: toneColors[p.tone] }}>
                      <div className="ph ph-bottle" style={{ background: "rgba(255,255,255,.06)" }} />
                      {p.badge && <span className="badge">{p.badge}</span>}
                    </div>
                  </Link>
                  <span className="card__type">{p.type}</span>
                  <Link href={`/product/${encodeURIComponent(p.key)}`}>
                    <h3>{p.title}</h3>
                  </Link>
                  <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 6, flexGrow: 1 }}>{p.blurb}</p>
                  <div className="card__foot">
                    <span className="card__price">{fmt(p.price)}</span>
                    <AddToCartButton productKey={p.key} title={p.title} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
