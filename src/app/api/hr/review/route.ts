// app/api/hr/review/route.ts
import { NextResponse } from "next/server";
import { getSubmission, updateSubmission } from "@/lib/storage";

export async function POST(req: Request) {
  const body = await req.json();
  const id = String(body?.id || "");
  if (!id) return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });

  const sub = getSubmission(id);
  if (!sub) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });

  const overrideRecommendation = body?.overrideRecommendation as ("ASSUMI" | "RISERVA" | "NO" | undefined);
  const overrideTotalScore = body?.overrideTotalScore !== undefined ? Number(body.overrideTotalScore) : undefined;

  if (overrideTotalScore !== undefined && (!Number.isFinite(overrideTotalScore) || overrideTotalScore < 0 || overrideTotalScore > 100)) {
    return NextResponse.json({ ok: false, error: "overrideTotalScore deve essere tra 0 e 100" }, { status: 400 });
  }

  const ok = updateSubmission(id, {
    hrReview: {
      reviewedAt: new Date().toISOString(),
      reviewer: body?.reviewer ? String(body.reviewer) : undefined,
      overrideRecommendation,
      overrideTotalScore,
      note: body?.note ? String(body.note) : undefined
    }
  });

  return NextResponse.json({ ok });
}
