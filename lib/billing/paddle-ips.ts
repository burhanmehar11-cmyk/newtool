/**
 * Paddle sends webhooks only from a published set of IP addresses:
 *   live:    https://api.paddle.com/ips
 *   sandbox: https://sandbox-api.paddle.com/ips
 * (addresses in data.ipv4_cidrs, as CIDRs). The list can change, so it is
 * fetched at runtime and never hard-coded. Pure helpers here; the fetching
 * and caching lives in server/services/billing.ts.
 */

export function paddleIpsUrl(environment: "sandbox" | "production") {
  return environment === "production" ? "https://api.paddle.com/ips" : "https://sandbox-api.paddle.com/ips";
}

/** The CIDRs from Paddle's /ips response, or null if it isn't in the expected shape. */
export function parsePaddleIps(body: unknown): string[] | null {
  const list = (body as { data?: { ipv4_cidrs?: unknown } } | null)?.data?.ipv4_cidrs;
  if (!Array.isArray(list)) return null;
  const cidrs = list.filter((c): c is string => typeof c === "string" && parseCidr(c) !== null);
  return cidrs.length ? cidrs : null;
}

function ipv4ToInt(ip: string): number | null {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip.trim());
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  if (parts.some((p) => p > 255)) return null;
  return ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
}

function parseCidr(cidr: string): { base: number; mask: number } | null {
  const [ip, bitsRaw = "32"] = cidr.trim().split("/");
  const base = ipv4ToInt(ip);
  const bits = Number(bitsRaw);
  if (base === null || !Number.isInteger(bits) || bits < 0 || bits > 32) return null;
  const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
  return { base: (base & mask) >>> 0, mask };
}

/** True when the IPv4 address falls in one of the CIDRs. IPv6 or unreadable addresses never match. */
export function ipInCidrs(ip: string | null | undefined, cidrs: string[]): boolean {
  if (!ip) return false;
  const v = ipv4ToInt(ip.replace(/^::ffff:/i, ""));
  if (v === null) return false;
  return cidrs.some((c) => {
    const r = parseCidr(c);
    return !!r && ((v & r.mask) >>> 0) === r.base;
  });
}

/**
 * The caller's address as the hosting platform reports it. On Vercel,
 * x-real-ip and the first x-forwarded-for entry are set by the platform.
 */
export function clientIpFrom(headers: { get(name: string): string | null }): string | null {
  return headers.get("x-real-ip")?.trim() || headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
}
