"use client";

import { useState } from "react";
import { colors, shadows, spacing, borderRadius, typography, buttonStyles, inputStyles } from "@/lib/styles";

export default function HRReviewForm({ id, current }: { id: string; current?: any }) {
  const [overrideTotalScore, setOverrideTotalScore] = useState<string>(current?.overrideTotalScore?.toString() ?? "");
  const [overrideRecommendation, setOverrideRecommendation] = useState<string>(current?.overrideRecommendation ?? "");
  const [note, setNote] = useState<string>(current?.note ?? "");
  const [msg, setMsg] = useState<string>("");
  const [saving, setSaving] = useState(false);

  async function save() {
    setMsg("");
    setSaving(true);

    try {
      const res = await fetch("/api/hr/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          overrideTotalScore: overrideTotalScore === "" ? undefined : Number(overrideTotalScore),
          overrideRecommendation: overrideRecommendation === "" ? undefined : overrideRecommendation,
          note
        })
      });

      const json = await res.json();
      if (json.ok) {
        setMsg("✓ Salvato con successo! Ricarica la pagina per vedere le modifiche.");
      } else {
        setMsg(`✗ Errore: ${json.error || "Salvataggio fallito"}`);
      }
    } catch (e: any) {
      setMsg(`✗ Errore: ${e.message || "Connessione fallita"}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      padding: spacing.xl,
      border: `1px solid ${colors.border}`,
      boxShadow: shadows.md,
    }}>
      <div style={{ marginBottom: spacing.lg }}>
        <h2 style={{ ...typography.h2, color: colors.text.primary, margin: 0, marginBottom: spacing.xs }}>
          🔒 Override HR
        </h2>
        <p style={{ ...typography.small, color: colors.text.secondary, margin: 0 }}>
          Modifica manualmente score e raccomandazione (salvato in audit trail)
        </p>
      </div>

      <div style={{ display: "grid", gap: spacing.lg }}>
        {/* Override Score */}
        <div>
          <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
            Override Score Totale (0-100)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={overrideTotalScore}
            onChange={(e) => setOverrideTotalScore(e.target.value)}
            placeholder="Lascia vuoto per mantenere automatico"
            style={inputStyles.base}
            onFocus={(e) => {
              e.target.style.borderColor = colors.primary;
              e.target.style.boxShadow = `0 0 0 3px ${colors.primary}15`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = colors.border;
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Override Raccomandazione */}
        <div>
          <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
            Override Raccomandazione
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: spacing.sm }}>
            <label
              style={{
                padding: spacing.md,
                borderRadius: borderRadius.md,
                border: `2px solid ${overrideRecommendation === "" ? colors.border : colors.borderLight}`,
                backgroundColor: overrideRecommendation === "" ? `${colors.secondary}10` : colors.surface,
                cursor: "pointer",
                textAlign: "center",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (overrideRecommendation !== "") {
                  e.currentTarget.style.borderColor = colors.border;
                }
              }}
              onMouseLeave={(e) => {
                if (overrideRecommendation !== "") {
                  e.currentTarget.style.borderColor = colors.borderLight;
                }
              }}
            >
              <input
                type="radio"
                name="recommendation"
                checked={overrideRecommendation === ""}
                onChange={() => setOverrideRecommendation("")}
                style={{ display: "none" }}
              />
              <div style={{ ...typography.small, fontWeight: "600", color: colors.text.secondary }}>
                Auto
              </div>
            </label>

            {["ASSUMI", "RISERVA", "NO"].map((rec) => {
              const isSelected = overrideRecommendation === rec;
              const statusColors = {
                ASSUMI: colors.status.ASSUMI,
                RISERVA: colors.status.RISERVA,
                NO: colors.status.NO,
              };

              return (
                <label
                  key={rec}
                  style={{
                    padding: spacing.md,
                    borderRadius: borderRadius.md,
                    border: `2px solid ${isSelected ? statusColors[rec as keyof typeof statusColors] : colors.borderLight}`,
                    backgroundColor: isSelected ? `${statusColors[rec as keyof typeof statusColors]}15` : colors.surface,
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = statusColors[rec as keyof typeof statusColors];
                      e.currentTarget.style.backgroundColor = `${statusColors[rec as keyof typeof statusColors]}05`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = colors.borderLight;
                      e.currentTarget.style.backgroundColor = colors.surface;
                    }
                  }}
                >
                  <input
                    type="radio"
                    name="recommendation"
                    checked={isSelected}
                    onChange={() => setOverrideRecommendation(rec)}
                    style={{ display: "none" }}
                  />
                  <div style={{
                    ...typography.small,
                    fontWeight: "600",
                    color: isSelected ? statusColors[rec as keyof typeof statusColors] : colors.text.primary
                  }}>
                    {rec}
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Nota HR */}
        <div>
          <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
            Nota HR
          </label>
          <textarea
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Aggiungi note sulla valutazione, punti di attenzione, prossimi step..."
            style={{
              ...inputStyles.base,
              resize: "vertical",
              minHeight: "100px",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = colors.primary;
              e.target.style.boxShadow = `0 0 0 3px ${colors.primary}15`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = colors.border;
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Message */}
        {msg && (
          <div style={{
            padding: spacing.md,
            borderRadius: borderRadius.md,
            backgroundColor: msg.includes("✓") ? `${colors.success}15` : `${colors.danger}15`,
            color: msg.includes("✓") ? colors.success : colors.danger,
            ...typography.small,
            fontWeight: "500",
          }}>
            {msg}
          </div>
        )}

        {/* Save Button */}
        <button
          onClick={save}
          disabled={saving}
          style={{
            ...buttonStyles.base,
            ...buttonStyles.primary,
            ...(saving ? buttonStyles.disabled : {}),
          }}
          onMouseEnter={(e) => {
            if (!saving) {
              e.currentTarget.style.backgroundColor = colors.primaryHover;
            }
          }}
          onMouseLeave={(e) => {
            if (!saving) {
              e.currentTarget.style.backgroundColor = colors.primary;
            }
          }}
        >
          {saving ? "Salvataggio..." : "💾 Salva Override"}
        </button>
      </div>
    </div>
  );
}
