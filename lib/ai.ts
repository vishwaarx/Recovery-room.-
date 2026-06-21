// SERVER-ONLY. Never import from a Client Component.
// Resolves the AI recommendation for a recovery case. With NO credentials set,
// returns the deterministic offline fixture unchanged — the console runs fully
// offline. Set Azure creds in .env.local to activate a live model; any failure
// falls back to the same offline result.

import type { Proposal, Recommendation, RecoveryCase } from "./types";

const DEPLOYMENT = process.env.AZURE_OPENAI_DEPLOYMENT || "gpt-4.1";
const API_VERSION = process.env.AZURE_OPENAI_API_VERSION || "2024-10-21";

const SYSTEM = `You are the reasoning layer for a hijacked-channel account-recovery console (Technical Service Delivery).
You are given a reconstructed breach timeline and two competing ownership claims. Propose ONE recommendation for a named human analyst to sign.

Hard rules:
- You ONLY propose. A named human decides and signs. The platform / SecOps executes the privileged restore. You never decide identity or execute anything.
- Recommend confirming the hijack and approving a scoped restore ONLY if the true owner is convincingly re-verified and the timeline is unambiguous. Otherwise recommend escalation to a Tier-3 identity review.
- Identity signals (device, geo) are corroborating, never a sole basis. Reconcile each claim against the pre-compromise baseline.
- Be specific and factual; the analyst pastes your wording into the record.

Respond with ONLY a JSON object of this shape:
{
  "action": "<one or two sentences: the recommended action and which claimant is the true owner>",
  "why": "<one or two sentences grounded in the timeline and the claimant signals>",
  "confidence": <number between 0 and 1>
}`;

function buildUserPrompt(c: RecoveryCase): string {
  const timeline = c.timeline
    .map((e) => `- ${e.clock} (${e.offset}) [${e.source}] ${e.title}${e.flagged ? "  <== load-bearing" : ""} — ${e.why}`)
    .join("\n");
  const claimants = c.claimants
    .map(
      (cl) =>
        `${cl.label}: ${cl.summary}\n` +
        cl.signals.map((s) => `    · ${s.label} [${s.verdict}]: ${s.detail}`).join("\n"),
    )
    .join("\n");
  return `Synthetic recovery case. Channel was ${c.channelWas}, renamed "${c.channelNow}".

RECONSTRUCTED BREACH TIMELINE:
${timeline}

COMPETING OWNERSHIP CLAIMS:
${claimants}

Propose the recommendation JSON.`;
}

function isLive(): boolean {
  return Boolean(process.env.AZURE_OPENAI_API_KEY && process.env.AZURE_OPENAI_ENDPOINT);
}

async function callAzure(c: RecoveryCase): Promise<Recommendation | null> {
  const key = process.env.AZURE_OPENAI_API_KEY;
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT?.replace(/\/$/, "");
  if (!key || !endpoint) return null;

  const url = `${endpoint}/openai/deployments/${DEPLOYMENT}/chat/completions?api-version=${API_VERSION}`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: buildUserPrompt(c) },
        ],
        temperature: 0.2,
        max_tokens: 600,
        response_format: { type: "json_object" },
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = data.choices?.[0]?.message?.content;
    if (!text) return null;
    const parsed = JSON.parse(text) as Partial<Recommendation>;
    if (!parsed.action || !parsed.why) return null;
    return {
      action: String(parsed.action),
      why: String(parsed.why),
      confidence: Math.max(0, Math.min(1, Number(parsed.confidence) || 0)),
    };
  } catch {
    return null;
  }
}

export async function getRecommendation(c: RecoveryCase): Promise<Proposal> {
  if (isLive()) {
    const live = await callAzure(c);
    if (live) return { recommendation: live, source: "live" };
  }
  return { recommendation: c.recommendation, source: "offline" };
}
