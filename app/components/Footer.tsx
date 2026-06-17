import Link from "next/link";
import Image from "next/image";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/ons-verhaal", label: "Ons verhaal" },
  { href: "/eigen-bier", label: "Eigen bier" },
  { href: "/webshop", label: "Webshop" },
  { href: "/vacatures", label: "Vacatures" },
  { href: "/awards", label: "Awards" },
];

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap foot-cta">
        <h2>Dorst<br />gekregen<b>?</b></h2>
        <div>
          <p style={{ color: "var(--muted-on-dark)", maxWidth: "42ch", marginBottom: 22 }}>
            Ambachtelijk speciaalbier uit het Brabantse Oss. Bestel in de webshop of kom proeven op de open dag.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn btn--lg" href="/webshop">Naar de webshop <span className="arr">→</span></Link>
            <Link className="btn btn--ghost btn--lg" href="/ons-verhaal">Ons verhaal</Link>
          </div>
        </div>
      </div>

      <div className="wrap foot-main">
        <div className="foot-brand">
          <div className="wordmark">
            <Image src="/assets/muifel-logo-white.png" alt="Muifelbrouwerij" height={62} width={200} style={{ height: 62, width: "auto" }} />
          </div>
          <p>Proefbare topkwaliteit, gebrouwen voor en door liefhebbers. Onafhankelijke microbrouwerij sinds 2006.</p>
          <div className="socials" style={{ marginTop: 18 }}>
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">YouTube</a>
          </div>
        </div>

        <div className="foot-col">
          <h4>Ontdek</h4>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </div>

        <div className="foot-col">
          <h4>Contact</h4>
          <a href="mailto:info@muifelbrouwerij.nl">info@muifelbrouwerij.nl</a>
          <a href="tel:+31640560581">+31 6 40 56 05 81</a>
          <p>Vikingenweg, Oss (NL)</p>
          <p style={{ opacity: 0.6 }}>Bezoek op afspraak &amp; open dagen</p>
        </div>
      </div>

      <div className="wrap foot-bottom">
        <div className="links">
          <a href="#">Algemene voorwaarden</a>
          <a href="#">Disclaimer</a>
          <a href="#">Privacybeleid</a>
          <a href="#">Verzenden &amp; retourneren</a>
        </div>
        <div className="nix">
          <span className="badge">18</span> NIX18 — Geen alcohol onder de 18
        </div>
        <div>© 2006–2026 Muifelbrouwerij</div>
      </div>

      <div className="wrap foot-credit">
        Met <span className="heart">♥</span> gemaakt door{" "}
        <a href="https://www.linkedin.com/in/stefan-vet/" target="_blank" rel="noopener">Stefan</a>
      </div>
    </footer>
  );
}
