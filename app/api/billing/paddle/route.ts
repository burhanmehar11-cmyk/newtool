import { NextResponse, type NextRequest } from "next/server";
import { PRICING_LIVE } from "@/config/milestone";
import { clientIpFrom } from "@/lib/billing/paddle-ips";
import { handlePaddleWebhook, webhookSourceAllowed } from "@/server/services/billing";

/**
 * Paddle webhook endpoint. Set its URL in Paddle → Developer tools → Notifications: https://<your domain>/api/billing/paddle
 * Only Paddle's published IP addresses get through, and every event's signature is checked.
 * Off (404) while paid plans are "coming soon" (PRICING_LIVE false).
 */
export async function POST(request: NextRequest) {
  if (!PRICING_LIVE) return NextResponse.json({ error: "not found" }, { status: 404 });
  const source = await webhookSourceAllowed(clientIpFrom(request.headers));
  if (!source.ok) return NextResponse.json({ note: source.note }, { status: source.status, headers: { "cache-control": "no-store" } });
  const raw = await request.text();
  if (raw.length > 512_000) return NextResponse.json({ error: "too large" }, { status: 413 });
  const r = await handlePaddleWebhook(raw, request.headers.get("paddle-signature"));
  return NextResponse.json({ note: r.note }, { status: r.status, headers: { "cache-control": "no-store" } });
}
