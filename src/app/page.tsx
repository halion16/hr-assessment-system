import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: 16 }}>
      <h1>HR Assessment System</h1>
      <p style={{ fontSize: 18, opacity: 0.8 }}>
        Sistema di Valutazione Candidati Retail Uomo Classico/Semiclassico
      </p>

      <div style={{ marginTop: 40 }}>
        <h2>Portal Candidati</h2>
        <div style={{ display: "grid", gap: 12 }}>
          <Link
            href="/candidate/junior"
            style={{
              padding: 16,
              border: "1px solid #ddd",
              borderRadius: 8,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <strong>Questionario Junior</strong>
            <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
              15 domande - Per candidati con 0-2 anni esperienza
            </div>
          </Link>

          <Link
            href="/candidate/senior"
            style={{
              padding: 16,
              border: "1px solid #ddd",
              borderRadius: 8,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <strong>Questionario Senior</strong>
            <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
              25 domande - Per candidati con 3+ anni esperienza
            </div>
          </Link>
        </div>
      </div>

      <div style={{ marginTop: 40 }}>
        <h2>Dashboard HR</h2>
        <Link
          href="/hr"
          style={{
            display: "inline-block",
            padding: 16,
            border: "1px solid #ddd",
            borderRadius: 8,
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <strong>Accedi alla Dashboard</strong>
          <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
            Visualizza e gestisci le candidature
          </div>
        </Link>
      </div>

      <div
        style={{
          marginTop: 60,
          paddingTop: 20,
          borderTop: "1px solid #eee",
          fontSize: 13,
          opacity: 0.6,
        }}
      >
        HR Assessment System v0.1.0 - {new Date().getFullYear()}
      </div>
    </div>
  );
}
