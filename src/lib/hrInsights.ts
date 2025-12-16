// lib/hrInsights.ts
import { Questionnaire } from "./questionnaires";

export function areaTrafficLight(avg1to5: number): "green" | "yellow" | "red" {
  if (avg1to5 >= 4.0) return "green";
  if (avg1to5 >= 3.0) return "yellow";
  return "red";
}

export function topAreas(
  q: Questionnaire,
  areaScores: Record<string, { rawAvg1to5: number; weighted: number }>,
  n = 3
) {
  const list = q.areas.map((a) => ({
    id: a.id,
    label: a.label,
    avg: areaScores[a.id]?.rawAvg1to5 ?? 0
  }));

  const strengths = [...list].sort((x, y) => y.avg - x.avg).slice(0, n);
  const gaps = [...list].sort((x, y) => x.avg - y.avg).slice(0, n);

  return { strengths, gaps };
}
