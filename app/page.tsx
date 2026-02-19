export default function Home() {
  return (
    <main style={{
      display: "flex",
      height: "100vh",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      background: "#0f172a",
      color: "white",
      flexDirection: "column",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
        BillFixer AI
      </h1>

      <p style={{ opacity: 0.7, marginTop: 10 }}>
        Lower your bills in minutes with AI negotiation scripts
      </p>

     <a
  href="/app"
  style={{
    marginTop: 30,
    padding: "12px 24px",
    fontSize: "18px",
    background: "#22c55e",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    color: "black",
    textDecoration: "none",
    fontWeight: 700,
    display: "inline-block",
  }}
>
  Start negotiating
</a>

    </main>
  );
}
