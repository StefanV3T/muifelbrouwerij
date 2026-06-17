"use client";

import { useEffect, useState } from "react";

export default function AgeGate() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("muifel-age") !== "1") setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function confirm() {
    try { localStorage.setItem("muifel-age", "1"); } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="agegate" data-agegate>
      <div className="agegate__inner">
        <div className="kicker" style={{ color: "var(--accent)", marginBottom: 18 }}>NIX18</div>
        <h2>Ben je<br />18 jaar of <b>ouder?</b></h2>
        <p>Om de Muifelbrouwerij te bezoeken moet je oud genoeg zijn om alcohol te kopen in Nederland.</p>
        <div className="row" style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28 }}>
          <button className="btn btn--lg" onClick={confirm}>Ja, ik ben 18+</button>
          <a className="btn btn--ghost btn--lg" href="https://nix18.nl">Nee</a>
        </div>
      </div>
    </div>
  );
}
