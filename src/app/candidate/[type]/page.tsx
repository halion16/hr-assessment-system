"use client";

import { useEffect, useMemo, useState } from "react";
import { questionnaires, Seniority, Question } from "@/lib/questionnaires";
import { colors, shadows, spacing, borderRadius, typography, buttonStyles, cardStyles, inputStyles } from "@/lib/styles";

type Props = { params: Promise<{ type: string }> };

export default function CandidatePage({ params }: Props) {
  // TUTTI gli useState devono essere PRIMA di qualsiasi condizione (Rules of Hooks)
  const [resolvedParams, setResolvedParams] = useState<{ type: string } | null>(null);
  const [meta, setMeta] = useState({
    fullName: "",
    email: "",
    phone: "",
    store: "",
    notesCandidate: ""
  });
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentSection, setCurrentSection] = useState(0);

  // Resolve params on mount usando useEffect
  useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  // Determina seniority e questionario DOPO aver dichiarato tutti gli hooks
  const seniority = (resolvedParams?.type === "senior" ? "senior" : "junior") as Seniority;
  const q = questionnaires[seniority];

  const questionsByArea = useMemo(() => {
    const map: Record<string, Question[]> = {};
    for (const qu of q.questions) {
      map[qu.areaId] ??= [];
      map[qu.areaId].push(qu);
    }
    return map;
  }, [q]);

  const validateRequired = () => {
    const missing: string[] = [];

    if (!meta.fullName?.trim()) missing.push("Nome e Cognome");
    if (!meta.email?.trim()) missing.push("Email");

    for (const qu of q.questions) {
      if (!("required" in qu) || !qu.required) continue;
      const v = answers[qu.id];
      const empty = v === undefined || v === null || String(v).trim() === "";
      if (empty) missing.push(qu.text.substring(0, 50) + "...");
    }

    return missing;
  };

  async function onSubmit() {
    setError(null);

    const missing = validateRequired();
    if (missing.length) {
      setError(`Compila i campi obbligatori. Mancano: ${missing.slice(0, 3).join(", ")}${missing.length > 3 ? ` e altri ${missing.length - 3}` : ""}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seniority,
          questionnaireId: q.id,
          meta,
          answers
        })
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Errore invio.");
      setResult(json);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e: any) {
      setError(e.message || "Errore.");
    } finally {
      setSubmitting(false);
    }
  }

  // Loading state - DOPO tutti gli hooks
  if (!resolvedParams) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.background
      }}>
        <div style={{ ...typography.h2, color: colors.text.secondary }}>Caricamento...</div>
      </div>
    );
  }

  // Success screen
  if (result?.ok) {
    return (
      <div style={{
        minHeight: "100vh",
        backgroundColor: colors.background,
        padding: spacing.lg
      }}>
        <div style={{
          maxWidth: 800,
          margin: "0 auto",
          paddingTop: spacing.xxl
        }}>
          {/* Success Card */}
          <div style={{
            ...cardStyles.base,
            textAlign: "center",
            padding: spacing.xxl,
            backgroundColor: colors.surface,
            boxShadow: shadows.lg,
          }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: borderRadius.full,
              backgroundColor: `${colors.success}15`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              marginBottom: spacing.lg,
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={colors.success} strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <h1 style={{ ...typography.h1, color: colors.text.primary, marginBottom: spacing.md }}>
              Candidatura Inviata!
            </h1>

            <p style={{ ...typography.body, color: colors.text.secondary, marginBottom: spacing.lg }}>
              Grazie per aver completato il questionario. Il tuo profilo verrà valutato dal nostro team HR.
            </p>

            <div style={{
              backgroundColor: colors.background,
              padding: spacing.lg,
              borderRadius: borderRadius.md,
              marginTop: spacing.xl,
            }}>
              <div style={{ ...typography.small, color: colors.text.tertiary, marginBottom: spacing.xs }}>
                ID Candidatura
              </div>
              <div style={{ ...typography.label, color: colors.text.primary, fontFamily: "monospace" }}>
                {result.id}
              </div>
            </div>

            <p style={{ ...typography.small, color: colors.text.tertiary, marginTop: spacing.xl }}>
              Riceverai una comunicazione via email entro 5-7 giorni lavorativi.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const totalSections = q.areas.length;
  const progress = ((currentSection + 1) / totalSections) * 100;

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
        padding: `${spacing.lg} 0`,
        marginBottom: spacing.xl,
        boxShadow: shadows.sm,
      }}>
        <div style={{ maxWidth: 920, margin: "0 auto", padding: `0 ${spacing.lg}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: spacing.md, marginBottom: spacing.md }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: borderRadius.md,
              backgroundColor: colors.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFF",
              fontSize: "20px",
              fontWeight: "700",
            }}>
              HR
            </div>
            <div>
              <h1 style={{ ...typography.h2, color: colors.text.primary, margin: 0 }}>
                {q.title}
              </h1>
              <div style={{ ...typography.small, color: colors.text.secondary }}>
                {q.questions.length} domande • {seniority === "junior" ? "Profilo Junior" : "Profilo Senior"}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div style={{
            height: 8,
            backgroundColor: colors.borderLight,
            borderRadius: borderRadius.full,
            overflow: "hidden",
          }}>
            <div style={{
              height: "100%",
              width: `${progress}%`,
              backgroundColor: colors.primary,
              transition: "width 0.3s ease",
            }} />
          </div>
          <div style={{ ...typography.small, color: colors.text.tertiary, marginTop: spacing.xs }}>
            Sezione {currentSection + 1} di {totalSections}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 920, margin: "0 auto", padding: `0 ${spacing.lg}` }}>
        {/* Error Alert */}
        {error && (
          <div style={{
            ...cardStyles.base,
            backgroundColor: `${colors.danger}10`,
            borderColor: colors.danger,
            borderLeft: `4px solid ${colors.danger}`,
            marginBottom: spacing.lg,
            display: "flex",
            gap: spacing.md,
            alignItems: "flex-start",
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.danger} strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div>
              <div style={{ ...typography.label, color: colors.danger, marginBottom: spacing.xs }}>
                Errore di validazione
              </div>
              <div style={{ ...typography.small, color: colors.text.primary }}>
                {error}
              </div>
            </div>
          </div>
        )}

        {/* Dati Candidato */}
        {currentSection === 0 && (
          <div style={{
            ...cardStyles.base,
            marginBottom: spacing.lg,
            boxShadow: shadows.md,
          }}>
            <h2 style={{ ...typography.h2, color: colors.text.primary, marginBottom: spacing.lg }}>
              📋 Dati Personali
            </h2>

            <div style={{ display: "grid", gap: spacing.lg, gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
              <div>
                <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
                  Nome e Cognome <span style={{ color: colors.danger }}>*</span>
                </label>
                <input
                  type="text"
                  value={meta.fullName}
                  onChange={(e) => setMeta({ ...meta, fullName: e.target.value })}
                  placeholder="Mario Rossi"
                  style={{
                    ...inputStyles.base,
                    ...(meta.fullName ? {} : { borderColor: colors.border })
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

              <div>
                <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
                  Email <span style={{ color: colors.danger }}>*</span>
                </label>
                <input
                  type="email"
                  value={meta.email}
                  onChange={(e) => setMeta({ ...meta, email: e.target.value })}
                  placeholder="mario.rossi@example.com"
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

              <div>
                <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
                  Telefono
                </label>
                <input
                  type="tel"
                  value={meta.phone}
                  onChange={(e) => setMeta({ ...meta, phone: e.target.value })}
                  placeholder="+39 333 1234567"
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

              <div>
                <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
                  Store/Area di Interesse
                </label>
                <input
                  type="text"
                  value={meta.store}
                  onChange={(e) => setMeta({ ...meta, store: e.target.value })}
                  placeholder="Milano Centro"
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
            </div>

            <div style={{ marginTop: spacing.lg }}>
              <label style={{ ...typography.label, color: colors.text.primary, display: "block", marginBottom: spacing.xs }}>
                Note (opzionale)
              </label>
              <textarea
                value={meta.notesCandidate}
                onChange={(e) => setMeta({ ...meta, notesCandidate: e.target.value })}
                placeholder="Eventuali note aggiuntive sulla tua candidatura..."
                rows={3}
                style={{
                  ...inputStyles.base,
                  resize: "vertical",
                  minHeight: "80px",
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
          </div>
        )}

        {/* Sezioni Questionario */}
        {q.areas.map((area, areaIdx) => (
          areaIdx === currentSection && (
            <div key={area.id} style={{
              ...cardStyles.base,
              marginBottom: spacing.lg,
              boxShadow: shadows.md,
            }}>
              <div style={{ marginBottom: spacing.lg }}>
                <div style={{
                  display: "inline-block",
                  padding: `${spacing.xs} ${spacing.md}`,
                  backgroundColor: `${colors.primary}15`,
                  color: colors.primary,
                  borderRadius: borderRadius.md,
                  ...typography.small,
                  fontWeight: "600",
                  marginBottom: spacing.sm,
                }}>
                  Peso: {area.weight}%
                </div>
                <h2 style={{ ...typography.h2, color: colors.text.primary, margin: 0 }}>
                  {area.label}
                </h2>
              </div>

              {(questionsByArea[area.id] || []).map((qu, qIdx) => (
                <div key={qu.id} style={{
                  paddingTop: qIdx > 0 ? spacing.lg : 0,
                  marginTop: qIdx > 0 ? spacing.lg : 0,
                  borderTop: qIdx > 0 ? `1px solid ${colors.borderLight}` : "none",
                }}>
                  <div style={{ ...typography.body, color: colors.text.primary, fontWeight: "500", marginBottom: spacing.md }}>
                    {qu.text}{(qu as any).required && <span style={{ color: colors.danger }}> *</span>}
                  </div>

                  {qu.type === "likert_1_5" && (
                    <div style={{ display: "flex", gap: spacing.md, flexWrap: "wrap" }}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <label
                          key={n}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: spacing.sm,
                            padding: `${spacing.sm} ${spacing.md}`,
                            borderRadius: borderRadius.md,
                            border: `2px solid ${Number(answers[qu.id]) === n ? colors.primary : colors.border}`,
                            backgroundColor: Number(answers[qu.id]) === n ? `${colors.primary}10` : colors.surface,
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                            minWidth: "60px",
                            justifyContent: "center",
                          }}
                          onMouseEnter={(e) => {
                            if (Number(answers[qu.id]) !== n) {
                              e.currentTarget.style.borderColor = colors.primary;
                              e.currentTarget.style.backgroundColor = `${colors.primary}05`;
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (Number(answers[qu.id]) !== n) {
                              e.currentTarget.style.borderColor = colors.border;
                              e.currentTarget.style.backgroundColor = colors.surface;
                            }
                          }}
                        >
                          <input
                            type="radio"
                            name={qu.id}
                            checked={Number(answers[qu.id]) === n}
                            onChange={() => setAnswers({ ...answers, [qu.id]: n })}
                            style={{ display: "none" }}
                          />
                          <span style={{ ...typography.label, color: Number(answers[qu.id]) === n ? colors.primary : colors.text.primary }}>
                            {n}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  {qu.type === "single_choice" && (
                    <div style={{ display: "grid", gap: spacing.sm }}>
                      {qu.options.map((opt) => (
                        <label
                          key={opt.id}
                          style={{
                            display: "flex",
                            gap: spacing.md,
                            padding: spacing.md,
                            borderRadius: borderRadius.md,
                            border: `2px solid ${String(answers[qu.id] || "") === opt.id ? colors.primary : colors.border}`,
                            backgroundColor: String(answers[qu.id] || "") === opt.id ? `${colors.primary}10` : colors.surface,
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            if (String(answers[qu.id] || "") !== opt.id) {
                              e.currentTarget.style.borderColor = colors.primary;
                              e.currentTarget.style.backgroundColor = `${colors.primary}05`;
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (String(answers[qu.id] || "") !== opt.id) {
                              e.currentTarget.style.borderColor = colors.border;
                              e.currentTarget.style.backgroundColor = colors.surface;
                            }
                          }}
                        >
                          <input
                            type="radio"
                            name={qu.id}
                            checked={String(answers[qu.id] || "") === opt.id}
                            onChange={() => setAnswers({ ...answers, [qu.id]: opt.id })}
                            style={{
                              width: "20px",
                              height: "20px",
                              accentColor: colors.primary,
                              cursor: "pointer",
                            }}
                          />
                          <span style={{ ...typography.body, color: colors.text.primary, flex: 1 }}>
                            {opt.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  {qu.type === "text" && (
                    <textarea
                      value={String(answers[qu.id] || "")}
                      onChange={(e) => setAnswers({ ...answers, [qu.id]: e.target.value })}
                      placeholder="Scrivi la tua risposta qui..."
                      rows={4}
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
                  )}
                </div>
              ))}
            </div>
          )
        ))}

        {/* Navigation Buttons */}
        <div style={{
          display: "flex",
          gap: spacing.md,
          justifyContent: "space-between",
          marginTop: spacing.xl,
        }}>
          {currentSection > 0 ? (
            <button
              onClick={() => {
                setCurrentSection(currentSection - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{
                ...buttonStyles.base,
                ...buttonStyles.secondary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.background;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.surface;
              }}
            >
              ← Indietro
            </button>
          ) : <div />}

          {currentSection < totalSections - 1 ? (
            <button
              onClick={() => {
                setCurrentSection(currentSection + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{
                ...buttonStyles.base,
                ...buttonStyles.primary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.primaryHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.primary;
              }}
            >
              Avanti →
            </button>
          ) : (
            <button
              onClick={onSubmit}
              disabled={submitting}
              style={{
                ...buttonStyles.base,
                ...buttonStyles.primary,
                ...(submitting ? buttonStyles.disabled : {}),
              }}
              onMouseEnter={(e) => {
                if (!submitting) {
                  e.currentTarget.style.backgroundColor = colors.primaryHover;
                }
              }}
              onMouseLeave={(e) => {
                if (!submitting) {
                  e.currentTarget.style.backgroundColor = colors.primary;
                }
              }}
            >
              {submitting ? "Invio in corso..." : "✓ Invia Candidatura"}
            </button>
          )}
        </div>

        {/* Privacy Notice */}
        <div style={{
          ...typography.small,
          color: colors.text.tertiary,
          marginTop: spacing.lg,
          textAlign: "center",
          padding: spacing.md,
          backgroundColor: colors.background,
          borderRadius: borderRadius.md,
        }}>
          Compilando il modulo accetti l'<a href="#" style={{ color: colors.primary }}>informativa privacy</a> e il trattamento dei dati per finalità di selezione del personale.
        </div>
      </div>
    </div>
  );
}
