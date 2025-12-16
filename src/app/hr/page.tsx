import Link from "next/link";
import { listSubmissions } from "@/lib/storage";
import { questionnaires } from "@/lib/questionnaires";
import { areaTrafficLight, topAreas } from "@/lib/hrInsights";
import { colors, shadows, spacing, borderRadius, typography, cardStyles } from "@/lib/styles";
import HRTableRow from "./HRTableRow";

export default function HRPage() {
  const submissions = listSubmissions();

  // Calculate stats
  const stats = {
    total: submissions.length,
    junior: submissions.filter(s => s.seniority === "junior").length,
    senior: submissions.filter(s => s.seniority === "senior").length,
    assumi: submissions.filter(s => {
      const rec = s.hrReview?.overrideRecommendation ?? s.scoring.recommendation;
      return rec === "ASSUMI";
    }).length,
    avgScore: submissions.length > 0
      ? (submissions.reduce((sum, s) => sum + (s.hrReview?.overrideTotalScore ?? s.scoring.totalScore), 0) / submissions.length).toFixed(1)
      : "0",
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: colors.background,
      paddingBottom: spacing.xxl
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: colors.surface,
        borderBottom: `1px solid ${colors.border}`,
        padding: `${spacing.xl} 0`,
        marginBottom: spacing.xl,
        boxShadow: shadows.sm,
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: `0 ${spacing.lg}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: spacing.lg }}>
            <div style={{ display: "flex", alignItems: "center", gap: spacing.md }}>
              <div style={{
                width: 56,
                height: 56,
                borderRadius: borderRadius.lg,
                backgroundColor: colors.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFF",
                fontSize: "24px",
                fontWeight: "700",
              }}>
                HR
              </div>
              <div>
                <h1 style={{ ...typography.h1, color: colors.text.primary, margin: 0 }}>
                  Dashboard Candidature
                </h1>
                <div style={{ ...typography.small, color: colors.text.secondary }}>
                  Valutazione candidati retail uomo classico/semiclassico
                </div>
              </div>
            </div>

            <Link
              href="/"
              style={{
                padding: `${spacing.sm} ${spacing.md}`,
                borderRadius: borderRadius.md,
                border: `1px solid ${colors.border}`,
                backgroundColor: colors.surface,
                textDecoration: "none",
                color: colors.text.primary,
                ...typography.small,
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: spacing.sm,
              }}
            >
              ← Home
            </Link>
          </div>

          {/* Stats Cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: spacing.md,
          }}>
            <div style={{
              padding: spacing.lg,
              backgroundColor: `${colors.primary}10`,
              borderRadius: borderRadius.lg,
              border: `1px solid ${colors.primary}30`,
            }}>
              <div style={{ ...typography.small, color: colors.text.secondary, marginBottom: spacing.xs }}>
                Totale Candidature
              </div>
              <div style={{ ...typography.h1, color: colors.primary }}>
                {stats.total}
              </div>
            </div>

            <div style={{
              padding: spacing.lg,
              backgroundColor: colors.surface,
              borderRadius: borderRadius.lg,
              border: `1px solid ${colors.border}`,
            }}>
              <div style={{ ...typography.small, color: colors.text.secondary, marginBottom: spacing.xs }}>
                Junior / Senior
              </div>
              <div style={{ ...typography.h2, color: colors.text.primary }}>
                {stats.junior} / {stats.senior}
              </div>
            </div>

            <div style={{
              padding: spacing.lg,
              backgroundColor: `${colors.success}10`,
              borderRadius: borderRadius.lg,
              border: `1px solid ${colors.success}30`,
            }}>
              <div style={{ ...typography.small, color: colors.text.secondary, marginBottom: spacing.xs }}>
                Da Assumere
              </div>
              <div style={{ ...typography.h2, color: colors.success }}>
                {stats.assumi}
              </div>
            </div>

            <div style={{
              padding: spacing.lg,
              backgroundColor: colors.surface,
              borderRadius: borderRadius.lg,
              border: `1px solid ${colors.border}`,
            }}>
              <div style={{ ...typography.small, color: colors.text.secondary, marginBottom: spacing.xs }}>
                Score Medio
              </div>
              <div style={{ ...typography.h2, color: colors.text.primary }}>
                {stats.avgScore}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: `0 ${spacing.lg}` }}>
        {submissions.length === 0 ? (
          <div style={{
            ...cardStyles.base,
            textAlign: "center",
            padding: spacing.xxl,
            boxShadow: shadows.md,
          }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: borderRadius.full,
              backgroundColor: colors.background,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              marginBottom: spacing.lg,
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={colors.text.tertiary} strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h2 style={{ ...typography.h2, color: colors.text.primary, marginBottom: spacing.sm }}>
              Nessuna candidatura
            </h2>
            <p style={{ ...typography.body, color: colors.text.secondary }}>
              Le candidature inviate appariranno qui
            </p>
          </div>
        ) : (
          <div style={{
            ...cardStyles.base,
            padding: 0,
            overflow: "hidden",
            boxShadow: shadows.md,
          }}>
            {/* Table Header */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "200px 200px 100px 100px 150px 1fr",
              gap: spacing.md,
              padding: spacing.lg,
              backgroundColor: colors.background,
              borderBottom: `1px solid ${colors.border}`,
              ...typography.label,
              color: colors.text.secondary,
            }}>
              <div>DATA</div>
              <div>CANDIDATO</div>
              <div>LIVELLO</div>
              <div>SCORE</div>
              <div>ESITO</div>
              <div>TOP GAP</div>
            </div>

            {/* Table Rows */}
            {submissions.map((s) => {
              const q = questionnaires[s.seniority];
              const effScore = s.hrReview?.overrideTotalScore ?? s.scoring.totalScore;
              const effRec = s.hrReview?.overrideRecommendation ?? s.scoring.recommendation;
              const { gaps } = topAreas(q, s.scoring.areaScores, 1);
              const gap = gaps[0];
              const light = areaTrafficLight(gap?.avg ?? 0);

              return (
                <HRTableRow
                  key={s.id}
                  submission={s}
                  effScore={effScore}
                  effRec={effRec}
                  gap={gap}
                  light={light}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
