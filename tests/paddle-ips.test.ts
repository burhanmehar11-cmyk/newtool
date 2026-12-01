import { afterEach, describe, expect, it, vi } from "vitest";
import { clientIpFrom, ipInCidrs, paddleIpsUrl, parsePaddleIps } from "@/lib/billing/paddle-ips";

/** Paddle webhooks: only Paddle's published addresses (fetched from its /ips endpoint) get through. */

vi.mock("server-only", () => ({}));
vi.mock("@/server/db", () => ({ withService: vi.fn() }));
vi.mock("@/server/auth", () => ({ requireWorkspace: vi.fn() }));

const IPS = { data: { ipv4_cidrs: ["34.194.127.46/32", "54.234.237.108/32", "3.208.120.145/32"] } };

describe("Paddle IP helpers", () => {
  it("reads the CIDRs from Paddle's response and matches addresses", () => {
    const cidrs = parsePaddleIps(IPS)!;
    expect(cidrs).toHaveLength(3);
    expect(ipInCidrs("34.194.127.46", cidrs)).toBe(true);
    expect(ipInCidrs("::ffff:54.234.237.108", cidrs)).toBe(true);
    expect(ipInCidrs("34.194.127.47", cidrs)).toBe(false);
    expect(ipInCidrs("2001:db8::1", cidrs)).toBe(false);
    expect(ipInCidrs(null, cidrs)).toBe(false);
    expect(ipInCidrs("10.1.2.3", ["10.0.0.0/8"])).toBe(true);
    expect(parsePaddleIps({ data: {} })).toBeNull();
    expect(parsePaddleIps({ data: { ipv4_cidrs: ["nope"] } })).toBeNull();
  });

  it("uses the live list for production and the sandbox list otherwise", () => {
    expect(paddleIpsUrl("production")).toBe("https://api.paddle.com/ips");
    expect(paddleIpsUrl("sandbox")).toBe("https://sandbox-api.paddle.com/ips");
  });

  it("takes the caller's address from the platform headers", () => {
    const h = (o: Record<string, string>) => ({ get: (k: string) => o[k] ?? null });
    expect(clientIpFrom(h({ "x-real-ip": "1.2.3.4", "x-forwarded-for": "9.9.9.9" }))).toBe("1.2.3.4");
    expect(clientIpFrom(h({ "x-forwarded-for": "5.6.7.8, 10.0.0.1" }))).toBe("5.6.7.8");
    expect(clientIpFrom(h({}))).toBeNull();
  });
});

describe("webhook source check", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("lets Paddle's addresses in, keeps others out, and fetches the list for the right environment", async () => {
    vi.stubEnv("NEXT_PUBLIC_PADDLE_ENV", "production");
    const f = vi.fn(async () => new Response(JSON.stringify(IPS), { status: 200 }));
    vi.stubGlobal("fetch", f);
    const { webhookSourceAllowed } = await import("@/server/services/billing");
    expect(await webhookSourceAllowed("34.194.127.46")).toEqual({ ok: true });
    expect(await webhookSourceAllowed("8.8.8.8")).toMatchObject({ ok: false, status: 403 });
    expect(f).toHaveBeenCalledTimes(1); // cached
    expect((f.mock.calls[0] as unknown as [string])[0]).toBe("https://api.paddle.com/ips");
  });

  it("refuses with 503 (so Paddle retries) when the list can't be loaded, and can be switched off for local testing", async () => {
    vi.stubEnv("NEXT_PUBLIC_PADDLE_ENV", "sandbox");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("down", { status: 500 })));
    let { webhookSourceAllowed } = await import("@/server/services/billing");
    expect(await webhookSourceAllowed("34.194.127.46")).toMatchObject({ ok: false, status: 503 });
    vi.resetModules();
    vi.stubEnv("PADDLE_WEBHOOK_IP_CHECK", "off");
    ({ webhookSourceAllowed } = await import("@/server/services/billing"));
    expect(await webhookSourceAllowed("8.8.8.8")).toEqual({ ok: true });
  });
});
