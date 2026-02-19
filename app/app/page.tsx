"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "billfixer_credits_v1";

export default function AppPage() {
  const [billText, setBillText] = useState("");
  const [billType, setBillType] = useState("internet");
  const [result, setResult] = useState<string | null>(null);

  // ✅ Créditos persistentes en el navegador
  const [credits, setCredits] = useState<number>(10);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const n = Number(saved);
        if (!Number.isNaN(n) && n >= 0) setCredits(n);
      } else {
        localStorage.setItem(STORAGE_KEY, "10");
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(credits));
    } catch {
      // ignore
    }
  }, [credits]);

  async function handleGenerate() {
    if (credits <= 0) {
      setResult("No te quedan créditos. Compra más para seguir generando.");
      return;
    }

    setResult("Generando...");

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ billType, billText }),
    });

    const data = await res.json();

    if (!res.ok) {
      setResult(`Error: ${data?.error || "Unknown error"}`);
      return;
    }

    setCredits((c) => c - 1);
    setResult(data.text);
  }

  // ✅ Simulación de compra (MVP). Luego lo conectamos con Stripe.
  function buyCreditsPack(amount: number) {
    setCredits((c) => c + amount);
    setResult(`✅ Compra simulada: +${amount} créditos añadidos.`);
  }

  // ✅ Solo para pruebas
  function resetCredits() {
    setCredits(10);
    setResult("Créditos restaurados a 10 (solo para pruebas).");
  }

  return (
    <main style={{ minHeight: "100vh", background: "#0b1220", color: "white" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800 }}>BillFixer AI</h1>
        <p style={{ opacity: 0.7, marginTop: 6 }}>Créditos restantes: {credits}</p>

        <p style={{ opacity: 0.75, marginTop: 8 }}>
          Pega los detalles de tu factura y genera un guion de negociación.
        </p>

        {/* ✅ Bloque "Comprar créditos" (MVP) */}
        <div
          style={{
            marginTop: 14,
            padding: 14,
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "#0f172a",
          }}
        >
          <div style={{ fontWeight: 800, marginBottom: 10 }}>Comprar créditos</div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              onClick={() => buyCreditsPack(10)}
              style={{
                padding: "10px 12px",
                borderRadius: 12,
                border: "none",
                background: "#22c55e",
                color: "black",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              +10 créditos (demo)
            </button>

            <button
              onClick={() => buyCreditsPack(30)}
              style={{
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "transparent",
                color: "white",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              +30 créditos (demo)
            </button>

            <button
              onClick={() => buyCreditsPack(100)}
              style={{
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "transparent",
                color: "white",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              +100 créditos (demo)
            </button>

            <button
              onClick={resetCredits}
              style={{
                marginLeft: "auto",
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "transparent",
                color: "white",
                cursor: "pointer",
                opacity: 0.85,
              }}
            >
              Reset (pruebas)
            </button>
          </div>

          <p style={{ marginTop: 10, fontSize: 12, opacity: 0.65 }}>
            Nota: esto es una simulación. En el siguiente paso lo conectamos a Stripe para pagos reales.
          </p>
        </div>

        <div style={{ marginTop: 20 }}>
          <label style={{ display: "block", marginBottom: 8, opacity: 0.85 }}>
            Tipo de factura
          </label>
          <select
            value={billType}
            onChange={(e) => setBillType(e.target.value)}
            style={{
              width: 260,
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "#111a2e",
              color: "white",
              outline: "none",
            }}
          >
            <option value="internet">Internet</option>
            <option value="mobile">Móvil / Teléfono</option>
            <option value="insurance">Seguro</option>
            <option value="utilities">Suministros</option>
            <option value="other">Otro</option>
          </select>
        </div>

        <div style={{ marginTop: 16 }}>
          <label style={{ display: "block", marginBottom: 8, opacity: 0.85 }}>
            Detalles de la factura (pega aquí)
          </label>
          <textarea
            value={billText}
            onChange={(e) => setBillText(e.target.value)}
            placeholder="Ejemplo: Pago 80€ al mes por internet con Movistar y creo que es demasiado..."
            style={{
              width: "100%",
              minHeight: 180,
              padding: 12,
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "#111a2e",
              color: "white",
              outline: "none",
              resize: "vertical",
            }}
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={billText.trim().length < 20 || credits <= 0}
          style={{
            marginTop: 14,
            padding: "12px 18px",
            borderRadius: 12,
            border: "none",
            background: billText.trim().length < 20 || credits <= 0 ? "#334155" : "#22c55e",
            color: "black",
            fontWeight: 800,
            cursor: billText.trim().length < 20 || credits <= 0 ? "not-allowed" : "pointer",
          }}
        >
          Generar
        </button>

        {result && (
          <div
            style={{
              marginTop: 18,
              padding: 16,
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "#0f172a",
              whiteSpace: "pre-wrap",
            }}
          >
            {result}
          </div>
        )}

        <p style={{ marginTop: 18, fontSize: 12, opacity: 0.6 }}>
          Herramienta educativa. No se garantizan ahorros.
        </p>
      </div>
    </main>
  );
}

