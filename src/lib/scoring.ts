// lib/scoring.ts
import { Questionnaire, Question } from "./questionnaires";

export type CandidateMeta = {
  fullName: string;
  email: string;
  phone?: string;
  store?: string;
  notesCandidate?: string;
};

export type SubmissionInput = {
  questionnaireId: string;
  seniority: "junior" | "senior";
  meta: CandidateMeta;
  answers: Record<string, string | number>;
};

export type ScoreBreakdown = {
  totalScore: number; // 0..100
  areaScores: Record<string, { rawAvg1to5: number; weighted: number }>;
  flags: string[];
  recommendation: "ASSUMI" | "RISERVA" | "NO";
};

function clamp1to5(n: number) {
  return Math.max(1, Math.min(5, n));
}

function autoScoreText(q: Extract<Question, { type: "text" }>, value: string): number | null {
  if (!q.autoScoring) return null;
  const txt = (value || "").toLowerCase();

  let score = 3; // base neutra
  const pos = q.autoScoring.keywordsPositive.filter(k => txt.includes(k.toLowerCase())).length;
  const neg = q.autoScoring.keywordsNegative.filter(k => txt.includes(k.toLowerCase())).length;

  score += Math.min(2, Math.floor(pos / 2)); // premia presenza segnali (leggera)
  score -= Math.min(2, neg);                 // penalizza red flag esplicite

  return clamp1to5(score);
}

export function scoreSubmission(q: Questionnaire, answers: Record<string, string | number>): ScoreBreakdown {
  const perAreaValues: Record<string, number[]> = {};
  const flags: string[] = [];

  for (const question of q.questions) {
    const ans = answers[question.id];

    if (question.type === "likert_1_5") {
      const n = typeof ans === "number" ? ans : Number(ans);
      if (!Number.isFinite(n)) continue;
      perAreaValues[question.areaId] ??= [];
      perAreaValues[question.areaId].push(clamp1to5(n));
    }

    if (question.type === "single_choice") {
      const optId = String(ans || "");
      const opt = question.options.find(o => o.id === optId);
      if (!opt) continue;
      perAreaValues[question.areaId] ??= [];
      perAreaValues[question.areaId].push(clamp1to5(opt.score));
      (opt.flags || []).forEach(f => flags.push(f));
    }

    if (question.type === "text") {
      const txt = String(ans || "");
      const s = autoScoreText(question, txt);
      if (s !== null) {
        perAreaValues[question.areaId] ??= [];
        perAreaValues[question.areaId].push(s);
      }
    }
  }

  // calcolo score per area
  const areaScores: ScoreBreakdown["areaScores"] = {};
  let total = 0;

  for (const area of q.areas) {
    const values = perAreaValues[area.id] || [];
    const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
    const rawAvg1to5 = avg; // 0..5 (0 se nessun dato)
    const weighted = (rawAvg1to5 / 5) * area.weight;
    areaScores[area.id] = { rawAvg1to5: Number(rawAvg1to5.toFixed(2)), weighted: Number(weighted.toFixed(2)) };
    total += weighted;
  }

  const totalScore = Number(total.toFixed(2));

  // Raccomandazione con soglie diverse
  const isJunior = q.type === "junior";
  const recommendation =
    isJunior
      ? totalScore >= 80 ? "ASSUMI" : totalScore >= 65 ? "RISERVA" : "NO"
      : totalScore >= 85 ? "ASSUMI" : totalScore >= 75 ? "RISERVA" : "NO";

  return {
    totalScore,
    areaScores,
    flags: Array.from(new Set(flags)),
    recommendation
  };
}
