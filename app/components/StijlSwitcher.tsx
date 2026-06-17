"use client";

import { useState } from "react";
import { Paintbrush, X } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";

export default function StijlSwitcher() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <>
      <button className="stijl-toggle" onClick={() => setOpen((v) => !v)}>
        <Paintbrush size={14} /> Stijl
      </button>

      <div className={`stijl-panel${open ? " open" : ""}`}>
        <h5>
          Stijl{" "}
          <span style={{ cursor: "pointer", display: "inline-flex" }} onClick={() => setOpen(false)}><X size={14} /></span>
        </h5>

        <div className="stijl-grp">
          <span>Homepage-richting</span>
          <div className="seg" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
            {(["sage", "forest", "paper"] as const).map((v) => (
              <button key={v} className={theme.hero === v ? "active" : ""} onClick={() => setTheme({ hero: v })}>
                {v === "sage" ? "Sage" : v === "forest" ? "Bosgroen" : "Cream"}
              </button>
            ))}
          </div>
        </div>

        <div className="stijl-grp">
          <span>Accentkleur</span>
          <div className="swatch-row">
            {(["orange", "lime", "rust"] as const).map((c) => (
              <button key={c} className={`swatch${theme.accent === c ? " active" : ""}`} data-c={c} onClick={() => setTheme({ accent: c })} />
            ))}
          </div>
        </div>

        <div className="stijl-grp">
          <span>Display-font</span>
          <div className="seg" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {(["bricolage", "anton"] as const).map((v) => (
              <button key={v} className={theme.display === v ? "active" : ""} onClick={() => setTheme({ display: v })}>
                {v === "bricolage" ? "Bricolage" : "Anton"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
