// app/api/submit/route.ts
import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { questionnaires } from "@/lib/questionnaires";
import { scoreSubmission } from "@/lib/scoring";
import { saveSubmission } from "@/lib/storage";

export async function POST(req: Request) {
  const body = await req.json();

  const seniority = body?.seniority === "senior" ? "senior" : "junior";
  const q = questionnaires[seniority];

  // validazione minima
  const meta = body?.meta || {};
  if (!meta.fullName || !meta.email) {
    return NextResponse.json({ ok: false, error: "Nome e email sono obbligatori." }, { status: 400 });
  }

  const answers = body?.answers || {};

  const scoring = scoreSubmission(q, answers);
  const id = crypto.randomUUID();

  saveSubmission({
    id,
    createdAt: new Date().toISOString(),
    seniority,
    questionnaireId: q.id,
    meta,
    answers,
    scoring
  });

  return NextResponse.json({ ok: true, id, scoring });
}
