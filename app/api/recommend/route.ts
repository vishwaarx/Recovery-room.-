import { NextResponse } from "next/server";
import { getRecommendation } from "@/lib/ai";
import { getCase } from "@/lib/data";

// Server-only. Returns the AI recommendation for a case (live model if creds
// are set, deterministic offline fixture otherwise).
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("case") ?? "missingreel";
  const c = getCase(id);
  if (!c) return NextResponse.json({ error: "unknown case" }, { status: 404 });
  return NextResponse.json(await getRecommendation(c));
}
