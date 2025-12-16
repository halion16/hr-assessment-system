// lib/storage.ts
import fs from "node:fs";
import path from "node:path";

const DATA_PATH = path.join(process.cwd(), "data", "submissions.json");

export type HRReview = {
  reviewedAt: string;
  reviewer?: string; // es. email HR
  overrideRecommendation?: "ASSUMI" | "RISERVA" | "NO";
  overrideTotalScore?: number; // 0..100
  note?: string;
};

export type StoredSubmission = {
  id: string;
  createdAt: string;
  seniority: "junior" | "senior";
  questionnaireId: string;
  meta: {
    fullName: string;
    email: string;
    phone?: string;
    store?: string;
    notesCandidate?: string;
  };
  answers: Record<string, string | number>;
  scoring: {
    totalScore: number;
    areaScores: Record<string, { rawAvg1to5: number; weighted: number }>;
    flags: string[];
    recommendation: "ASSUMI" | "RISERVA" | "NO";
  };
  hrReview?: HRReview;
};

function readAll(): StoredSubmission[] {
  if (!fs.existsSync(DATA_PATH)) return [];
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw || "[]");
}

function writeAll(items: StoredSubmission[]) {
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(items, null, 2), "utf-8");
}

export function saveSubmission(s: StoredSubmission) {
  const all = readAll();
  all.unshift(s);
  writeAll(all);
}

export function listSubmissions(): StoredSubmission[] {
  return readAll();
}

export function getSubmission(id: string): StoredSubmission | undefined {
  return readAll().find((x) => x.id === id);
}

export function updateSubmission(id: string, patch: Partial<StoredSubmission>) {
  const all = readAll();
  const idx = all.findIndex((x) => x.id === id);
  if (idx === -1) return false;
  all[idx] = { ...all[idx], ...patch };
  writeAll(all);
  return true;
}
