// Server-side Cloudflare Access identity verification for private API routes.
// Required Worker vars: ACCESS_TEAM_DOMAIN (e.g. your-team.cloudflareaccess.com)
// Required Worker var: ACCESS_AUD (the Access application's AUD tag).
// Required KV record: amarnath_solar_company_user_<lowercase-email>
// Record schema: { "status": "active", "role": "CEO|HR|Accountant", "employeeId": "...", "displayName": "..." }
let jwksCache = null;
let jwksCacheUntil = 0;

function decodeBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return Uint8Array.from(atob(padded), c => c.charCodeAt(0));
}
function decodeJsonPart(value) {
  return JSON.parse(new TextDecoder().decode(decodeBase64Url(value)));
}
function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function getJwks(teamDomain) {
  const now = Date.now();
  if (jwksCache && jwksCacheUntil > now && jwksCache.issuer === teamDomain) return jwksCache.keys;
  const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`, { cf: { cacheTtl: 300 } });
  if (!response.ok) throw new Error("Access signing keys unavailable");
  const body = await response.json();
  if (!Array.isArray(body.keys)) throw new Error("Invalid Access signing keys");
  jwksCache = { issuer: teamDomain, keys: body.keys };
  jwksCacheUntil = now + 5 * 60 * 1000;
  return body.keys;
}

export async function getActiveCompanyIdentity(request, env) {
  const teamDomain = String(env.ACCESS_TEAM_DOMAIN || "").trim().replace("https://", "").replace("http://", "").replace(/\/+$/, "");
  const audience = String(env.ACCESS_AUD || "").trim();
  if (!teamDomain || !audience || !env.AMARNATH_DB) {
    return { ok: false, status: 503, error: "Private authentication is not configured." };
  }
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token) return { ok: false, status: 401, error: "Authentication required." };

  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Malformed token");
    const header = decodeJsonPart(parts[0]);
    const claims = decodeJsonPart(parts[1]);
    if (header.alg !== "RS256" || !header.kid) throw new Error("Unsupported token");
    const issuer = `https://${teamDomain}`;
    if (!constantTimeEqual(String(claims.iss || ""), issuer)) throw new Error("Invalid issuer");
    const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!aud.some(item => typeof item === "string" && constantTimeEqual(item, audience))) throw new Error("Invalid audience");
    const now = Math.floor(Date.now() / 1000);
    if (!Number.isFinite(claims.exp) || claims.exp <= now) throw new Error("Expired token");
    if (claims.nbf !== undefined && (!Number.isFinite(claims.nbf) || claims.nbf > now + 60)) throw new Error("Token not active");
    const keys = await getJwks(teamDomain);
    const jwk = keys.find(key => key.kid === header.kid && key.kty === "RSA");
    if (!jwk) throw new Error("Unknown signing key");
    const publicKey = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      publicKey,
      decodeBase64Url(parts[2]),
      new TextEncoder().encode(parts[0] + "." + parts[1])
    );
    if (!valid) throw new Error("Invalid signature");
    const email = String(claims.email || "").trim().toLowerCase();
    if (!email || email.length > 254) throw new Error("Missing email identity");
    const raw = await env.AMARNATH_DB.get("amarnath_solar_company_user_" + email);
    if (!raw) return { ok: false, status: 403, error: "Company account is not approved." };
    let user;
    try { user = JSON.parse(raw); } catch { throw new Error("Invalid company account record"); }
    if (!user || user.status !== "active") return { ok: false, status: 403, error: "Company account is not active." };
    const allowedRoles = ["CEO", "HR", "Accountant"];
    if (!allowedRoles.includes(user.role)) return { ok: false, status: 403, error: "Role is not enabled for this phase." };
    return { ok: true, user: { email, role: user.role, employeeId: String(user.employeeId || ""), displayName: String(user.displayName || "") } };
  } catch {
    return { ok: false, status: 401, error: "Invalid or expired authentication." };
  }
}
