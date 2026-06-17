"use client";

import { createContext, useCallback, useContext, useState } from "react";

interface ToastCtx {
  toast: (msg: string) => void;
}

const Ctx = createContext<ToastCtx>({ toast: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<{ id: number; msg: string }[]>([]);

  const toast = useCallback((msg: string) => {
    const id = Date.now();
    setMessages((prev) => [...prev, { id, msg }]);
    setTimeout(() => setMessages((prev) => prev.filter((m) => m.id !== id)), 2200);
  }, []);

  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div style={{ position: "fixed", bottom: 26, left: "50%", transform: "translateX(-50%)", zIndex: 120, display: "flex", flexDirection: "column", gap: 8, alignItems: "center", pointerEvents: "none" }}>
        {messages.map(({ id, msg }) => (
          <div key={id} style={{ background: "var(--forest)", color: "var(--cream-on-dark)", padding: "13px 22px", borderRadius: 100, fontWeight: 700, letterSpacing: ".04em", fontSize: 13, boxShadow: "0 16px 40px -16px rgba(0,0,0,.6)", border: "1px solid rgba(255,255,255,.15)" }}>
            {msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = () => useContext(Ctx);
