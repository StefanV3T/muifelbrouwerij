import type { Metadata } from "next";
import Image from "next/image";
import { Wheat, MapPin, Trophy, HandshakeIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Ons verhaal — Muifelbrouwerij",
  description: "Van illegale proefbrouwerij naar trots Brabants biermerk. Lees het verhaal van Muifelbrouwerij.",
};

const teamleden = [
  { naam: "Tom Driessen", rol: "Brouwmeester & oprichter", bio: "Begon als thuisbrouwer in zijn schuur, won zijn eerste prijzen met een Tripel die zijn buren niet begrepen maar de jury wel." },
  { naam: "Lisa van den Berg", rol: "Commercieel directeur", bio: "Bracht Muifel van de lokale markt naar de nationale schappen. Droomt van een eigen terras." },
  { naam: "Bart Smits", rol: "Brouwer & kwaliteitsborging", bio: "Chemicus van opleiding, brouwer van roeping. Houdt alle recepten in zijn hoofd." },
  { naam: "Noor Jacobs", rol: "Marketing & community", bio: "Verantwoordelijk voor de stem van Muifel. Verzamelt vintage bierglazen en weet alles over hop." },
];

const tijdlijn = [
  { jaar: "2012", titel: "De eerste batch", tekst: "Tom brouwt zijn eerste batch in de garage. Dertig liter Blonde die hij deelt met buren en vrienden. De reacties zijn onverdeeld positief — of ze zijn te aardig." },
  { jaar: "2015", titel: "Eerste prijs", tekst: "De Blonde wint zilver op het Nederlands Kampioenschap Thuisbrouwen. Tom besluit serieus te worden." },
  { jaar: "2017", titel: "Muifelbrouwerij is geboren", tekst: "Met een lening, een tweedehandse brouwinstallatie en veel te weinig slaap opent de officiële brouwerij zijn deuren in een voormalig pakhuis in Oss." },
  { jaar: "2019", titel: "Proeflokaal geopend", tekst: "Het proeflokaal trekt van de eerste dag af volle bak. Muifel wordt een vast onderdeel van het Osse uitgaansleven." },
  { jaar: "2021", titel: "Landelijke distributie", tekst: "Samenwerking met een distributeur zorgt ervoor dat Muifel in heel Nederland verkrijgbaar is. De telefoon staat roodgloeiend." },
  { jaar: "2023", titel: "Beste Bier NL", tekst: "Zuster Agatha wint de titel Beste Bier van Nederland. Tranen, champagne (want dat was het enige niet-Muifel in huis) en een feest dat drie dagen duurt." },
  { jaar: "2025", titel: "Eigen bier voor iedereen", tekst: "We lanceren ons maatwerk-programma. Nu kan iedereen zijn eigen Muifel laten brouwen." },
];

const values = [
  { icon: <Wheat size={32} />, titel: "Ambacht eerst", tekst: "We brouwen met de hand, niet met de rekenmachine. Elke batch krijgt de tijd die hij verdient." },
  { icon: <MapPin size={32} />, titel: "Lokaal geworteld", tekst: "Oss is ons thuis. We kopen lokaal in, werken met lokale partners en drinken graag een biertje met de buren." },
  { icon: <Trophy size={32} />, titel: "Kwaliteit boven volume", tekst: "We hadden kunnen opschalen. We hebben er bewust voor gekozen dat niet te doen. Liever klein en goed." },
  { icon: <HandshakeIcon size={32} />, titel: "Open deur", tekst: "Vragen, ideeën, feedback? We zitten altijd voor je klaar. Dat geldt voor klanten én aspirant-brouwers." },
];

export default function OnsVerhaal() {
  return (
    <>
      <section className="page-hero page-hero--forest">
        <div className="wrap page-hero__inner">
          <div className="eyebrow-row">
            <span className="kicker" style={{ color: "var(--muted-on-dark)" }}>Muifelbrouwerij</span>
            <span className="ln" />
          </div>
          <h1 className="display">Ons<br /><b>verhaal</b></h1>
          <p className="lead">Van een garage in Oss naar een van de meest bekroonde ambachtelijke brouwerijen van Nederland.</p>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="wrap">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow-row">
                <span className="kicker">Het begin</span>
                <span className="ln" />
              </div>
              <h2 className="h-section">Begonnen<br />in een <b>garage</b></h2>
              <p className="lead">Alles begon met een tweedehands brouwketel, een zak hop en de overtuiging dat er in Oss behoefte was aan bier met karakter.</p>
              <p style={{ marginTop: 18, opacity: 0.8 }}>De eerste batches gingen naar vrienden en familie. Er zat iets in die Blonde die mensen terug deed komen voor meer.</p>
              <p style={{ marginTop: 18, opacity: 0.8 }}>In 2017 zetten we de stap: een echte brouwerij, op een echt adres, met een echt team.</p>
            </div>
            <div className="split__media reveal">
              <div className="photo media-tall">
                <Image src="/assets/img/proost-brouwerij.jpg" alt="Tom in de brouwerij" fill style={{ objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-forest">
        <div className="wrap" style={{ maxWidth: 860, textAlign: "center" }}>
          <span className="kicker reveal" style={{ color: "var(--muted-on-dark)" }}>Onze overtuiging</span>
          <blockquote className="reveal" style={{ fontFamily: "var(--display)", fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(28px,4.5vw,58px)", lineHeight: 1.05, letterSpacing: "-.02em", marginTop: 24, color: "var(--cream-on-dark)" }}>
            &ldquo;Goed bier heeft geen uitleg nodig — het<br /><span style={{ color: "var(--accent)" }}>spreekt voor zichzelf.</span>&rdquo;
          </blockquote>
          <p className="reveal" style={{ marginTop: 28, color: "var(--muted-on-dark)", fontSize: 15 }}>— Tom Driessen, oprichter</p>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="wrap">
          <div className="eyebrow-row reveal"><span className="kicker">Wie we zijn</span><span className="ln" /></div>
          <h2 className="h-section reveal" style={{ marginBottom: 56 }}>Onze <b>missie</b></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: 24 }}>
            {values.map((v) => (
              <div key={v.titel} className="reveal" style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 18, padding: 28 }}>
                <span style={{ display: "block", marginBottom: 14, color: "var(--accent)" }}>{v.icon}</span>
                <h3 style={{ fontWeight: 800, fontSize: 19 }}>{v.titel}</h3>
                <p style={{ marginTop: 10, color: "var(--ink-soft)", fontSize: 15 }}>{v.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="wrap">
          <div className="eyebrow-row reveal"><span className="kicker">De mensen achter het bier</span><span className="ln" /></div>
          <h2 className="h-section reveal" style={{ marginBottom: 48 }}>Het <b>team</b></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: 24 }}>
            {teamleden.map((lid) => (
              <div key={lid.naam} className="reveal" style={{ border: "1px solid var(--line)", borderRadius: 18, overflow: "hidden" }}>
                <div className="ph ph--dark" style={{ aspectRatio: "1/1" }}>
                  <span className="ph__label">{lid.naam.split(" ")[0]}</span>
                </div>
                <div style={{ padding: 22 }}>
                  <h3 style={{ fontWeight: 800, fontSize: 18 }}>{lid.naam}</h3>
                  <p style={{ fontSize: 12, letterSpacing: ".1em", textTransform: "uppercase", fontWeight: 700, color: "var(--accent)", marginTop: 4 }}>{lid.rol}</p>
                  <p style={{ marginTop: 12, fontSize: 15, color: "var(--ink-soft)" }}>{lid.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-forest">
        <div className="wrap">
          <div className="eyebrow-row reveal">
            <span className="kicker" style={{ color: "var(--muted-on-dark)" }}>Onze geschiedenis</span>
            <span className="ln" style={{ background: "rgba(255,255,255,.2)" }} />
          </div>
          <h2 className="h-section reveal" style={{ color: "var(--cream-on-dark)", marginBottom: 56 }}>Hoe we hier<br /><b>kwamen</b></h2>
          <div style={{ position: "relative", paddingLeft: 32, borderLeft: "2px solid rgba(255,255,255,.15)" }}>
            {tijdlijn.map((item) => (
              <div key={item.jaar} className="reveal" style={{ marginBottom: 48, position: "relative" }}>
                <div style={{ position: "absolute", left: -41, top: 4, width: 18, height: 18, borderRadius: "50%", background: "var(--accent)", border: "3px solid var(--forest)" }} />
                <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)" }}>{item.jaar}</span>
                <h3 style={{ color: "var(--cream-on-dark)", fontWeight: 800, fontSize: 22, marginTop: 6 }}>{item.titel}</h3>
                <p style={{ color: "var(--muted-on-dark)", marginTop: 8, maxWidth: "60ch", fontSize: 15 }}>{item.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
