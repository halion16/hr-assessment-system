import Link from "next/link";
import { getSubmission } from "@/lib/storage";
import { questionnaires } from "@/lib/questionnaires";
import { topAreas, areaTrafficLight } from "@/lib/hrInsights";
import { colors, shadows, spacing, borderRadius, typography, cardStyles } from "@/lib/styles";
import HRReviewForm from "./HRReviewForm";

type Props = { params: Promise<{ id: string }> };

export default async function HRDetailPage({ params }: Props) {
  const { id } = await params;
  const s = getSubmission(id);

  if (!s) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.background,
        padding: spacing.lg,
      }}>
        <div style={{
          ...cardStyles.base,
          textAlign: "center",
          padding: spacing.xxl,
          maxWidth: 500,
        }}>
          <h1 style={{ ...typography.h2, color: colors.text.primary, marginBottom: spacing.md }}>
            Candidatura non trovata
          </h1>
          <Link
            href="/hr"
            style={{
              color: colors.primary,
              textDecoration: "underline",
              ...typography.body,
            }}
          >
            ← Torna alla dashboard
          </Link>
        </div>
      </div>
    );
  }

  const q = questionnaires[s.seniority];
  const effScore = s.hrReview?.overrideTotalScore ?? s.scoring.totalScore;
  const effRec = s.hrReview?.overrideRecommendation ?? s.scoring.recommendation;
  const { strengths, gaps } = topAreas(q, s.scoring.areaScores, 3);

  const statusColors = {
    ASSUMI: colors.status.ASSUMI,
    RISERVA: colors.status.RISERVA,
    NO: colors.status.NO,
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
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: `0 ${spacing.lg}` }}>
          <Link
            href="/hr"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: spacing.xs,
              color: colors.text.secondary,
              textDecoration: "none",
              ...typography.small,
              marginBottom: spacing.md,
            }}
          >
            ← Torna alla dashboard
          </Link>

          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: spacing.lg }}>
            <div>
              <h1 style={{ ...typography.h1, color: colors.text.primary, margin: 0, marginBottom: spacing.xs }}>
                {s.meta.fullName}
              </h1>
              <div style={{ display: "flex", gap: spacing.md, alignItems: "center" }}>
                <div style={{ ...typography.body, color: colors.text.secondary }}>
                  {s.meta.email}
                </div>
                {s.meta.phone && (
                  <>
                    <div style={{ color: colors.border }}>•</div>
                    <div style={{ ...typography.body, color: colors.text.secondary }}>
                      {s.meta.phone}
                    </div>
                  </>
                )}
                {s.meta.store && (
                  <>
                    <div style={{ color: colors.border }}>•</div>
                    <div style={{ ...typography.body, color: colors.text.secondary }}>
                      📍 {s.meta.store}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div style={{
              display: "inline-block",
              padding: `${spacing.sm} ${spacing.md}`,
              backgroundColor: s.seniority === "senior" ? `${colors.primary}15` : `${colors.secondary}15`,
              color: s.seniority === "senior" ? colors.primary : colors.secondary,
              borderRadius: borderRadius.md,
              ...typography.label,
            }}>
              {s.seniority === "senior" ? "Senior" : "Junior"}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: `0 ${spacing.lg}` }}>
        {/* KPI Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: spacing.md,
          marginBottom: spacing.xl,
        }}>
          {/* Score Card */}
          <div style={{
            ...cardStyles.base,
            textAlign: "center",
            padding: spacing.xl,
            boxShadow: shadows.lg,
          }}>
            <div style={{ ...typography.small, color: colors.text.tertiary, marginBottom: spacing.xs }}>
              Score Totale
            </div>
            <div style={{
              fontSize: "48px",
              fontWeight: "800",
              color: effScore >= 80 ? colors.success : effScore >= 65 ? colors.warning : colors.danger,
              lineHeight: 1,
              marginBottom: spacing.xs,
            }}>
              {effScore}
            </div>
            <div style={{ ...typography.small, color: colors.text.tertiary }}>
              su 100
            </div>
            {s.hrReview?.overrideTotalScore && (
              <div style={{
                marginTop: spacing.sm,
                padding: `${spacing.xs} ${spacing.sm}`,
                backgroundColor: colors.background,
                borderRadius: borderRadius.md,
                ...typography.small,
                color: colors.text.secondary,
              }}>
                Override HR (era {s.scoring.totalScore})
              </div>
            )}
          </div>

          {/* Raccomandazione Card */}
          <div style={{
            ...cardStyles.base,
            textAlign: "center",
            padding: spacing.xl,
            boxShadow: shadows.lg,
          }}>
            <div style={{ ...typography.small, color: colors.text.tertiary, marginBottom: spacing.md }}>
              Raccomandazione
            </div>
            <div style={{
              display: "inline-block",
              padding: `${spacing.sm} ${spacing.lg}`,
              backgroundColor: `${statusColors[effRec]}15`,
              color: statusColors[effRec],
              borderRadius: borderRadius.lg,
              ...typography.h2,
              fontWeight: "700",
            }}>
              {effRec}
            </div>
            {s.hrReview?.overrideRecommendation && (
              <div style={{
                marginTop: spacing.sm,
                padding: `${spacing.xs} ${spacing.sm}`,
                backgroundColor: colors.background,
                borderRadius: borderRadius.md,
                ...typography.small,
                color: colors.text.secondary,
              }}>
                Override HR (era {s.scoring.recommendation})
              </div>
            )}
          </div>

          {/* Flags Card */}
          <div style={{
            ...cardStyles.base,
            padding: spacing.xl,
            boxShadow: shadows.lg,
          }}>
            <div style={{ ...typography.small, color: colors.text.tertiary, marginBottom: spacing.md }}>
              Red Flags Comportamentali
            </div>
            {s.scoring.flags.length > 0 ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: spacing.xs }}>
                {s.scoring.flags.map((flag) => (
                  <div
                    key={flag}
                    style={{
                      padding: `${spacing.xs} ${spacing.sm}`,
                      backgroundColor: `${colors.danger}15`,
                      color: colors.danger,
                      borderRadius: borderRadius.md,
                      ...typography.small,
                      fontWeight: "600",
                    }}
                  >
                    {flag}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{
                padding: spacing.md,
                backgroundColor: `${colors.success}10`,
                borderRadius: borderRadius.md,
                textAlign: "center",
              }}>
                <div style={{ ...typography.body, color: colors.success, fontWeight: "500" }}>
                  ✓ Nessun flag critico
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Insights Automatici */}
        <div style={{
          ...cardStyles.base,
          marginBottom: spacing.xl,
          boxShadow: shadows.md,
        }}>
          <h2 style={{ ...typography.h2, color: colors.text.primary, marginBottom: spacing.lg }}>
            📊 Insight Automatici
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: spacing.xl }}>
            {/* Strengths */}
            <div>
              <h3 style={{ ...typography.h3, color: colors.success, marginBottom: spacing.md }}>
                💪 Top 3 Punti Forti
              </h3>
              <div style={{ display: "grid", gap: spacing.sm }}>
                {strengths.map((area, idx) => (
                  <div
                    key={area.id}
                    style={{
                      padding: spacing.md,
                      backgroundColor: `${colors.success}10`,
                      borderRadius: borderRadius.md,
                      borderLeft: `4px solid ${colors.success}`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ ...typography.label, color: colors.text.primary }}>
                        #{idx + 1} {area.label}
                      </div>
                      <div style={{ ...typography.label, color: colors.success }}>
                        {area.avg.toFixed(1)}/5
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gaps */}
            <div>
              <h3 style={{ ...typography.h3, color: colors.danger, marginBottom: spacing.md }}>
                ⚠️ Top 3 Aree da Migliorare
              </h3>
              <div style={{ display: "grid", gap: spacing.sm }}>
                {gaps.map((area, idx) => {
                  const light = areaTrafficLight(area.avg);
                  const lightColors = {
                    green: colors.traffic.green,
                    yellow: colors.traffic.yellow,
                    red: colors.traffic.red,
                  };

                  return (
                    <div
                      key={area.id}
                      style={{
                        padding: spacing.md,
                        backgroundColor: `${lightColors[light]}10`,
                        borderRadius: borderRadius.md,
                        borderLeft: `4px solid ${lightColors[light]}`,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: spacing.sm }}>
                          <div style={{
                            width: 12,
                            height: 12,
                            borderRadius: borderRadius.full,
                            backgroundColor: lightColors[light],
                          }} />
                          <div style={{ ...typography.label, color: colors.text.primary }}>
                            #{idx + 1} {area.label}
                          </div>
                        </div>
                        <div style={{ ...typography.label, color: lightColors[light] }}>
                          {area.avg.toFixed(1)}/5
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Score per Area */}
        <div style={{
          ...cardStyles.base,
          marginBottom: spacing.xl,
          boxShadow: shadows.md,
        }}>
          <h2 style={{ ...typography.h2, color: colors.text.primary, marginBottom: spacing.lg }}>
            📈 Score per Area
          </h2>

          <div style={{ display: "grid", gap: spacing.md }}>
            {q.areas.map((area) => {
              const areaScore = s.scoring.areaScores[area.id];
              const percentage = (areaScore.weighted / area.weight) * 100;

              return (
                <div
                  key={area.id}
                  style={{
                    padding: spacing.md,
                    backgroundColor: colors.background,
                    borderRadius: borderRadius.md,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: spacing.xs }}>
                    <div style={{ ...typography.label, color: colors.text.primary }}>
                      {area.label} <span style={{ color: colors.text.tertiary }}>(peso {area.weight}%)</span>
                    </div>
                    <div style={{ ...typography.label, color: colors.text.primary }}>
                      {areaScore.rawAvg1to5.toFixed(2)}/5 → {areaScore.weighted.toFixed(2)} pts
                    </div>
                  </div>
                  <div style={{
                    height: 8,
                    backgroundColor: colors.borderLight,
                    borderRadius: borderRadius.full,
                    overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%",
                      width: `${percentage}%`,
                      backgroundColor: percentage >= 80 ? colors.success : percentage >= 60 ? colors.warning : colors.danger,
                      transition: "width 0.3s ease",
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{
            marginTop: spacing.lg,
            padding: spacing.md,
            backgroundColor: `${colors.primary}10`,
            borderRadius: borderRadius.md,
            textAlign: "center",
          }}>
            <div style={{ ...typography.label, color: colors.text.secondary }}>
              Totale Score Pesato
            </div>
            <div style={{ ...typography.h2, color: colors.primary, marginTop: spacing.xs }}>
              {s.scoring.totalScore}/100
            </div>
          </div>
        </div>

        {/* Override Form */}
        <div style={{ marginBottom: spacing.xl }}>
          <HRReviewForm id={s.id} current={s.hrReview} />
        </div>

        {/* Risposte Complete */}
        <div style={{
          ...cardStyles.base,
          boxShadow: shadows.md,
        }}>
          <h2 style={{ ...typography.h2, color: colors.text.primary, marginBottom: spacing.lg }}>
            📝 Risposte Complete
          </h2>

          <div style={{ display: "grid", gap: spacing.lg }}>
            {q.questions.map((qu, idx) => (
              <div
                key={qu.id}
                style={{
                  paddingTop: idx > 0 ? spacing.lg : 0,
                  marginTop: idx > 0 ? spacing.lg : 0,
                  borderTop: idx > 0 ? `1px solid ${colors.borderLight}` : "none",
                }}
              >
                <div style={{ ...typography.label, color: colors.text.primary, marginBottom: spacing.sm }}>
                  {qu.text}
                </div>
                <div style={{
                  ...typography.body,
                  color: colors.text.secondary,
                  whiteSpace: "pre-wrap",
                  padding: spacing.md,
                  backgroundColor: colors.background,
                  borderRadius: borderRadius.md,
                  borderLeft: `3px solid ${colors.primary}`,
                }}>
                  {String(s.answers[qu.id] ?? "—")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
