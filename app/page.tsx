import Image from "next/image";
import Link from "next/link";
import BeerShowcase from "./components/BeerShowcase";
import AddToCartButton from "./components/AddToCartButton";

export const metadata = {
  title: "Muifelbrouwerij — Ambachtelijk speciaalbier uit Oss",
};

const events = [
  { d: "30", m: "MEI", title: "Open Dag Muifelbrouwerij", where: "Vikingenweg, Oss · rondleidingen & proeverij" },
  { d: "14", m: "JUN", title: "Bierproeverij & brouwerijtour", where: "Vikingenweg, Oss · op reservering" },
  { d: "07", m: "SEP", title: "Speciaalbierfestival Oss", where: "Centrum Oss · Muifel-tap aanwezig" },
  { d: "12", m: "OKT", title: "Release I Spy Double Rye", where: "Webshop & brouwerij · seizoensbier herfst" },
];

const packs = [
  { name: "Award Winners 12-pack", label: "Muifel's Award Winners 12-pack", sub: "12 × prijswinnaars", price: "€ 42,47" },
  { name: "Muifel 6-pack", label: "Muifel 6-pack proeverij", sub: "6 × core range", price: "€ 17,54" },
  { name: "Muifel Specials 12-pack", label: "Muifel Specials 12-pack", sub: "12 × specials", price: "€ 40,78" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero__inner">
          <div className="reveal in">
            <div className="hero__eyebrow">
              <span className="pill">Onafhankelijke microbrouwerij</span>
              <span className="kicker" style={{ opacity: 0.8 }}>Oss · sinds 2006</span>
            </div>
            <h1>Proefbare<br /><em>top</em>kwaliteit</h1>
            <p className="hero__sub">
              Speciaalbier gebrouwen vóór en dóór liefhebbers. Ambachtelijk, eigenwijs en mè karakter — uit &apos;t Brabantse Oss.
            </p>
            <div className="hero__cta">
              <Link className="btn btn--lg" href="/webshop">Bestel in de webshop <span className="arr">→</span></Link>
              <Link className="btn btn--ghost btn--lg" href="/ons-verhaal">Ontdek ons verhaal</Link>
            </div>
          </div>
          <div className="hero__aside">
            <div className="hero__award">
              <span>Beste Bier van NL 2026</span>
              <b>I Spy Double Rye</b>
            </div>
            <Image
              className="hero__bottle"
              src="/assets/img/i-spy-double-rye.png"
              alt="I Spy Double Rye — Rogge Dubbelbock"
              width={145}
              height={391}
            />
          </div>
        </div>
        <div className="hero__scrolltypes" aria-hidden="true">
          <div className="row">
            {["Quadrupel", "Tripel", "IPA", "Dubbelbock", "Weizen", "Blond", "Vatgerijpt", "Sour",
              "Quadrupel", "Tripel", "IPA", "Dubbelbock", "Weizen", "Blond", "Vatgerijpt", "Sour"].map((s, idx) => (
              <span key={idx}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* BEER SHOWCASE */}
      <section className="section bg-paper">
        <div className="wrap">
          <div className="eyebrow-row reveal">
            <span className="kicker">Ontdek onze bieren</span>
            <span className="ln" />
            <span className="kicker">Core range</span>
          </div>
          <BeerShowcase />
        </div>
      </section>

      {/* AWARD BAND */}
      <section className="section award-band">
        <div className="wrap split">
          <div className="reveal">
            <div className="kicker" style={{ color: "var(--accent)", marginBottom: 18 }}>Dutch Beer Challenge · 6 mei 2026</div>
            <h2 className="h-section">Beste bier<br />van <b>Nederland</b></h2>
            <p className="lead" style={{ color: "var(--muted-on-dark)" }}>
              Onze <strong style={{ color: "var(--cream-on-dark)" }}>I Spy Double Rye</strong> — een dubbelbock met lokale rogge van de Geffense Roggemaaiers — werd verkozen tot Beste Bier van Nederland 2026.
            </p>
            <div className="award-stat">
              <div><div className="n">400+</div><div className="l">bieren in de strijd</div></div>
              <div><div className="n">150</div><div className="l">brouwerijen</div></div>
              <div><div className="n">8%</div><div className="l">dubbelbock, herfst</div></div>
            </div>
            <Link className="btn btn--lg" style={{ marginTop: 32, display: "inline-flex" }} href="/awards">
              Bekijk al onze awards <span className="arr">→</span>
            </Link>
          </div>
          <div className="split__media reveal">
            <div className="photo media-tall">
              <Image src="/assets/img/beste-bier-nl-2026.png" alt="Het Muifel-team met de prijs" width={520} height={650} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* STORY TEASER */}
      <section className="section bg-paper-2">
        <div className="wrap split split--rev">
          <div className="split__media reveal">
            <div className="photo media-wide">
              <Image src="/assets/img/proost-brouwerij.jpg" alt="Proosten in de brouwerij" width={720} height={450} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
          <div className="reveal">
            <div className="kicker" style={{ marginBottom: 18, color: "var(--ink-soft)" }}>Ons verhaal</div>
            <h2 className="h-section">Van een Megens<br />huiske naar <b>Oss</b></h2>
            <p className="lead">
              Martin Ostendorf brouwde in 2002 zijn eerste hobbybrouwsels in kleine ketels in het Brabantse Megen. Eén bestelling van 500 liter Zuster Agatha werd het begin van een jongensdroom: een eigen brouwerij.
            </p>
            <p className="lead" style={{ fontStyle: "italic", opacity: 0.8 }}>
              &ldquo;Witte gij wat unne Megense Duvel is? Nou… da is unne <strong>Muifel!</strong>&rdquo;
            </p>
            <Link className="txtlink" style={{ marginTop: 26, display: "inline-flex" }} href="/ons-verhaal">
              Lees het hele verhaal →
            </Link>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="section bg-sage">
        <div className="wrap">
          <div className="split" style={{ alignItems: "end", marginBottom: 34 }}>
            <div className="reveal">
              <div className="kicker" style={{ marginBottom: 16 }}>Agenda</div>
              <h2 className="h-section">Muifel je<br />mee?</h2>
            </div>
            <p className="lead reveal" style={{ opacity: 0.9 }}>
              Proef de Muifels van de tap en de fles. Kom langs op een van onze events of de jaarlijkse open dag.
            </p>
          </div>
          <div className="events reveal">
            {events.map((ev) => (
              <a key={ev.d + ev.m} className="event" href="#">
                <div className="date"><span className="d">{ev.d}</span><span className="m">{ev.m}</span></div>
                <div><h4>{ev.title}</h4><div className="where">{ev.where}</div></div>
                <span className="go">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT / OWN BEER */}
      <section className="section bg-paper">
        <div className="wrap split" style={{ marginBottom: "clamp(48px,7vw,96px)" }}>
          <div className="reveal">
            <div className="kicker" style={{ marginBottom: 18, color: "var(--ink-soft)" }}>Bezoek de brouwerij</div>
            <h2 className="h-section">Kom een<br /><b>Muifel</b> proeven</h2>
            <p className="lead">
              Altijd al eens een kleine brouwerij willen bezoeken? Tijdens onze open dag verzorgen we rondleidingen en zijn er volop Muifels te proeven.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 30 }}>
              <a className="btn" href="#">Reserveer een tour</a>
              <a className="btn btn--ghost" href="#">Volg ons op Instagram</a>
            </div>
          </div>
          <div className="split__media reveal">
            <div className="photo media-wide">
              <Image src="/assets/img/martin-brouwerij.png" alt="Martin in de brouwerij" width={720} height={450} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>

        <div className="wrap split split--rev">
          <div className="split__media reveal">
            <div className="photo photo--contain media-wide">
              <Image src="/assets/img/klantenbieren.png" alt="Klantenbieren" width={720} height={450} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "6%" }} />
            </div>
          </div>
          <div className="reveal">
            <div className="kicker" style={{ marginBottom: 18, color: "var(--ink-soft)" }}>Jouw eigen bier</div>
            <h2 className="h-section">Je eigen<br />bier brouwen</h2>
            <p className="lead">
              Droom jij van je eigen bier? Wij maken een proefbrouwsel op basis van jouw wensen en brouwen het daarna op commerciële schaal.
            </p>
            <Link className="txtlink" style={{ marginTop: 26, display: "inline-flex" }} href="/eigen-bier">
              Meer over eigen bier →
            </Link>
          </div>
        </div>
      </section>

      {/* WEBSHOP TEASER */}
      <section className="section bg-forest">
        <div className="wrap">
          <div className="split" style={{ alignItems: "end", marginBottom: 36 }}>
            <div className="reveal">
              <div className="kicker" style={{ marginBottom: 16, color: "var(--accent)" }}>Webshop</div>
              <h2 className="h-section">Het hele<br />assortiment thuis</h2>
            </div>
            <p className="lead reveal" style={{ color: "var(--muted-on-dark)" }}>
              Ons gehele assortiment, gemakkelijk bezorgd. Losse flessen, proefpakketten en luxe geschenkkisten.
            </p>
          </div>
          <div className="packs reveal">
            {packs.map((pack) => (
              <div key={pack.name} className="pack">
                <div className="ph ph--dark media-sq"><span className="ph__label">{pack.label}</span></div>
                <h4>{pack.label}</h4>
                <div className="price">{pack.price}</div>
                <div className="row">
                  <span className="kicker" style={{ color: "var(--ink-soft)" }}>{pack.sub}</span>
                  <AddToCartButton productKey={pack.name} title={pack.label} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }} className="reveal">
            <Link className="btn btn--lg" href="/webshop">Naar de volledige webshop <span className="arr">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
