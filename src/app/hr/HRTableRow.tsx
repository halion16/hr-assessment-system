"use client";

import Link from "next/link";
import { useState } from "react";
import { colors, spacing, borderRadius, typography } from "@/lib/styles";
import type { StoredSubmission } from "@/lib/storage";

type Props = {
  submission: StoredSubmission;
  effScore: number;
  effRec: "ASSUMI" | "RISERVA" | "NO";
  gap: { id: string; label: string; avg: number } | undefined;
  light: "green" | "yellow" | "red";
};

export default function HRTableRow({ submission: s, effScore, effRec, gap, light }: Props) {
  const [isHovered, setIsHovered] = useState(false);

  const lightColors = {
    green: colors.traffic.green,
    yellow: colors.traffic.yellow,
    red: colors.traffic.red,
  };

  const statusColors = {
    ASSUMI: colors.status.ASSUMI,
    RISERVA: colors.status.RISERVA,
    NO: colors.status.NO,
  };

  return (
    <Link
      href={`/hr/${s.id}`}
      style={{
        display: "grid",
        gridTemplateColumns: "200px 200px 100px 100px 150px 1fr",
        gap: spacing.md,
        padding: spacing.lg,
        borderBottom: `1px solid ${colors.borderLight}`,
        textDecoration: "none",
        color: "inherit",
        transition: "all 0.2s ease",
        backgroundColor: isHovered ? colors.background : colors.surface,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Data */}
      <div style={{ display: "flex", flexDirection: "column", gap: spacing.xs }}>
        <div style={{ ...typography.label, color: colors.text.primary }}>
          {new Date(s.createdAt).toLocaleDateString("it-IT", { day: "2-digit", month: "short" })}
        </div>
        <div style={{ ...typography.small, color: colors.text.tertiary }}>
          {new Date(s.createdAt).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>

      {/* Candidato */}
      <div style={{ display: "flex", flexDirection: "column", gap: spacing.xs }}>
        <div style={{ ...typography.label, color: colors.text.primary }}>
          {s.meta.fullName}
        </div>
        <div style={{ ...typography.small, color: colors.text.tertiary }}>
          {s.meta.email}
        </div>
      </div>

      {/* Livello */}
      <div>
        <div style={{
          display: "inline-block",
          padding: `${spacing.xs} ${spacing.sm}`,
          backgroundColor: s.seniority === "senior" ? `${colors.primary}15` : `${colors.secondary}15`,
          color: s.seniority === "senior" ? colors.primary : colors.secondary,
          borderRadius: borderRadius.md,
          ...typography.small,
          fontWeight: "600",
        }}>
          {s.seniority === "senior" ? "Senior" : "Junior"}
        </div>
      </div>

      {/* Score */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{
          ...typography.h3,
          color: effScore >= 80 ? colors.success : effScore >= 65 ? colors.warning : colors.danger,
          fontWeight: "700",
        }}>
          {effScore}
        </div>
        {s.hrReview && (
          <div style={{
            ...typography.small,
            color: colors.text.tertiary,
            marginLeft: spacing.xs,
          }}>
            *
          </div>
        )}
      </div>

      {/* Esito */}
      <div style={{ display: "flex", flexDirection: "column", gap: spacing.xs }}>
        <div style={{
          display: "inline-block",
          padding: `${spacing.xs} ${spacing.sm}`,
          backgroundColor: `${statusColors[effRec]}15`,
          color: statusColors[effRec],
          borderRadius: borderRadius.md,
          ...typography.small,
          fontWeight: "700",
        }}>
          {effRec}
        </div>
        {s.hrReview && (
          <div style={{
            ...typography.small,
            color: colors.text.tertiary,
          }}>
            (override)
          </div>
        )}
      </div>

      {/* Top Gap */}
      <div style={{ display: "flex", alignItems: "center", gap: spacing.sm }}>
        <div style={{
          width: 12,
          height: 12,
          borderRadius: borderRadius.full,
          backgroundColor: lightColors[light],
        }} />
        <div style={{ flex: 1 }}>
          <div style={{ ...typography.small, color: colors.text.primary }}>
            {gap?.label || "—"}
          </div>
          {gap && (
            <div style={{ ...typography.small, color: colors.text.tertiary }}>
              {gap.avg.toFixed(1)}/5
            </div>
          )}
        </div>
        {s.scoring.flags.length > 0 && (
          <div style={{
            padding: `${spacing.xs} ${spacing.sm}`,
            backgroundColor: `${colors.danger}15`,
            color: colors.danger,
            borderRadius: borderRadius.md,
            ...typography.small,
            fontWeight: "600",
          }}>
            {s.scoring.flags.length} flag
          </div>
        )}
      </div>
    </Link>
  );
}
