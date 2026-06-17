"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const beers = [
  {
    name: "Zuster Agatha", type: "Quadrupel", abv: "10%", ibu: "22 IBU", ebc: "34 EBC", temp: "10°C", ml: "330 ml",
    tagline: "Brabants lekkerste", img: "/assets/img/zuster-agatha.png",
    ingredients: "Water, mout (pils, münchener, caramout), hop, gist, kandijsuiker.",
    desc: "Ons vlaggenschip: vol, warm en complex met tonen van karamel, gedroogd fruit en zachte alcoholwarmte. Het bier waar de Muifelbrouwerij mee begon.",
  },
  {
    name: "d'n Ossekop", type: "Blond", abv: "6,5%", ibu: "24 IBU", ebc: "9 EBC", temp: "6°C", ml: "330 ml",
    tagline: "Eigenwijs blond",
    ingredients: "Water, mout (pils, pale ale), hop (Saaz), gist.",
    desc: "Een toegankelijk, fris blond met een droge afdronk en een vleugje citrus. De nuchtere Brabander onder onze bieren.",
  },
  {
    name: "Broeder Everardus", type: "Tripel", abv: "8,5%", ibu: "28 IBU", ebc: "12 EBC", temp: "8°C", ml: "330 ml",
    tagline: "Goudgele kracht",
    ingredients: "Water, mout (pils), hop, gist, suiker.",
    desc: "Een klassieke goudgele tripel met kruidige hop, rijpe banaan en een verwarmende, droge finale. Bedrieglijk zacht.",
  },
  {
    name: "1357 Dubbel", type: "Dubbel", abv: "7%", ibu: "23 IBU", ebc: "40 EBC", temp: "9°C", ml: "330 ml",
    tagline: "Donker & rond",
    ingredients: "Water, mout (pils, münchener, chocolademout), hop, gist, kandij.",
    desc: "Roodbruine dubbel met tonen van karamel, pruim en een toets cacao. Mout-rond en gezellig — typisch winterweer-bier.",
  },
  {
    name: "Dr Hop IPA", type: "IPA", abv: "6%", ibu: "55 IBU", ebc: "14 EBC", temp: "7°C", ml: "330 ml",
    tagline: "Hop-recept van de dokter",
    ingredients: "Water, mout (pils, cara), hop (Citra, Cascade, Simcoe), gist.",
    desc: "Sappig en aromatisch met tropisch fruit, citrus en grapefruit. Een stevige bitterheid die blijft hangen — voor de hopliefhebber.",
  },
  {
    name: "I Spy Double Rye", type: "Dubbelbock", abv: "8%", ibu: "30 IBU", ebc: "60 EBC", temp: "9°C", ml: "330 ml",
    tagline: "Beste bier van NL 2026", img: "/assets/img/i-spy-double-rye.png",
    ingredients: "Water, mout (münchener, rogge uit Geffen), hop, ondergist.",
    desc: "Onze met-prijzen-overladen dubbelbock met lokale rogge van de Geffense Roggemaaiers. Vol, broodachtig en kruidig. Lastig te brouwen, makkelijk te drinken.",
  },
];

export default function BeerShowcase() {
  const [i, setI] = useState(0);
  const beer = beers[i];

  const prev = () => setI((v) => (v - 1 + beers.length) % beers.length);
  const next = () => setI((v) => (v + 1) % beers.length);

  return (
    <>
      <div className="beer" data-beer-root>
        {/* Left: info */}
        <div className="beer__info">
          <h2 className="beer__name">{beer.name}</h2>
          <div className="beer__meta">{beer.type} · {beer.abv} vol · {beer.ml}</div>
          <div className="beer__ingredients">
            <h5>Ingrediënten</h5>
            <p>{beer.ingredients}</p>
          </div>
          <div className="spec-grid">
            <div><div className="k">Alcohol</div><div className="v">{beer.abv}</div></div>
            <div><div className="k">Bitterheid</div><div className="v">{beer.ibu}</div></div>
            <div><div className="k">Kleur</div><div className="v">{beer.ebc}</div></div>
            <div><div className="k">Schenken</div><div className="v">{beer.temp}</div></div>
          </div>
        </div>

        {/* Center: bottle */}
        <div className="beer__stage">
          <div className="frame">
            {beer.img ? (
              <Image className="beer__bottle-img" src={beer.img} alt={beer.name} width={200} height={540} style={{ maxWidth: "72%", maxHeight: "94%", width: "auto", height: "auto", objectFit: "contain", filter: "drop-shadow(0 24px 34px rgba(0,0,0,.4))" }} />
            ) : (
              <div className="ph ph--sage beer__bottle ph-bottle">
                <span className="ph__label">Fles — {beer.type}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: notes */}
        <div className="beer__notes">
          <h5>{beer.tagline}</h5>
          <p>{beer.desc}</p>
          <Link className="txtlink" style={{ marginTop: 22, display: "inline-flex" }} href={`/webshop?p=${encodeURIComponent(beer.name)}`}>
            Bekijk in webshop →
          </Link>
        </div>
      </div>

      {/* Thumbs */}
      <div className="beer__thumbs">
        {beers.map((b, idx) => (
          <button key={b.name} className={idx === i ? "active" : ""} onClick={() => setI(idx)}>
            {b.name}
          </button>
        ))}
      </div>

      {/* Nav */}
      <div className="beer__nav">
        <button onClick={prev} aria-label="Vorige">←</button>
        <div className="pos"><span>{i + 1} / {beers.length}</span></div>
        <button onClick={next} aria-label="Volgende">→</button>
      </div>
    </>
  );
}
