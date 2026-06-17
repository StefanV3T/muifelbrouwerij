"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ShoppingCart, User } from "lucide-react";
import { useCart } from "../providers/CartProvider";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/ons-verhaal", label: "Ons verhaal" },
  { href: "/eigen-bier", label: "Eigen bier" },
  { href: "/webshop", label: "Webshop" },
  { href: "/vacatures", label: "Vacatures" },
  { href: "/awards", label: "Awards" },
];

export default function Header({ page }: { page?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();

  return (
    <>
      <header className="site-head">
        {/* Marquee */}
        <div className="marquee" aria-label="Aankondigingen">
          <div className="marquee__track">
            {[...Array(4)].map((_, i) => (
              <span key={i}>Nieuw! Summertime Fruity Sour</span>
            )).concat(
              [...Array(4)].map((_, i) => (
                <span key={`b${i}`}>Speciaalbierfestival Oss · 12 juli</span>
              ))
            ).concat(
              [...Array(4)].map((_, i) => (
                <span key={`c${i}`}>I Spy Double Rye — Beste Bier van Nederland 2026</span>
              ))
            )}
          </div>
        </div>

        {/* Topbar */}
        <div className="topbar">
          <div className="topbar__left">
            <div className="socials">
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.4h2.5l.4-2.9h-2.9V8.8c0-.84.23-1.41 1.43-1.41H16.9V4.8c-.27-.04-1.18-.12-2.24-.12-2.22 0-3.74 1.36-3.74 3.85v2.15H8.4v2.9h2.52V21z"/></svg>
              </a>
            </div>
            <button className="burger" onClick={() => setMenuOpen(true)} aria-label="Menu openen">
              <Menu size={18} /> Menu
            </button>
          </div>

          <Link className="brand" href="/">
            <Image src="/assets/muifel-logo-white.png" alt="Muifelbrouwerij" height={46} width={160} style={{ height: 46, width: "auto" }} />
          </Link>

          <div className="topbar__right">
            <Link className="cart-pill cart-pill--icon" href="/inloggen" aria-label="Account">
              <User size={17} aria-hidden="true" />
            </Link>
            <Link className="cart-pill" href="/winkelmandje" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <ShoppingCart size={16} /> <span className="count">{cart.count}</span>
            </Link>
          </div>
        </div>

        {/* Subnav */}
        <nav className="subnav">
          <div className="subnav__inner">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={n.href === "/" ? (page === "home" ? "page" : undefined) : (page === n.label.toLowerCase() ? "page" : undefined)}>
                {n.label}
              </Link>
            ))}
            <a href="#" className="fest">Speciaalbierfestival Oss ↗</a>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`} data-menu>
        <button className="mm-close" onClick={() => setMenuOpen(false)} aria-label="Sluiten"><X size={28} /></button>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</Link>
        ))}
        <a href="#" className="fest" style={{ color: "var(--accent)" }}>Speciaalbierfestival Oss</a>
      </div>
    </>
  );
}
